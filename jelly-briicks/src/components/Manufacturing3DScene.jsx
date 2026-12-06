import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function createSurfaceTexture(baseHex, speckLight, speckDark, count = 1600) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < count; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const size = Math.random() * 2.1 + 0.6;
    ctx.fillStyle = i % 2 === 0 ? speckLight : speckDark;
    ctx.globalAlpha = Math.random() * 0.35 + 0.08;
    ctx.fillRect(x, y, size, size);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function isolateStageMaterials(group, trackMatFn) {
  const cache = new Map();
  group.traverse((child) => {
    if (child.isMesh && child.material) {
      if (Array.isArray(child.material)) {
        child.material = child.material.map((m) => {
          if (!cache.has(m)) cache.set(m, trackMatFn(m.clone()));
          return cache.get(m);
        });
      } else {
        if (!cache.has(child.material)) {
          cache.set(child.material, trackMatFn(child.material.clone()));
        }
        child.material = cache.get(child.material);
      }
    }
  });
}

function setGroupOpacity(group, opacity) {
  group.traverse((child) => {
    if (child.isMesh && child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        m.transparent = opacity < 0.99;
        m.opacity = opacity;
        m.depthWrite = opacity > 0.25;
      });
    } else if (child.isPoints && child.material) {
      child.material.transparent = true;
      child.material.opacity = opacity * (child.material.userData?.baseOpacity ?? 0.78);
    }
  });
  group.visible = opacity > 0.03;
}

function lerpVal(current, target, alpha) {
  return current + (target - current) * alpha;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export default function Manufacturing3DScene({ activeStage = 0 }) {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const liveRef = useRef({ activeStage });

  useEffect(() => {
    liveRef.current = { activeStage };
  }, [activeStage]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      const id = requestAnimationFrame(() => setWebglFailed(true));
      return () => cancelAnimationFrame(id);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 600, container.clientHeight || 480);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 600) / (container.clientHeight || 480),
      0.1,
      60
    );
    camera.position.set(3.4, 2.0, 5.25);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, -0.08, 0);
    controls.update();

    let isDragging = false;
    let lastInteractionTime = -10;
    const clock = new THREE.Clock();

    const onControlStart = () => {
      isDragging = true;
    };
    const onControlEnd = () => {
      isDragging = false;
      lastInteractionTime = clock.getElapsedTime();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // Industrial Studio Lighting
    const hemi = new THREE.HemisphereLight('#eef4fa', '#26211d', 1.0);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight('#ffffff', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff2e6', 2.25);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#e09377', 1.4);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#c4daee', 1.0);
    fillLight.position.set(-4, 3, 5);
    scene.add(fillLight);

    // Floor Grid & Shadow Plane
    const grid = new THREE.GridHelper(16, 32, '#c87a5d', '#222222');
    grid.position.y = -1.35;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    scene.add(grid);

    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.44 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -1.34;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Resource Trackers & Procedural Textures
    const trackedGeometries = [shadowFloor.geometry];
    const trackedMaterials = [shadowFloor.material];
    const trackGeo = (g) => {
      trackedGeometries.push(g);
      return g;
    };
    const trackMat = (m) => {
      trackedMaterials.push(m);
      return m;
    };

    const steelTex = createSurfaceTexture('#3c4047', '#555a63', '#23262b', 1200);
    const mixTex = createSurfaceTexture('#5c5f63', '#85888d', '#343639', 2200);
    const greenBlockTex = createSurfaceTexture('#5c6066', '#767b82', '#42454a', 1700);
    const curedBlockTex = createSurfaceTexture('#7b8087', '#9aa0a6', '#55595e', 1800);

    const frameSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#5a6069',
        roughness: 0.55,
        metalness: 0.65,
      })
    );
    const chromeSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#b8c0ca',
        roughness: 0.25,
        metalness: 0.88,
      })
    );
    const accentRustMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#c87a5d',
        roughness: 0.42,
        metalness: 0.28,
        emissive: new THREE.Color('#c87a5d'),
        emissiveIntensity: 0.14,
      })
    );
    const jcbAmberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#d99b26',
        roughness: 0.38,
        metalness: 0.25,
      })
    );
    const tireRubberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#1b1d20',
        roughness: 0.9,
        metalness: 0.05,
      })
    );
    const darkCabMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#2c3036',
        roughness: 0.48,
        metalness: 0.45,
      })
    );
    const windshieldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#7da2bd',
        roughness: 0.2,
        metalness: 0.5,
      })
    );
    const wetMixMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: mixTex,
        color: '#777b80',
        roughness: 0.92,
      })
    );
    const greenBlockMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: greenBlockTex,
        color: '#7a8088',
        roughness: 0.9,
        metalness: 0.02,
      })
    );
    const curedBlockMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: curedBlockTex,
        color: '#9aa0a6',
        roughness: 0.84,
        metalness: 0.03,
      })
    );
    const palletMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#524942',
        roughness: 0.85,
        metalness: 0.15,
      })
    );

    const lineRoot = new THREE.Group();
    scene.add(lineRoot);

    const wheelGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 20));
    const addWheel = (parent, wx, wy, wz) => {
      const w = new THREE.Mesh(wheelGeo, tireRubberMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, wy, wz);
      w.castShadow = true;
      parent.add(w);
    };

    // ── STAGE 01: TRUCK ARRIVAL & RAW MATERIAL UNLOADING ──────────────────────────
    const stage0Group = new THREE.Group();
    lineRoot.add(stage0Group);

    const unloadPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.8, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    unloadPad.position.set(0, -1.25, 0);
    unloadPad.receiveShadow = true;
    stage0Group.add(unloadPad);

    // Aggregate & Stone Dust Stockpile Mound being unloaded at rear bay
    const moundGeo = trackGeo(new THREE.ConeGeometry(0.95, 0.78, 24));
    const mound1 = new THREE.Mesh(moundGeo, wetMixMat);
    mound1.position.set(1.05, -0.78, 0.12);
    mound1.castShadow = true;
    mound1.receiveShadow = true;
    stage0Group.add(mound1);

    const mound2 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.68, 0.56, 20)), curedBlockMat);
    mound2.position.set(1.38, -0.9, -0.45);
    mound2.castShadow = true;
    stage0Group.add(mound2);

    // Tipper Truck Chassis + Cab
    const truckChassis = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.05, 0.16, 0.88, 2, 0.02)), darkCabMat);
    truckChassis.position.set(-0.62, -0.92, 0);
    truckChassis.castShadow = true;
    stage0Group.add(truckChassis);

    const truckCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.64, 0.66, 0.84, 2, 0.04)), accentRustMat);
    truckCab.position.set(-1.32, -0.51, 0);
    truckCab.castShadow = true;
    stage0Group.add(truckCab);

    const truckGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.28, 0.72)), windshieldMat);
    truckGlass.position.set(-1.62, -0.4, 0);
    stage0Group.add(truckGlass);

    [
      [-1.32, -1.04, 0.44],
      [-1.32, -1.04, -0.44],
      [-0.25, -1.04, 0.44],
      [-0.25, -1.04, -0.44],
      [0.2, -1.04, 0.44],
      [0.2, -1.04, -0.44],
    ].forEach(([wx, wy, wz]) => addWheel(stage0Group, wx, wy, wz));

    // Tilting Hydraulic Dumper Bed
    const tipperBedPivot = new THREE.Group();
    tipperBedPivot.position.set(0.28, -0.82, 0); // Rear hinge pivot
    stage0Group.add(tipperBedPivot);

    const dumperBox = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.32, 0.52, 0.86, 2, 0.025)), frameSteelMat);
    dumperBox.position.set(-0.66, 0.28, 0);
    dumperBox.castShadow = true;
    tipperBedPivot.add(dumperBox);

    const dumperLoad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.18, 0.74)), wetMixMat);
    dumperLoad.position.set(-0.66, 0.5, 0);
    tipperBedPivot.add(dumperLoad);

    // Animated falling aggregate stream onto stockpile bay
    const unloadCount = 80;
    const unloadPos = new Float32Array(unloadCount * 3);
    const unloadSpeeds = [];
    for (let i = 0; i < unloadCount; i++) {
      unloadPos[i * 3] = 0.42 + Math.random() * 0.6;
      unloadPos[i * 3 + 1] = -0.95 + Math.random() * 0.72;
      unloadPos[i * 3 + 2] = (Math.random() - 0.5) * 0.55;
      unloadSpeeds.push(0.016 + Math.random() * 0.014);
    }
    const unloadGeo = trackGeo(new THREE.BufferGeometry());
    unloadGeo.setAttribute('position', new THREE.BufferAttribute(unloadPos, 3));
    const unloadMat = trackMat(
      new THREE.PointsMaterial({
        color: '#c8ced4',
        size: 0.055,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      })
    );
    unloadMat.userData = { baseOpacity: 0.82 };
    const unloadStream = new THREE.Points(unloadGeo, unloadMat);
    stage0Group.add(unloadStream);

    // ── STAGE 02: JCB LOADER FEEDING WEIGH-BATCHING BIN ────────────────────────────
    const stage1Group = new THREE.Group();
    lineRoot.add(stage1Group);

    const batchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.8, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    batchPad.position.set(0, -1.25, 0);
    batchPad.receiveShadow = true;
    stage1Group.add(batchPad);

    // Elevated Multi-Compartment Weigh-Batching Bin (Right Side)
    const binLegGeo = trackGeo(new THREE.BoxGeometry(0.12, 1.35, 0.12));
    [
      [0.45, -0.52],
      [1.45, -0.52],
      [0.45, 0.52],
      [1.45, 0.52],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(binLegGeo, frameSteelMat);
      leg.position.set(lx, -0.5, lz);
      leg.castShadow = true;
      stage1Group.add(leg);
    });

    const binHopper = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.74, 0.34, 0.92, 4)), frameSteelMat);
    binHopper.rotation.y = Math.PI / 4;
    binHopper.position.set(0.95, 0.45, 0);
    binHopper.castShadow = true;
    stage1Group.add(binHopper);

    const binCollar = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.16, 0.14, 1.16, 2, 0.02)), accentRustMat);
    binCollar.position.set(0.95, 0.94, 0);
    stage1Group.add(binCollar);

    const binFill = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.16, 0.92)), wetMixMat);
    binFill.position.set(0.95, 0.92, 0);
    stage1Group.add(binFill);

    // JCB Loader Body (Left Side facing right into Batching Bin)
    const jcbBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 0.52, 0.84, 2, 0.04)), jcbAmberMat);
    jcbBody.position.set(-0.92, -0.68, 0);
    jcbBody.castShadow = true;
    stage1Group.add(jcbBody);

    const jcbCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.68, 0.64, 0.72, 2, 0.03)), darkCabMat);
    jcbCab.position.set(-1.02, -0.14, 0);
    jcbCab.castShadow = true;
    stage1Group.add(jcbCab);

    const jcbGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.36, 0.58)), windshieldMat);
    jcbGlass.position.set(-0.67, -0.1, 0);
    stage1Group.add(jcbGlass);

    [
      [-1.25, -0.98, 0.45],
      [-1.25, -0.98, -0.45],
      [-0.58, -0.98, 0.45],
      [-0.58, -0.98, -0.45],
    ].forEach(([wx, wy, wz]) => addWheel(stage1Group, wx, wy, wz));

    // Articulated JCB Lift Boom & Scooping Bucket
    const jcbBoomPivot = new THREE.Group();
    jcbBoomPivot.position.set(-0.65, -0.46, 0);
    stage1Group.add(jcbBoomPivot);

    const armBarGeo = trackGeo(new RoundedBoxGeometry(1.38, 0.12, 0.1, 2, 0.015));
    [-0.36, 0.36].forEach((az) => {
      const arm = new THREE.Mesh(armBarGeo, jcbAmberMat);
      arm.position.set(0.62, 0.06, az);
      arm.castShadow = true;
      jcbBoomPivot.add(arm);
    });

    const jcbBucketPivot = new THREE.Group();
    jcbBucketPivot.position.set(1.3, 0.06, 0);
    jcbBoomPivot.add(jcbBucketPivot);

    const jcbBucket = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.56, 0.38, 0.86, 2, 0.03)), darkCabMat);
    jcbBucket.position.set(0.2, 0, 0);
    jcbBucket.castShadow = true;
    jcbBucketPivot.add(jcbBucket);

    const jcbBucketCharge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.18, 0.72)), wetMixMat);
    jcbBucketCharge.position.set(0.18, 0.15, 0);
    jcbBucketPivot.add(jcbBucketCharge);

    // ── STAGE 03: CONVEYOR TRANSFER & PLANETARY MIXER ─────────────────────────────
    const stage2Group = new THREE.Group();
    lineRoot.add(stage2Group);

    const mixerBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.8, 0.24, 2.0, 2, 0.03)), frameSteelMat);
    mixerBase.position.set(0.3, -1.2, 0);
    mixerBase.receiveShadow = true;
    stage2Group.add(mixerBase);

    // Inclined Conveyor Transfer Belt (left feeding into planetary mixer bowl)
    const beltFrame = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.95, 0.16, 0.56, 2, 0.02)), frameSteelMat);
    beltFrame.position.set(-1.12, -0.35, 0);
    beltFrame.rotation.z = 0.42;
    beltFrame.castShadow = true;
    stage2Group.add(beltFrame);

    const beltTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.88, 0.04, 0.46)), darkCabMat);
    beltTop.position.set(-1.12, -0.26, 0);
    beltTop.rotation.z = 0.42;
    stage2Group.add(beltTop);

    const beltGranules = [];
    const beltStoneGeo = trackGeo(new RoundedBoxGeometry(0.14, 0.1, 0.22, 1, 0.02));
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Mesh(beltStoneGeo, i % 2 === 0 ? wetMixMat : accentRustMat);
      g.userData = { phase: i / 6 };
      stage2Group.add(g);
      beltGranules.push(g);
    }

    // Open Planetary Mixer Drum
    const mixerWallMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#464b53',
        roughness: 0.48,
        metalness: 0.7,
        side: THREE.DoubleSide,
      })
    );
    const mixerFloor = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.06, 1.06, 0.12, 36)), mixerWallMat);
    mixerFloor.position.set(0.5, -0.86, 0);
    stage2Group.add(mixerFloor);

    const mixerWall = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.08, 1.08, 0.68, 36, 1, true)), mixerWallMat);
    mixerWall.position.set(0.5, -0.48, 0);
    mixerWall.castShadow = true;
    stage2Group.add(mixerWall);

    const mixerCollar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.08, 0.042, 12, 48)), accentRustMat);
    mixerCollar.rotation.x = Math.PI / 2;
    mixerCollar.position.set(0.5, -0.14, 0);
    stage2Group.add(mixerCollar);

    const wetMixBed = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.02, 1.02, 0.34, 32)), wetMixMat);
    wetMixBed.position.set(0.5, -0.64, 0);
    stage2Group.add(wetMixBed);

    const mixerRotor = new THREE.Group();
    mixerRotor.position.set(0.5, -0.42, 0);
    stage2Group.add(mixerRotor);

    const centerHub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.26, 0.56, 20)), chromeSteelMat);
    mixerRotor.add(centerHub);

    const bladeGeo = trackGeo(new RoundedBoxGeometry(0.7, 0.14, 0.08, 2, 0.01));
    [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((angle, i) => {
      const armPivot = new THREE.Group();
      armPivot.rotation.y = angle;
      const blade = new THREE.Mesh(bladeGeo, i % 2 === 0 ? accentRustMat : frameSteelMat);
      blade.position.set(0.52, -0.08, 0);
      blade.rotation.x = 0.35;
      blade.castShadow = true;
      armPivot.add(blade);
      mixerRotor.add(armPivot);
    });

    // ── STAGE 04: HYDRO-PRESS MACHINE BLOCK FORMING ───────────────────────────────
    const stage3Group = new THREE.Group();
    lineRoot.add(stage3Group);

    const pressBed = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.7, 0.28, 1.8, 2, 0.03)), frameSteelMat);
    pressBed.position.set(0, -1.18, 0);
    pressBed.receiveShadow = true;
    stage3Group.add(pressBed);

    const vibPlate = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.05, 0.16, 1.28, 2, 0.02)), chromeSteelMat);
    vibPlate.position.set(0, -0.94, 0);
    stage3Group.add(vibPlate);

    const colGeo = trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 2.55, 16));
    [
      [-1.15, -0.68],
      [1.15, -0.68],
      [-1.15, 0.68],
      [1.15, 0.68],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, chromeSteelMat);
      col.position.set(cx, 0.08, cz);
      col.castShadow = true;
      stage3Group.add(col);
    });

    const pressCrown = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.68, 0.34, 1.72, 2, 0.03)), frameSteelMat);
    pressCrown.position.set(0, 1.25, 0);
    pressCrown.castShadow = true;
    stage3Group.add(pressCrown);

    const hydBarrelGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.56, 20));
    [-0.52, 0.52].forEach((hx) => {
      const barrel = new THREE.Mesh(hydBarrelGeo, accentRustMat);
      barrel.position.set(hx, 1.62, 0);
      barrel.castShadow = true;
      stage3Group.add(barrel);
    });

    const moldFront = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.86, 0.42, 0.06)), frameSteelMat);
    moldFront.position.set(0, -0.65, 0.48);
    const moldBack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.86, 0.42, 0.06)), frameSteelMat);
    moldBack.position.set(0, -0.65, -0.48);
    const moldLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.42, 1.0)), frameSteelMat);
    moldLeft.position.set(-0.9, -0.65, 0);
    const moldRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.42, 1.0)), frameSteelMat);
    moldRight.position.set(0.9, -0.65, 0);
    stage3Group.add(moldFront, moldBack, moldLeft, moldRight);

    const moldBlockGeo = trackGeo(new RoundedBoxGeometry(0.38, 0.36, 0.78, 2, 0.018));
    [-0.63, -0.21, 0.21, 0.63].forEach((bx) => {
      const b = new THREE.Mesh(moldBlockGeo, greenBlockMat);
      b.position.set(bx, -0.66, 0);
      b.castShadow = true;
      stage3Group.add(b);
    });

    const ramHeadGroup = new THREE.Group();
    stage3Group.add(ramHeadGroup);
    const ramPlaten = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.78, 0.14, 0.9, 2, 0.02)), accentRustMat);
    ramPlaten.castShadow = true;
    ramHeadGroup.add(ramPlaten);

    const pistonRodGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.09, 1.15, 16));
    [-0.52, 0.52].forEach((px) => {
      const rod = new THREE.Mesh(pistonRodGeo, chromeSteelMat);
      rod.position.set(px, 0.62, 0);
      ramHeadGroup.add(rod);
    });

    // ── STAGE 05: FORKLIFT STACKING PRESSED BLOCKS ────────────────────────────────
    const stage4Group = new THREE.Group();
    lineRoot.add(stage4Group);

    const stackPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.8, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    stackPad.position.set(0, -1.25, 0);
    stackPad.receiveShadow = true;
    stage4Group.add(stackPad);

    // Existing Yard Stack on Right Side
    const forkStackBlockGeo = trackGeo(new RoundedBoxGeometry(0.42, 0.28, 0.36, 2, 0.015));
    const yardPallet = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.1, 0.08, 0.96, 2, 0.01)), palletMat);
    yardPallet.position.set(1.05, -1.11, 0);
    stage4Group.add(yardPallet);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        for (let d = 0; d < 2; d++) {
          const blk = new THREE.Mesh(forkStackBlockGeo, greenBlockMat);
          blk.position.set(0.82 + c * 0.45, -0.92 + r * 0.3, -0.2 + d * 0.4);
          blk.castShadow = true;
          stage4Group.add(blk);
        }
      }
    }

    // Forklift Machine (Left Side carrying loaded block pallet toward right)
    const forkBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.18, 0.56, 0.82, 2, 0.04)), jcbAmberMat);
    forkBody.position.set(-0.98, -0.68, 0);
    forkBody.castShadow = true;
    stage4Group.add(forkBody);

    const forkCabFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.66, 0.68)), darkCabMat);
    forkCabFrame.position.set(-0.96, -0.08, 0);
    stage4Group.add(forkCabFrame);

    [
      [-1.36, -1.04, 0.42],
      [-1.36, -1.04, -0.42],
      [-0.58, -1.04, 0.42],
      [-0.58, -1.04, -0.42],
    ].forEach(([wx, wy, wz]) => addWheel(stage4Group, wx, wy, wz));

    // Twin Vertical Mast Rails
    const mastGeo = trackGeo(new THREE.BoxGeometry(0.08, 1.95, 0.09));
    [-0.24, 0.24].forEach((mz) => {
      const rail = new THREE.Mesh(mastGeo, chromeSteelMat);
      rail.position.set(-0.34, -0.18, mz);
      rail.castShadow = true;
      stage4Group.add(rail);
    });

    // Animated Fork Carriage + Tines + Freshly Pressed Block Pallet
    const forkCarriage = new THREE.Group();
    stage4Group.add(forkCarriage);

    const carriageBackplate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.48, 0.68)), accentRustMat);
    carriageBackplate.position.set(-0.26, 0, 0);
    forkCarriage.add(carriageBackplate);

    const tineGeo = trackGeo(new THREE.BoxGeometry(0.95, 0.05, 0.1));
    [-0.22, 0.22].forEach((tz) => {
      const tine = new THREE.Mesh(tineGeo, chromeSteelMat);
      tine.position.set(0.24, -0.2, tz);
      forkCarriage.add(tine);
    });

    const carriedPallet = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.02, 0.08, 0.88, 2, 0.01)), palletMat);
    carriedPallet.position.set(0.32, -0.13, 0);
    forkCarriage.add(carriedPallet);

    for (let c = 0; c < 2; c++) {
      for (let d = 0; d < 2; d++) {
        const blk = new THREE.Mesh(forkStackBlockGeo, greenBlockMat);
        blk.position.set(0.08 + c * 0.46, 0.06, -0.2 + d * 0.4);
        blk.castShadow = true;
        forkCarriage.add(blk);
      }
    }

    // ── STAGE 06: WATER CURING YARD (15–21 DAYS) ──────────────────────────────────
    const stage5Group = new THREE.Group();
    lineRoot.add(stage5Group);

    const yardPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.4, 0.24, 1.8, 2, 0.03)), frameSteelMat);
    yardPad.position.set(0, -1.21, 0);
    yardPad.receiveShadow = true;
    stage5Group.add(yardPad);

    const curedUnitGeo = trackGeo(new RoundedBoxGeometry(0.68, 0.34, 0.44, 2, 0.02));
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        for (let z = 0; z < 2; z++) {
          const offsetX = row % 2 === 1 ? 0.18 : 0;
          const blk = new THREE.Mesh(curedUnitGeo, curedBlockMat);
          blk.position.set(-0.82 + col * 0.74 + offsetX, -0.9 + row * 0.365, -0.25 + z * 0.5);
          blk.castShadow = true;
          stage5Group.add(blk);
        }
      }
    }

    const postGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 2.45, 12));
    [-1.45, 1.45].forEach((px) => {
      const post = new THREE.Mesh(postGeo, frameSteelMat);
      post.position.set(px, 0.02, -0.58);
      stage5Group.add(post);
    });

    const pipeBar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 3.05, 16)), chromeSteelMat);
    pipeBar.rotation.z = Math.PI / 2;
    pipeBar.position.set(0, 1.2, 0);
    stage5Group.add(pipeBar);

    const nozzleGeo = trackGeo(new THREE.ConeGeometry(0.075, 0.14, 12));
    [-0.9, -0.3, 0.3, 0.9].forEach((nx) => {
      const nozzle = new THREE.Mesh(nozzleGeo, accentRustMat);
      nozzle.rotation.x = Math.PI;
      nozzle.position.set(nx, 1.1, 0);
      stage5Group.add(nozzle);
    });

    const waterCount = 140;
    const waterPos = new Float32Array(waterCount * 3);
    const waterSpeeds = [];
    for (let i = 0; i < waterCount; i++) {
      const nx = [-0.9, -0.3, 0.3, 0.9][i % 4];
      waterPos[i * 3] = nx + (Math.random() - 0.5) * 0.42;
      waterPos[i * 3 + 1] = -0.95 + Math.random() * 2.0;
      waterPos[i * 3 + 2] = (Math.random() - 0.5) * 0.95;
      waterSpeeds.push(0.02 + Math.random() * 0.015);
    }
    const waterGeo = trackGeo(new THREE.BufferGeometry());
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPos, 3));
    const waterMat = trackMat(
      new THREE.PointsMaterial({
        color: '#a8d8f0',
        size: 0.044,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    waterMat.userData = { baseOpacity: 0.72 };
    const waterSpray = new THREE.Points(waterGeo, waterMat);
    stage5Group.add(waterSpray);

    // ── STAGE 07: READY FOR DISPATCH (FLATBED LOADING) ────────────────────────────
    const stage6Group = new THREE.Group();
    lineRoot.add(stage6Group);

    const dispatchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.0, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    dispatchPad.position.set(0, -1.25, 0);
    dispatchPad.receiveShadow = true;
    stage6Group.add(dispatchPad);

    const flatbedTruckGroup = new THREE.Group();
    stage6Group.add(flatbedTruckGroup);

    const dispatchCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.72, 0.74, 0.96, 2, 0.04)), accentRustMat);
    dispatchCab.position.set(1.22, -0.45, 0);
    dispatchCab.castShadow = true;
    flatbedTruckGroup.add(dispatchCab);

    const dispatchGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.3, 0.8)), windshieldMat);
    dispatchGlass.position.set(1.56, -0.34, 0);
    flatbedTruckGroup.add(dispatchGlass);

    const flatbedDeck = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.55, 0.16, 1.04, 2, 0.02)), frameSteelMat);
    flatbedDeck.position.set(-0.46, -0.78, 0);
    flatbedDeck.castShadow = true;
    flatbedTruckGroup.add(flatbedDeck);

    [
      [1.22, -1.04, 0.48],
      [1.22, -1.04, -0.48],
      [-0.1, -1.04, 0.48],
      [-0.1, -1.04, -0.48],
      [-1.15, -1.04, 0.48],
      [-1.15, -1.04, -0.48],
    ].forEach(([wx, wy, wz]) => addWheel(flatbedTruckGroup, wx, wy, wz));

    // Two Full Strapped Pallets of Cured Structural Blocks Ready on Truck Bed
    const dispatchPalletPositions = [-1.05, 0.08];
    dispatchPalletPositions.forEach((px) => {
      const p = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.95, 0.08, 0.9, 2, 0.01)), palletMat);
      p.position.set(px, -0.66, 0);
      flatbedTruckGroup.add(p);

      const strap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.96, 0.64, 0.04)), accentRustMat);
      strap.position.set(px, -0.32, 0);
      flatbedTruckGroup.add(strap);

      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          for (let d = 0; d < 2; d++) {
            const blk = new THREE.Mesh(forkStackBlockGeo, curedBlockMat);
            blk.position.set(px - 0.22 + c * 0.44, -0.47 + r * 0.3, -0.2 + d * 0.4);
            blk.castShadow = true;
            flatbedTruckGroup.add(blk);
          }
        }
      }
    });

    const stages = [
      stage0Group,
      stage1Group,
      stage2Group,
      stage3Group,
      stage4Group,
      stage5Group,
      stage6Group,
    ];
    // Clone materials per stage so fading inactive stages never overwrites active stage opacity
    stages.forEach((grp) => isolateStageMaterials(grp, trackMat));

    let focusVal = 0;
    let curRootRotY = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetStage = liveRef.current.activeStage ?? 0;

      // Smooth horizontal production-line dolly glide across 7 stages
      focusVal = lerpVal(focusVal, targetStage, 0.09);

      stages.forEach((grp, idx) => {
        const dist = idx - focusVal;
        grp.position.x = dist * 5.3;
        const op = clamp01(1 - Math.abs(dist) * 1.2);
        setGroupOpacity(grp, op);
      });

      // Stage 01: Tipper Truck bed tilts smoothly up to unload aggregates
      const dumpCycle = (Math.sin(t * 1.45) + 1) * 0.5;
      tipperBedPivot.rotation.z = -dumpCycle * 0.55;
      const uPos = unloadGeo.getAttribute('position');
      for (let i = 0; i < unloadCount; i++) {
        let py = uPos.getY(i) - unloadSpeeds[i];
        if (py < -0.96) py = -0.22;
        uPos.setY(i, py);
      }
      uPos.needsUpdate = true;

      // Stage 02: JCB Boom scoops & lifts aggregate into weigh-batching bin
      const jcbCycle = (Math.sin(t * 1.25) + 1) * 0.5;
      jcbBoomPivot.rotation.z = -0.28 + jcbCycle * 0.92;
      jcbBucketPivot.rotation.z = jcbCycle > 0.72 ? -0.65 : 0.25;

      // Stage 03: Conveyor granules move up into spinning Planetary Mixer
      beltGranules.forEach((g) => {
        const progress = (g.userData.phase + t * 0.38) % 1;
        g.position.set(-1.92 + progress * 1.56, -0.68 + progress * 0.72, 0);
      });
      mixerRotor.rotation.y = t * 1.45;

      // Stage 04: Hydro-Press compaction cycle + bed vibration
      const pressCycle = (Math.sin(t * 1.8) + 1) * 0.5;
      ramHeadGroup.position.y = -0.38 + pressCycle * 0.65;
      const isPressing = pressCycle < 0.25;
      vibPlate.position.x = isPressing ? Math.sin(t * 55) * 0.015 : 0;

      // Stage 05: Forklift mast carriage lifts green block stack
      const liftCycle = (Math.sin(t * 1.3) + 1) * 0.5;
      forkCarriage.position.y = -0.82 + liftCycle * 0.95;

      // Stage 06: Overhead water curing droplets over block stacks
      const wPos = waterGeo.getAttribute('position');
      for (let i = 0; i < waterCount; i++) {
        let wy = wPos.getY(i) - waterSpeeds[i];
        if (wy < -0.95) wy = 1.02;
        wPos.setY(i, wy);
      }
      wPos.needsUpdate = true;

      // Stage 07: Loaded dispatch flatbed slight road-ready idle motion
      flatbedTruckGroup.position.x = Math.sin(t * 0.9) * 0.14;

      // Ambient idle turntable showcase sway
      const idleActive = !isDragging && t - lastInteractionTime > 1.8;
      const tgtRootRotY = idleActive ? Math.sin(t * 0.36) * 0.13 : 0;
      curRootRotY = lerpVal(curRootRotY, tgtRootRotY, 0.04);
      lineRoot.rotation.y = curRootRotY;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();
      trackedGeometries.forEach((g) => g.dispose());
      trackedMaterials.forEach((m) => m.dispose());
      [steelTex, mixTex, greenBlockTex, curedBlockTex].forEach((tex) => tex.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-white/50 p-6 text-center">
        Interactive 3D view requires WebGL support in your browser.
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
      aria-label="Interactive 3D 7-Stage Block Manufacturing Workflow Model"
    />
  );
}
