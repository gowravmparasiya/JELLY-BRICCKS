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
    ctx.globalAlpha = Math.random() * 0.32 + 0.08;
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
      child.material.opacity = opacity * (child.material.userData?.baseOpacity ?? 0.85);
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
    renderer.toneMappingExposure = 1.58;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 600) / (container.clientHeight || 480),
      0.1,
      60
    );
    camera.position.set(3.45, 2.05, 5.25);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, -0.05, 0);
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

    // High-clarity Industrial Studio Lighting Rig (bright key + front fill + lifted ground bounce + overhead spotlight)
    const hemi = new THREE.HemisphereLight('#ffffff', '#525760', 1.7);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight('#ffffff', 0.92);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff8ef', 3.0);
    keyLight.position.set(4.5, 9, 6.5);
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

    const frontFill = new THREE.DirectionalLight('#e8f2fc', 2.1);
    frontFill.position.set(-3.2, 4.2, 7.2);
    scene.add(frontFill);

    const rimLight = new THREE.DirectionalLight('#ffb496', 1.85);
    rimLight.position.set(-5.5, 4.5, -5.0);
    scene.add(rimLight);

    const rightRim = new THREE.DirectionalLight('#d8e6f5', 1.5);
    rightRim.position.set(5.5, 3.5, -4.5);
    scene.add(rightRim);

    const centerWorkLight = new THREE.PointLight('#fff4e4', 3.5, 14, 1.4);
    centerWorkLight.position.set(0.2, 3.1, 2.4);
    scene.add(centerWorkLight);

    // Floor Grid & Shadow Plane
    const grid = new THREE.GridHelper(16, 32, '#d88868', '#2f3238');
    grid.position.y = -1.35;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.34;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.34;
    }
    scene.add(grid);

    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.36 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -1.34;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Resource Trackers & Bright High-Contrast Procedural Materials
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

    const steelTex = createSurfaceTexture('#666d78', '#87909c', '#454a52', 1200);
    const mixTex = createSurfaceTexture('#81868e', '#aaafb8', '#555a60', 2200);
    const greenBlockTex = createSurfaceTexture('#7f868f', '#9da4ad', '#5e646c', 1700);
    const curedBlockTex = createSurfaceTexture('#9ea4ac', '#bec4cc', '#777c84', 1800);

    const frameSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#8e96a2',
        roughness: 0.48,
        metalness: 0.45,
      })
    );
    const moldSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#a2aab6',
        roughness: 0.36,
        metalness: 0.55,
      })
    );
    const chromeSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#dce4ee',
        roughness: 0.22,
        metalness: 0.72,
      })
    );
    const accentRustMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#df8666',
        roughness: 0.38,
        metalness: 0.22,
        emissive: new THREE.Color('#c87a5d'),
        emissiveIntensity: 0.22,
      })
    );
    const jcbAmberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#edb034',
        roughness: 0.35,
        metalness: 0.18,
      })
    );
    const tireRubberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#2e3136',
        roughness: 0.85,
        metalness: 0.05,
      })
    );
    const cabBodyMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#4c525c',
        roughness: 0.42,
        metalness: 0.35,
      })
    );
    const windshieldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#95bdd8',
        roughness: 0.18,
        metalness: 0.35,
      })
    );
    const wetMixMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: mixTex,
        color: '#9ca2aa',
        roughness: 0.88,
      })
    );
    const greenBlockMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: greenBlockTex,
        color: '#9fa6af',
        roughness: 0.85,
        metalness: 0.02,
      })
    );
    const curedBlockMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: curedBlockTex,
        color: '#bcc2ca',
        roughness: 0.8,
        metalness: 0.03,
      })
    );
    const palletMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#7c6e62',
        roughness: 0.82,
        metalness: 0.12,
      })
    );

    const lineRoot = new THREE.Group();
    scene.add(lineRoot);

    const wheelGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 20));
    const rimHubGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 16));
    const addWheel = (parent, wx, wy, wz) => {
      const w = new THREE.Mesh(wheelGeo, tireRubberMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, wy, wz);
      w.castShadow = true;
      parent.add(w);
      const hub = new THREE.Mesh(rimHubGeo, chromeSteelMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, wy, wz);
      parent.add(hub);
    };

    // ── STAGE 01: TRUCK ARRIVAL & RAW MATERIAL UNLOADING ──────────────────────────
    const stage0Group = new THREE.Group();
    lineRoot.add(stage0Group);

    const unloadPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.8, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    unloadPad.position.set(0, -1.25, 0);
    unloadPad.receiveShadow = true;
    stage0Group.add(unloadPad);

    const mound1 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.95, 0.78, 24)), wetMixMat);
    mound1.position.set(1.05, -0.78, 0.12);
    mound1.castShadow = true;
    stage0Group.add(mound1);

    const mound2 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.68, 0.56, 20)), curedBlockMat);
    mound2.position.set(1.38, -0.9, -0.45);
    mound2.castShadow = true;
    stage0Group.add(mound2);

    const truckChassis = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.05, 0.16, 0.88, 2, 0.02)), cabBodyMat);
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

    const tipperBedPivot = new THREE.Group();
    tipperBedPivot.position.set(0.28, -0.82, 0);
    stage0Group.add(tipperBedPivot);

    const dumperBox = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.32, 0.52, 0.86, 2, 0.025)), chromeSteelMat);
    dumperBox.position.set(-0.66, 0.28, 0);
    dumperBox.castShadow = true;
    tipperBedPivot.add(dumperBox);

    const dumperLoad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.18, 0.74)), wetMixMat);
    dumperLoad.position.set(-0.66, 0.5, 0);
    tipperBedPivot.add(dumperLoad);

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
        color: '#e6eaef',
        size: 0.06,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
      })
    );
    unloadMat.userData = { baseOpacity: 0.88 };
    const unloadStream = new THREE.Points(unloadGeo, unloadMat);
    stage0Group.add(unloadStream);

    // ── STAGE 02: BATCHING PLANT (JCB LOADER & WEIGH-BATCHING BINS) ───────────────
    const stage1Group = new THREE.Group();
    lineRoot.add(stage1Group);

    const batchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.9, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    batchPad.position.set(0, -1.25, 0);
    batchPad.receiveShadow = true;
    stage1Group.add(batchPad);

    // Twin Weigh-Batching Plant Hopper Frame (Right Side)
    const binLegGeo = trackGeo(new THREE.BoxGeometry(0.12, 1.38, 0.12));
    [
      [0.35, -0.56],
      [1.52, -0.56],
      [0.35, 0.56],
      [1.52, 0.56],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(binLegGeo, chromeSteelMat);
      leg.position.set(lx, -0.48, lz);
      leg.castShadow = true;
      stage1Group.add(leg);
    });

    const binHopper = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.78, 0.36, 0.94, 4)), moldSteelMat);
    binHopper.rotation.y = Math.PI / 4;
    binHopper.position.set(0.94, 0.45, 0);
    binHopper.castShadow = true;
    stage1Group.add(binHopper);

    const binCollar = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 0.14, 1.22, 2, 0.02)), accentRustMat);
    binCollar.position.set(0.94, 0.95, 0);
    stage1Group.add(binCollar);

    const binFill = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.96, 0.16, 0.96)), wetMixMat);
    binFill.position.set(0.94, 0.93, 0);
    stage1Group.add(binFill);

    // JCB Loader Body (Left Side facing right into Batching Bin)
    const jcbBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 0.52, 0.84, 2, 0.04)), jcbAmberMat);
    jcbBody.position.set(-0.95, -0.68, 0);
    jcbBody.castShadow = true;
    stage1Group.add(jcbBody);

    const jcbCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.68, 0.64, 0.72, 2, 0.03)), cabBodyMat);
    jcbCab.position.set(-1.05, -0.14, 0);
    jcbCab.castShadow = true;
    stage1Group.add(jcbCab);

    const jcbGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.36, 0.58)), windshieldMat);
    jcbGlass.position.set(-0.7, -0.1, 0);
    stage1Group.add(jcbGlass);

    [
      [-1.28, -0.98, 0.45],
      [-1.28, -0.98, -0.45],
      [-0.6, -0.98, 0.45],
      [-0.6, -0.98, -0.45],
    ].forEach(([wx, wy, wz]) => addWheel(stage1Group, wx, wy, wz));

    const jcbBoomPivot = new THREE.Group();
    jcbBoomPivot.position.set(-0.68, -0.46, 0);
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

    const jcbBucket = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.56, 0.38, 0.86, 2, 0.03)), cabBodyMat);
    jcbBucket.position.set(0.2, 0, 0);
    jcbBucket.castShadow = true;
    jcbBucketPivot.add(jcbBucket);

    const jcbBucketCharge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.18, 0.72)), wetMixMat);
    jcbBucketCharge.position.set(0.18, 0.15, 0);
    jcbBucketPivot.add(jcbBucketCharge);

    // ── STAGE 03: DEDICATED INCLINED BELT CONVEYOR TRANSFER ───────────────────────
    const stage2Group = new THREE.Group();
    lineRoot.add(stage2Group);

    const convPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.0, 0.18, 1.8, 2, 0.02)), frameSteelMat);
    convPad.position.set(0, -1.25, 0);
    convPad.receiveShadow = true;
    stage2Group.add(convPad);

    // Receiving Feed Boot Hopper (Left)
    const convInfeed = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.56, 0.32, 0.65, 4)), moldSteelMat);
    convInfeed.rotation.y = Math.PI / 4;
    convInfeed.position.set(-1.38, -0.68, 0);
    convInfeed.castShadow = true;
    stage2Group.add(convInfeed);

    // Tall Steel Truss Conveyor Support Stanchions
    const stLeg1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.9, 0.66)), chromeSteelMat);
    stLeg1.position.set(-0.4, -0.72, 0);
    const stLeg2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.55, 0.66)), chromeSteelMat);
    stLeg2.position.set(0.95, -0.4, 0);
    stage2Group.add(stLeg1, stLeg2);

    // Long Inclined Belt Conveyor Assembly
    const beltAssembly = new THREE.Group();
    beltAssembly.position.set(0.02, -0.1, 0);
    beltAssembly.rotation.z = 0.36;
    stage2Group.add(beltAssembly);

    const mainTruss = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.25, 0.22, 0.72, 2, 0.02)), moldSteelMat);
    mainTruss.castShadow = true;
    beltAssembly.add(mainTruss);

    const rubberBelt = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.18, 0.06, 0.56)), cabBodyMat);
    rubberBelt.position.set(0, 0.12, 0);
    beltAssembly.add(rubberBelt);

    const rollerGeo = trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.76, 16));
    [-1.56, 0, 1.56].forEach((rx) => {
      const roller = new THREE.Mesh(rollerGeo, accentRustMat);
      roller.rotation.x = Math.PI / 2;
      roller.position.set(rx, 0.04, 0);
      beltAssembly.add(roller);
    });

    // Moving Aggregate & Cement Chunks Climbing Belt
    const beltChunks = [];
    const chunkGeo = trackGeo(new RoundedBoxGeometry(0.22, 0.14, 0.34, 2, 0.025));
    for (let i = 0; i < 8; i++) {
      const chunk = new THREE.Mesh(chunkGeo, i % 3 === 0 ? accentRustMat : curedBlockMat);
      chunk.userData = { phase: i / 8 };
      chunk.castShadow = true;
      stage2Group.add(chunk);
      beltChunks.push(chunk);
    }

    // Discharge Stream off Head Pulley (Right)
    const convDropCount = 65;
    const convDropPos = new Float32Array(convDropCount * 3);
    const convDropSpeeds = [];
    for (let i = 0; i < convDropCount; i++) {
      convDropPos[i * 3] = 1.48 + (Math.random() - 0.5) * 0.22;
      convDropPos[i * 3 + 1] = -0.95 + Math.random() * 1.35;
      convDropPos[i * 3 + 2] = (Math.random() - 0.5) * 0.34;
      convDropSpeeds.push(0.02 + Math.random() * 0.015);
    }
    const convDropGeo = trackGeo(new THREE.BufferGeometry());
    convDropGeo.setAttribute('position', new THREE.BufferAttribute(convDropPos, 3));
    const convDropMat = trackMat(
      new THREE.PointsMaterial({
        color: '#ebeff4',
        size: 0.056,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
      })
    );
    convDropMat.userData = { baseOpacity: 0.88 };
    stage2Group.add(new THREE.Points(convDropGeo, convDropMat));

    // ── STAGE 04: PLANETARY MIXER (UNIFORM CONCRETE MIXING) ────────────────────────
    const stage3Group = new THREE.Group();
    lineRoot.add(stage3Group);

    const mixerBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.8, 0.28, 2.2, 2, 0.03)), frameSteelMat);
    mixerBase.position.set(0, -1.18, 0);
    mixerBase.receiveShadow = true;
    stage3Group.add(mixerBase);

    const mixerDrumMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#8892a0',
        roughness: 0.4,
        metalness: 0.55,
        side: THREE.DoubleSide,
      })
    );
    const mixerFloorDisk = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.18, 1.18, 0.14, 36)), mixerDrumMat);
    mixerFloorDisk.position.set(0, -0.82, 0);
    stage3Group.add(mixerFloorDisk);

    const mixerWall = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.22, 1.22, 0.72, 36, 1, true)), mixerDrumMat);
    mixerWall.position.set(0, -0.44, 0);
    mixerWall.castShadow = true;
    stage3Group.add(mixerWall);

    const mixerCollar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.22, 0.055, 14, 48)), accentRustMat);
    mixerCollar.rotation.x = Math.PI / 2;
    mixerCollar.position.set(0, -0.08, 0);
    stage3Group.add(mixerCollar);

    const wetMixBed = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.15, 1.15, 0.36, 32)), wetMixMat);
    wetMixBed.position.set(0, -0.6, 0);
    wetMixBed.receiveShadow = true;
    stage3Group.add(wetMixBed);

    const mixerRotor = new THREE.Group();
    mixerRotor.position.set(0, -0.36, 0);
    stage3Group.add(mixerRotor);

    const centerHub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.26, 0.3, 0.62, 20)), chromeSteelMat);
    mixerRotor.add(centerHub);

    const bladeGeo = trackGeo(new RoundedBoxGeometry(0.82, 0.16, 0.09, 2, 0.015));
    [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((angle, i) => {
      const armPivot = new THREE.Group();
      armPivot.rotation.y = angle;
      const blade = new THREE.Mesh(bladeGeo, i % 2 === 0 ? accentRustMat : chromeSteelMat);
      blade.position.set(0.6, -0.06, 0);
      blade.rotation.x = 0.35;
      blade.castShadow = true;
      armPivot.add(blade);
      mixerRotor.add(armPivot);
    });

    // Overhead Cement & Water Dosing Pipe
    const waterChute = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.16, 0.56, 16)), accentRustMat);
    waterChute.position.set(-0.55, 0.82, -0.15);
    stage3Group.add(waterChute);

    // ── STAGE 05: MAIN MACHINE PRESSING (BRIGHT HIGH-STROKE HYDRAULIC PUNCHING) ────
    const stage4Group = new THREE.Group();
    lineRoot.add(stage4Group);

    const pressBed = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.8, 0.28, 1.8, 2, 0.03)), moldSteelMat);
    pressBed.position.set(0, -1.18, 0);
    pressBed.receiveShadow = true;
    stage4Group.add(pressBed);

    const vibPlate = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.1, 0.16, 1.28, 2, 0.02)), chromeSteelMat);
    vibPlate.position.set(0, -0.94, 0);
    stage4Group.add(vibPlate);

    const colGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 2.65, 16));
    [
      [-1.18, -0.68],
      [1.18, -0.68],
      [-1.18, 0.68],
      [1.18, 0.68],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, chromeSteelMat);
      col.position.set(cx, 0.12, cz);
      col.castShadow = true;
      stage4Group.add(col);
    });

    const pressCrown = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.78, 0.34, 1.72, 2, 0.03)), moldSteelMat);
    pressCrown.position.set(0, 1.32, 0);
    pressCrown.castShadow = true;
    stage4Group.add(pressCrown);

    const hydBarrelGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.58, 20));
    [-0.55, 0.55].forEach((hx) => {
      const barrel = new THREE.Mesh(hydBarrelGeo, accentRustMat);
      barrel.position.set(hx, 1.68, 0);
      barrel.castShadow = true;
      stage4Group.add(barrel);
    });

    // Cutaway Precision Steel Mold Box (low cutaway front lip so you clearly see all 4 blocks getting punched!)
    const moldFrontLip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.9, 0.16, 0.07)), moldSteelMat);
    moldFrontLip.position.set(0, -0.78, 0.48);
    const moldBack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.9, 0.44, 0.07)), moldSteelMat);
    moldBack.position.set(0, -0.64, -0.48);
    const moldLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.44, 1.0)), moldSteelMat);
    moldLeft.position.set(-0.92, -0.64, 0);
    const moldRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.44, 1.0)), moldSteelMat);
    moldRight.position.set(0.92, -0.64, 0);
    stage4Group.add(moldFrontLip, moldBack, moldLeft, moldRight);

    // 4 High-Contrast Molded Blocks inside Cavities (subtle compression squish during punch)
    const moldBlockGeo = trackGeo(new RoundedBoxGeometry(0.38, 0.38, 0.76, 2, 0.02));
    const pressBlocks = [];
    [-0.63, -0.21, 0.21, 0.63].forEach((bx) => {
      const b = new THREE.Mesh(moldBlockGeo, greenBlockMat);
      b.position.set(bx, -0.65, 0);
      b.castShadow = true;
      stage4Group.add(b);
      pressBlocks.push(b);
    });

    // Articulated Punching Head Assembly (bright chrome pistons + orange upper ram + 4 vertical punch shoes!)
    const ramHeadGroup = new THREE.Group();
    stage4Group.add(ramHeadGroup);

    const ramPlaten = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.82, 0.16, 0.9, 2, 0.02)), accentRustMat);
    ramPlaten.position.set(0, 0.16, 0);
    ramPlaten.castShadow = true;
    ramHeadGroup.add(ramPlaten);

    // 4 Individual Vertical Punch Shoes that slam squarely onto each of the 4 blocks
    const shoeGeo = trackGeo(new RoundedBoxGeometry(0.34, 0.22, 0.7, 2, 0.015));
    [-0.63, -0.21, 0.21, 0.63].forEach((sx) => {
      const shoe = new THREE.Mesh(shoeGeo, chromeSteelMat);
      shoe.position.set(sx, -0.02, 0);
      shoe.castShadow = true;
      ramHeadGroup.add(shoe);
    });

    const pistonRodGeo = trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 1.25, 16));
    [-0.55, 0.55].forEach((px) => {
      const rod = new THREE.Mesh(pistonRodGeo, chromeSteelMat);
      rod.position.set(px, 0.82, 0);
      ramHeadGroup.add(rod);
    });

    // ── STAGE 06: FORKLIFT STACKING PRESSED BLOCKS ────────────────────────────────
    const stage5Group = new THREE.Group();
    lineRoot.add(stage5Group);

    const stackPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.8, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    stackPad.position.set(0, -1.25, 0);
    stackPad.receiveShadow = true;
    stage5Group.add(stackPad);

    const forkStackBlockGeo = trackGeo(new RoundedBoxGeometry(0.42, 0.28, 0.36, 2, 0.015));
    const yardPallet = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.1, 0.08, 0.96, 2, 0.01)), palletMat);
    yardPallet.position.set(1.05, -1.11, 0);
    stage5Group.add(yardPallet);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        for (let d = 0; d < 2; d++) {
          const blk = new THREE.Mesh(forkStackBlockGeo, greenBlockMat);
          blk.position.set(0.82 + c * 0.45, -0.92 + r * 0.3, -0.2 + d * 0.4);
          blk.castShadow = true;
          stage5Group.add(blk);
        }
      }
    }

    const forkBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.18, 0.56, 0.82, 2, 0.04)), jcbAmberMat);
    forkBody.position.set(-0.98, -0.68, 0);
    forkBody.castShadow = true;
    stage5Group.add(forkBody);

    const forkCabFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.66, 0.68)), cabBodyMat);
    forkCabFrame.position.set(-0.96, -0.08, 0);
    stage5Group.add(forkCabFrame);

    [
      [-1.36, -1.04, 0.42],
      [-1.36, -1.04, -0.42],
      [-0.58, -1.04, 0.42],
      [-0.58, -1.04, -0.42],
    ].forEach(([wx, wy, wz]) => addWheel(stage5Group, wx, wy, wz));

    const mastGeo = trackGeo(new THREE.BoxGeometry(0.08, 1.95, 0.09));
    [-0.24, 0.24].forEach((mz) => {
      const rail = new THREE.Mesh(mastGeo, chromeSteelMat);
      rail.position.set(-0.34, -0.18, mz);
      rail.castShadow = true;
      stage5Group.add(rail);
    });

    const forkCarriage = new THREE.Group();
    stage5Group.add(forkCarriage);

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

    // ── STAGE 07: WATER CURING YARD (15–21 DAYS) ──────────────────────────────────
    const stage6Group = new THREE.Group();
    lineRoot.add(stage6Group);

    const yardPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.4, 0.24, 1.8, 2, 0.03)), frameSteelMat);
    yardPad.position.set(0, -1.21, 0);
    yardPad.receiveShadow = true;
    stage6Group.add(yardPad);

    const curedUnitGeo = trackGeo(new RoundedBoxGeometry(0.68, 0.34, 0.44, 2, 0.02));
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        for (let z = 0; z < 2; z++) {
          const offsetX = row % 2 === 1 ? 0.18 : 0;
          const blk = new THREE.Mesh(curedUnitGeo, curedBlockMat);
          blk.position.set(-0.82 + col * 0.74 + offsetX, -0.9 + row * 0.365, -0.25 + z * 0.5);
          blk.castShadow = true;
          stage6Group.add(blk);
        }
      }
    }

    const postGeo = trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 2.45, 12));
    [-1.45, 1.45].forEach((px) => {
      const post = new THREE.Mesh(postGeo, moldSteelMat);
      post.position.set(px, 0.02, -0.58);
      stage6Group.add(post);
    });

    const pipeBar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.058, 0.058, 3.05, 16)), chromeSteelMat);
    pipeBar.rotation.z = Math.PI / 2;
    pipeBar.position.set(0, 1.2, 0);
    stage6Group.add(pipeBar);

    const nozzleGeo = trackGeo(new THREE.ConeGeometry(0.08, 0.15, 12));
    [-0.9, -0.3, 0.3, 0.9].forEach((nx) => {
      const nozzle = new THREE.Mesh(nozzleGeo, accentRustMat);
      nozzle.rotation.x = Math.PI;
      nozzle.position.set(nx, 1.1, 0);
      stage6Group.add(nozzle);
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
        color: '#bfe6fa',
        size: 0.048,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
      })
    );
    waterMat.userData = { baseOpacity: 0.8 };
    stage6Group.add(new THREE.Points(waterGeo, waterMat));

    // ── STAGE 08: READY FOR DISPATCH (FLATBED LOADING) ────────────────────────────
    const stage7Group = new THREE.Group();
    lineRoot.add(stage7Group);

    const dispatchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.0, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    dispatchPad.position.set(0, -1.25, 0);
    dispatchPad.receiveShadow = true;
    stage7Group.add(dispatchPad);

    const flatbedTruckGroup = new THREE.Group();
    stage7Group.add(flatbedTruckGroup);

    const dispatchCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.72, 0.74, 0.96, 2, 0.04)), accentRustMat);
    dispatchCab.position.set(1.22, -0.45, 0);
    dispatchCab.castShadow = true;
    flatbedTruckGroup.add(dispatchCab);

    const dispatchGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.3, 0.8)), windshieldMat);
    dispatchGlass.position.set(1.56, -0.34, 0);
    flatbedTruckGroup.add(dispatchGlass);

    const flatbedDeck = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.55, 0.16, 1.04, 2, 0.02)), moldSteelMat);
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

    [-1.05, 0.08].forEach((px) => {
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
      stage7Group,
    ];
    // Clone materials per stage so fading inactive stages never mutates active stage opacity
    stages.forEach((grp) => isolateStageMaterials(grp, trackMat));

    let focusVal = 0;
    let curRootRotY = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetStage = liveRef.current.activeStage ?? 0;

      // Smooth dolly transition across all 8 stages
      focusVal = lerpVal(focusVal, targetStage, 0.1);

      stages.forEach((grp, idx) => {
        const dist = idx - focusVal;
        grp.position.x = dist * 5.4;
        const op = clamp01(1.12 - Math.abs(dist) * 1.25);
        setGroupOpacity(grp, op);
      });

      // Stage 01: Tipper Truck tilts smoothly up to unload aggregates
      const dumpCycle = (Math.sin(t * 1.45) + 1) * 0.5;
      tipperBedPivot.rotation.z = -dumpCycle * 0.55;
      const uPos = unloadGeo.getAttribute('position');
      for (let i = 0; i < unloadCount; i++) {
        let py = uPos.getY(i) - unloadSpeeds[i];
        if (py < -0.96) py = -0.22;
        uPos.setY(i, py);
      }
      uPos.needsUpdate = true;

      // Stage 02: JCB Boom scoops & lifts aggregate into weigh-batching plant bin
      const jcbCycle = (Math.sin(t * 1.25) + 1) * 0.5;
      jcbBoomPivot.rotation.z = -0.28 + jcbCycle * 0.92;
      jcbBucketPivot.rotation.z = jcbCycle > 0.72 ? -0.65 : 0.25;

      // Stage 03: Conveyor granules climb the belt and discharge cleanly into mixer chute
      beltChunks.forEach((chunk) => {
        const p = (chunk.userData.phase + t * 0.32) % 1;
        chunk.position.set(-1.38 + p * 2.86, -0.58 + p * 1.06, 0);
      });
      const cPos = convDropGeo.getAttribute('position');
      for (let i = 0; i < convDropCount; i++) {
        let py = cPos.getY(i) - convDropSpeeds[i];
        if (py < -1.02) py = 0.4;
        cPos.setY(i, py);
      }
      cPos.needsUpdate = true;

      // Stage 04: Planetary Mixer blades spin briskly in wet mix
      mixerRotor.rotation.y = t * 1.65;

      // Stage 05: High-stroke Hydraulic Punching / Pressing into 4 block cavities
      const rawSin = Math.sin(t * 2.1);
      const punchCycle = Math.pow((rawSin + 1) * 0.5, 1.6); // crisp punch downward stroke
      ramHeadGroup.position.y = -0.35 + punchCycle * 0.85;
      const isImpact = punchCycle < 0.16;
      vibPlate.position.x = isImpact ? Math.sin(t * 60) * 0.018 : 0;
      pressBlocks.forEach((b) => {
        b.scale.y = isImpact ? 0.92 : 1;
      });

      // Stage 06: Forklift lifts pallet of freshly formed green blocks onto yard stack
      const liftCycle = (Math.sin(t * 1.3) + 1) * 0.5;
      forkCarriage.position.y = -0.82 + liftCycle * 0.95;

      // Stage 07: Overhead water curing droplets over stacked blocks
      const wPos = waterGeo.getAttribute('position');
      for (let i = 0; i < waterCount; i++) {
        let wy = wPos.getY(i) - waterSpeeds[i];
        if (wy < -0.95) wy = 1.02;
        wPos.setY(i, wy);
      }
      wPos.needsUpdate = true;

      // Stage 08: Loaded flatbed dispatch truck ready to roll out
      flatbedTruckGroup.position.x = Math.sin(t * 0.9) * 0.14;

      // Ambient idle turntable showcase sway
      const idleActive = !isDragging && t - lastInteractionTime > 1.8;
      const tgtRootRotY = idleActive ? Math.sin(t * 0.36) * 0.12 : 0;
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
      aria-label="Interactive 3D 8-Stage Block Manufacturing Workflow Model"
    />
  );
}
