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

export default function Manufacturing3DScene({ activeStage = 0, enableZoom = false, zoomClassName = 'bottom-3 right-3' }) {
  const mountRef = useRef(null);
  const cameraApiRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const liveRef = useRef({ activeStage, enableZoom });

  useEffect(() => {
    liveRef.current = { activeStage, enableZoom };
  }, [activeStage, enableZoom]);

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
    renderer.toneMappingExposure = 1.72;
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
    controls.enableZoom = Boolean(enableZoom);
    controls.minDistance = 3.0;
    controls.maxDistance = 11.5;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.target.set(0, -0.05, 0);
    controls.update();

    cameraApiRef.current = {
      zoom: (factor) => {
        const offset = camera.position.clone().sub(controls.target);
        const nextDist = Math.max(3.0, Math.min(11.5, offset.length() * factor));
        offset.setLength(nextDist);
        camera.position.copy(controls.target).add(offset);
        controls.update();
      },
      reset: () => {
        camera.position.set(3.45, 2.05, 5.25);
        controls.target.set(0, -0.05, 0);
        controls.update();
      },
    };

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
    const hemi = new THREE.HemisphereLight('#ffffff', '#686e78', 2.05);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight('#ffffff', 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff8ef', 3.4);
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

    const frontFill = new THREE.DirectionalLight('#eef6ff', 2.55);
    frontFill.position.set(-3.2, 4.4, 7.6);
    scene.add(frontFill);

    const rimLight = new THREE.DirectionalLight('#ffb496', 1.95);
    rimLight.position.set(-5.5, 4.5, -5.0);
    scene.add(rimLight);

    const rightRim = new THREE.DirectionalLight('#dceaf8', 1.65);
    rightRim.position.set(5.5, 3.5, -4.5);
    scene.add(rightRim);

    const centerWorkLight = new THREE.PointLight('#fff6ea', 4.6, 16, 1.3);
    centerWorkLight.position.set(0.2, 3.2, 2.8);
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

    const steelTex = createSurfaceTexture('#6d7480', '#929ba8', '#4c525b', 1200);
    const mixTex = createSurfaceTexture('#878d96', '#b2b7c0', '#5c6168', 2200);
    const greenBlockTex = createSurfaceTexture('#8f96a0', '#b2b8c2', '#6c727a', 1700);
    const curedBlockTex = createSurfaceTexture('#aeb4bc', '#cfd5dd', '#848a92', 1800);

    const frameSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#969eaa',
        roughness: 0.46,
        metalness: 0.44,
      })
    );
    const moldSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#b0b8c4',
        roughness: 0.34,
        metalness: 0.52,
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
        color: '#b2bac4',
        roughness: 0.82,
        metalness: 0.02,
      })
    );
    const curedBlockMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: curedBlockTex,
        color: '#c8ced6',
        roughness: 0.78,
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

    // ── STAGE 01: BATCHING PLANT (JCB LOADER & WEIGH-BATCHING BINS) ───────────────
    const stage1Group = new THREE.Group();
    lineRoot.add(stage1Group);

    const batchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.3, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    batchPad.position.set(0, -1.25, 0);
    batchPad.receiveShadow = true;
    stage1Group.add(batchPad);

    // Twin Weigh-Batching Plant Hopper Frame (Right Side — lowered for vertical balance)
    const binLegGeo = trackGeo(new THREE.BoxGeometry(0.12, 1.46, 0.12));
    [
      [0.45, -0.56],
      [1.61, -0.56],
      [0.45, 0.56],
      [1.61, 0.56],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(binLegGeo, chromeSteelMat);
      leg.position.set(lx, -0.44, lz);
      leg.castShadow = true;
      stage1Group.add(leg);
    });

    const binHopper = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.8, 0.36, 0.78, 4)), moldSteelMat);
    binHopper.rotation.y = Math.PI / 4;
    binHopper.position.set(1.03, -0.04, 0);
    binHopper.castShadow = true;
    stage1Group.add(binHopper);

    // Open-mouth rust steel collar perimeter (4 rim rails so aggregate fill is clearly visible inside)
    const collarRailXGeo = trackGeo(new RoundedBoxGeometry(1.26, 0.12, 0.11, 2, 0.02));
    const collarRailZGeo = trackGeo(new RoundedBoxGeometry(0.11, 0.12, 1.04, 2, 0.02));
    [0.575, -0.575].forEach((cz) => {
      const railX = new THREE.Mesh(collarRailXGeo, accentRustMat);
      railX.position.set(1.03, 0.36, cz);
      stage1Group.add(railX);
    });
    [0.455, 1.605].forEach((cx) => {
      const railZ = new THREE.Mesh(collarRailZGeo, accentRustMat);
      railZ.position.set(cx, 0.36, 0);
      stage1Group.add(railZ);
    });

    const binFill = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.98, 0.14, 0.98)), wetMixMat);
    binFill.position.set(1.03, 0.27, 0);
    stage1Group.add(binFill);

    // JCB Loader Group (Left Side — scoops low, lifts high, then pulls slightly forward to pour over rim)
    const jcbLoaderGroup = new THREE.Group();
    stage1Group.add(jcbLoaderGroup);

    const jcbBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.14, 0.52, 0.84, 2, 0.04)), jcbAmberMat);
    jcbBody.position.set(-1.34, -0.68, 0);
    jcbBody.castShadow = true;
    jcbLoaderGroup.add(jcbBody);

    const jcbCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.66, 0.64, 0.72, 2, 0.03)), cabBodyMat);
    jcbCab.position.set(-1.44, -0.14, 0);
    jcbCab.castShadow = true;
    jcbLoaderGroup.add(jcbCab);

    const jcbGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.36, 0.58)), windshieldMat);
    jcbGlass.position.set(-1.1, -0.1, 0);
    jcbLoaderGroup.add(jcbGlass);

    [
      [-1.65, -0.98, 0.45],
      [-1.65, -0.98, -0.45],
      [-0.99, -0.98, 0.45],
      [-0.99, -0.98, -0.45],
    ].forEach(([wx, wy, wz]) => addWheel(jcbLoaderGroup, wx, wy, wz));

    const jcbBoomPivot = new THREE.Group();
    jcbBoomPivot.position.set(-1.08, -0.28, 0);
    jcbLoaderGroup.add(jcbBoomPivot);

    const armBarGeo = trackGeo(new RoundedBoxGeometry(1.18, 0.12, 0.1, 2, 0.015));
    [-0.36, 0.36].forEach((az) => {
      const arm = new THREE.Mesh(armBarGeo, jcbAmberMat);
      arm.position.set(0.52, 0.06, az);
      arm.castShadow = true;
      jcbBoomPivot.add(arm);
    });

    const jcbBucketPivot = new THREE.Group();
    jcbBucketPivot.position.set(1.1, 0.06, 0);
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

    // ── STAGE 04: MAIN MACHINE HYDRAULIC PRESS (BRIGHT HIGH-STROKE PUNCHING) ──────
    const stage4Group = new THREE.Group();
    lineRoot.add(stage4Group);

    const pressCavityLight = new THREE.PointLight('#fff9ee', 3.4, 7.5, 1.15);
    pressCavityLight.position.set(0, 0.25, 1.45);
    stage4Group.add(pressCavityLight);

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

    // ── STAGE 05: FORKLIFT TRANSPORT TO WATER CURING ZONE ─────────────────────────
    const stage5Group = new THREE.Group();
    lineRoot.add(stage5Group);

    const stackPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.1, 0.18, 2.0, 2, 0.02)), frameSteelMat);
    stackPad.position.set(0, -1.25, 0);
    stackPad.receiveShadow = true;
    stage5Group.add(stackPad);

    const forkStackBlockGeo = trackGeo(new RoundedBoxGeometry(0.42, 0.28, 0.36, 2, 0.015));

    // Destination Water Curing Zone Bay marker & resting cured stack (Right side)
    const curingZoneBay = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.45, 0.06, 1.35, 2, 0.01)), moldSteelMat);
    curingZoneBay.position.set(1.18, -1.14, 0);
    stage5Group.add(curingZoneBay);

    const yardPallet = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.1, 0.08, 0.96, 2, 0.01)), palletMat);
    yardPallet.position.set(1.22, -1.07, 0);
    stage5Group.add(yardPallet);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        for (let d = 0; d < 2; d++) {
          const blk = new THREE.Mesh(forkStackBlockGeo, greenBlockMat);
          blk.position.set(0.99 + c * 0.45, -0.88 + r * 0.3, -0.2 + d * 0.4);
          blk.castShadow = true;
          stage5Group.add(blk);
        }
      }
    }

    // Animated Forklift Vehicle picking up stacked pallet & moving toward curing zone
    const forkVehicleGroup = new THREE.Group();
    stage5Group.add(forkVehicleGroup);

    const forkBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.14, 0.54, 0.8, 2, 0.04)), jcbAmberMat);
    forkBody.position.set(-0.98, -0.68, 0);
    forkBody.castShadow = true;
    forkVehicleGroup.add(forkBody);

    const forkCabFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.74, 0.64, 0.66)), cabBodyMat);
    forkCabFrame.position.set(-0.96, -0.09, 0);
    forkVehicleGroup.add(forkCabFrame);

    [
      [-1.34, -1.04, 0.42],
      [-1.34, -1.04, -0.42],
      [-0.58, -1.04, 0.42],
      [-0.58, -1.04, -0.42],
    ].forEach(([wx, wy, wz]) => addWheel(forkVehicleGroup, wx, wy, wz));

    const mastGeo = trackGeo(new THREE.BoxGeometry(0.08, 1.95, 0.09));
    [-0.24, 0.24].forEach((mz) => {
      const rail = new THREE.Mesh(mastGeo, chromeSteelMat);
      rail.position.set(-0.34, -0.18, mz);
      rail.castShadow = true;
      forkVehicleGroup.add(rail);
    });

    const forkCarriage = new THREE.Group();
    forkVehicleGroup.add(forkCarriage);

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

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        for (let d = 0; d < 2; d++) {
          const blk = new THREE.Mesh(forkStackBlockGeo, greenBlockMat);
          blk.position.set(0.08 + c * 0.46, 0.06 + r * 0.3, -0.2 + d * 0.4);
          blk.castShadow = true;
          forkCarriage.add(blk);
        }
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

    // ── STAGE 07: FINAL DISPATCH STACKING (FORKLIFT ARRANGING TIGHT CUBE BUNDLE) ───
    const stage7Group = new THREE.Group();
    lineRoot.add(stage7Group);

    const dispatchPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.2, 0.18, 2.2, 2, 0.02)), frameSteelMat);
    dispatchPad.position.set(0, -1.25, 0);
    dispatchPad.receiveShadow = true;
    stage7Group.add(dispatchPad);

    // Dispatch Zone Base Plinth & Tight Interlocking 6" Solid Block Cube Bundle (Right Side, matching 6-inch-solid-blocks.jpg)
    const dispatchCubeBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.65, 0.08, 1.5, 2, 0.015)), moldSteelMat);
    dispatchCubeBase.position.set(0.84, -1.12, 0);
    stage7Group.add(dispatchCubeBase);

    const bundleBlockA = trackGeo(new RoundedBoxGeometry(0.46, 0.29, 0.29, 2, 0.012));
    const bundleBlockB = trackGeo(new RoundedBoxGeometry(0.29, 0.29, 0.46, 2, 0.012));

    // Neat, tightly packed cross-bonded 4-course cube stack (matches real 6" Solid Block yard bundle)
    for (let row = 0; row < 4; row++) {
      const y = -0.92 + row * 0.295;
      if (row % 2 === 0) {
        for (let c = 0; c < 3; c++) {
          for (let d = 0; d < 4; d++) {
            // Leave top-left corner blocks to be placed or keep crisp tight stack
            if (row === 3 && c === 0 && d >= 1 && d <= 2) continue;
            const blk = new THREE.Mesh(bundleBlockA, (c + d + row) % 3 === 0 ? greenBlockMat : curedBlockMat);
            blk.position.set(0.38 + c * 0.468, y, -0.44 + d * 0.295);
            blk.castShadow = true;
            stage7Group.add(blk);
          }
        }
      } else {
        for (let c = 0; c < 4; c++) {
          for (let d = 0; d < 3; d++) {
            const blk = new THREE.Mesh(bundleBlockB, (c + d + row) % 2 === 0 ? curedBlockMat : greenBlockMat);
            blk.position.set(0.32 + c * 0.296, y, -0.46 + d * 0.468);
            blk.castShadow = true;
            stage7Group.add(blk);
          }
        }
      }
    }

    // Forklift on Left moving cured blocks sideways & placing into the dispatch cube bundle
    const dispatchForkGroup = new THREE.Group();
    stage7Group.add(dispatchForkGroup);

    const dForkBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.12, 0.52, 0.78, 2, 0.04)), jcbAmberMat);
    dForkBody.position.set(-1.12, -0.68, 0);
    dForkBody.castShadow = true;
    dispatchForkGroup.add(dForkBody);

    const dForkCab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.7, 0.62, 0.64)), cabBodyMat);
    dForkCab.position.set(-1.12, -0.1, 0);
    dispatchForkGroup.add(dForkCab);

    [
      [-1.46, -1.04, 0.4],
      [-1.46, -1.04, -0.4],
      [-0.74, -1.04, 0.4],
      [-0.74, -1.04, -0.4],
    ].forEach(([wx, wy, wz]) => addWheel(dispatchForkGroup, wx, wy, wz));

    [-0.22, 0.22].forEach((mz) => {
      const rail = new THREE.Mesh(mastGeo, chromeSteelMat);
      rail.position.set(-0.48, -0.18, mz);
      rail.castShadow = true;
      dispatchForkGroup.add(rail);
    });

    const dispatchCarriage = new THREE.Group();
    dispatchForkGroup.add(dispatchCarriage);

    const dBackplate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.46, 0.66)), accentRustMat);
    dBackplate.position.set(-0.4, 0, 0);
    dispatchCarriage.add(dBackplate);

    [-0.2, 0.2].forEach((tz) => {
      const tine = new THREE.Mesh(tineGeo, chromeSteelMat);
      tine.position.set(0.08, -0.2, tz);
      dispatchCarriage.add(tine);
    });

    // Cured sub-bundle carried by forklift to stack cleanly beside/atop the dispatch cube
    for (let r = 0; r < 2; r++) {
      for (let d = 0; d < 2; d++) {
        const blk = new THREE.Mesh(bundleBlockA, curedBlockMat);
        blk.position.set(0.14, -0.02 + r * 0.295, -0.15 + d * 0.3);
        blk.castShadow = true;
        dispatchCarriage.add(blk);
      }
    }

    // ── SHARED HELPERS FOR STAGE 08–10 (TRUCK & CURED BUNDLES) ────────────────────
    const addCubeBundle = (parent, bx, by, bz, cols = 2, rows = 2, depth = 2) => {
      const grp = new THREE.Group();
      grp.position.set(bx, by, bz);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          for (let d = 0; d < depth; d++) {
            const blk = new THREE.Mesh(
              bundleBlockA,
              (r + c + d) % 3 === 0 ? greenBlockMat : curedBlockMat
            );
            blk.position.set(
              (c - (cols - 1) / 2) * 0.468,
              0.15 + r * 0.295,
              (d - (depth - 1) / 2) * 0.295
            );
            blk.castShadow = true;
            grp.add(blk);
          }
        }
      }
      parent.add(grp);
      return grp;
    };

    const addDeliveryTruck = (parent, tx, facingRight = true) => {
      const truck = new THREE.Group();
      truck.position.set(tx, 0, 0);
      if (!facingRight) truck.rotation.y = Math.PI;

      const chassis = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(2.35, 0.16, 0.88, 2, 0.02)),
        cabBodyMat
      );
      chassis.position.set(0.05, -0.78, 0);
      truck.add(chassis);

      const bed = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(1.52, 0.12, 1.12, 2, 0.02)),
        frameSteelMat
      );
      bed.position.set(-0.35, -0.64, 0);
      bed.castShadow = true;
      bed.receiveShadow = true;
      truck.add(bed);

      const headboard = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(0.08, 0.56, 1.1, 2, 0.015)),
        accentRustMat
      );
      headboard.position.set(0.38, -0.32, 0);
      truck.add(headboard);

      const cab = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(0.68, 0.72, 0.92, 2, 0.03)),
        jcbAmberMat
      );
      cab.position.set(0.78, -0.34, 0);
      cab.castShadow = true;
      truck.add(cab);

      const bumper = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(0.24, 0.34, 0.86, 2, 0.02)),
        cabBodyMat
      );
      bumper.position.set(1.18, -0.53, 0);
      truck.add(bumper);

      const glass = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.06, 0.34, 0.76)),
        windshieldMat
      );
      glass.position.set(1.12, -0.22, 0);
      truck.add(glass);

      [
        [-0.78, -0.98, 0.46],
        [-0.78, -0.98, -0.46],
        [0.82, -0.98, 0.46],
        [0.82, -0.98, -0.46],
      ].forEach(([wx, wy, wz]) => addWheel(truck, wx, wy, wz));

      parent.add(truck);
      return truck;
    };

    // ── STAGE 08: TRUCK LOADING (FORKLIFT LOADING BUNDLES ONTO FLATBED TRUCK) ────
    const stage8Group = new THREE.Group();
    lineRoot.add(stage8Group);

    const truckLoadPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.4, 0.18, 2.2, 2, 0.02)), frameSteelMat);
    truckLoadPad.position.set(0, -1.25, 0);
    truckLoadPad.receiveShadow = true;
    stage8Group.add(truckLoadPad);

    const loadingTruck = addDeliveryTruck(stage8Group, 0.68, true);
    // Front bundle already seated at head of truck bed
    addCubeBundle(loadingTruck, -0.02, -0.58, 0, 1, 2, 3);

    const loadForkGroup = new THREE.Group();
    stage8Group.add(loadForkGroup);

    const lForkBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.06, 0.5, 0.76, 2, 0.04)), jcbAmberMat);
    lForkBody.position.set(-1.35, -0.68, 0);
    lForkBody.castShadow = true;
    loadForkGroup.add(lForkBody);

    const lForkCab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.66, 0.6, 0.62)), cabBodyMat);
    lForkCab.position.set(-1.35, -0.12, 0);
    loadForkGroup.add(lForkCab);

    [
      [-1.67, -0.98, 0.4],
      [-1.67, -0.98, -0.4],
      [-0.99, -0.98, 0.4],
      [-0.99, -0.98, -0.4],
    ].forEach(([wx, wy, wz]) => addWheel(loadForkGroup, wx, wy, wz));

    [-0.22, 0.22].forEach((mz) => {
      const rail = new THREE.Mesh(mastGeo, chromeSteelMat);
      rail.position.set(-0.74, -0.18, mz);
      rail.castShadow = true;
      loadForkGroup.add(rail);
    });

    const loadCarriage = new THREE.Group();
    loadForkGroup.add(loadCarriage);

    const lBackplate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.44, 0.66)), accentRustMat);
    lBackplate.position.set(-0.66, 0, 0);
    loadCarriage.add(lBackplate);

    [-0.2, 0.2].forEach((tz) => {
      const tine = new THREE.Mesh(tineGeo, chromeSteelMat);
      tine.position.set(-0.18, -0.2, tz);
      loadCarriage.add(tine);
    });

    addCubeBundle(loadCarriage, -0.16, -0.18, 0, 1, 2, 2);

    // ── STAGE 09: SITE ARRIVAL & UNLOADING AT PROJECT PLOT ───────────────────────
    const stage9Group = new THREE.Group();
    lineRoot.add(stage9Group);

    const arrivalPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.4, 0.18, 2.2, 2, 0.02)), palletMat);
    arrivalPad.position.set(0, -1.25, 0);
    arrivalPad.receiveShadow = true;
    stage9Group.add(arrivalPad);

    const siteTruck = addDeliveryTruck(stage9Group, -0.78, false);
    addCubeBundle(siteTruck, -0.15, -0.58, 0, 2, 2, 2);

    // Lowered steel unloading ramp off rear of truck + ground skids on right
    const unloadRamp = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.75, 0.06, 0.96, 2, 0.01)), moldSteelMat);
    unloadRamp.rotation.z = -0.38;
    unloadRamp.position.set(0.28, -0.88, 0);
    stage9Group.add(unloadRamp);

    const siteSkid = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.15, 0.08, 1.35, 2, 0.015)), palletMat);
    siteSkid.position.set(1.25, -1.12, 0);
    stage9Group.add(siteSkid);
    addCubeBundle(stage9Group, 1.4, -1.08, 0, 1, 3, 3);

    // Unloaded active bundle transitioning smoothly from ramp onto site skid
    const unloadStackGroup = new THREE.Group();
    addCubeBundle(unloadStackGroup, 0, 0, 0, 1, 2, 2);
    stage9Group.add(unloadStackGroup);

    // ── STAGE 10: ON-SITE STACKING BESIDE & BEHIND BUILDING UNDER CONSTRUCTION ───
    const stage10Group = new THREE.Group();
    lineRoot.add(stage10Group);

    const sitePlotPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(4.5, 0.18, 2.6, 2, 0.02)), palletMat);
    sitePlotPad.position.set(0, -1.25, 0);
    sitePlotPad.receiveShadow = true;
    stage10Group.add(sitePlotPad);

    // Building under construction (front-center-left: RCC columns, rebar starters, slab & blockwork walls)
    const bldgGroup = new THREE.Group();
    bldgGroup.position.set(-0.55, 0, 0.18);
    stage10Group.add(bldgGroup);

    const bldgPlinth = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.95, 0.14, 1.48, 2, 0.02)), frameSteelMat);
    bldgPlinth.position.set(0, -1.09, 0);
    bldgPlinth.receiveShadow = true;
    bldgGroup.add(bldgPlinth);

    const bldgColGeo = trackGeo(new THREE.BoxGeometry(0.14, 1.65, 0.14));
    const rebarGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.26, 6));
    [
      [-0.86, -0.62],
      [0.86, -0.62],
      [-0.86, 0.62],
      [0.86, 0.62],
    ].forEach(([cx, cz]) => {
      const col = new THREE.Mesh(bldgColGeo, moldSteelMat);
      col.position.set(cx, -0.2, cz);
      col.castShadow = true;
      bldgGroup.add(col);
      [-0.03, 0.03].forEach((rx) => {
        const rebar = new THREE.Mesh(rebarGeo, chromeSteelMat);
        rebar.position.set(cx + rx, 0.72, cz);
        bldgGroup.add(rebar);
      });
    });

    // Block masonry infill walls inside the RCC frame
    const wallCourseGeo = trackGeo(new RoundedBoxGeometry(0.36, 0.18, 0.14, 2, 0.01));
    const sideWallCourseGeo = trackGeo(new RoundedBoxGeometry(0.14, 0.18, 0.34, 2, 0.01));
    for (let wr = 0; wr < 5; wr++) {
      for (let wc = 0; wc < 4; wc++) {
        // Leave clean window bay on front wall right-center
        if (wr >= 2 && wr <= 3 && wc >= 1 && wc <= 2) continue;
        const wallBlk = new THREE.Mesh(wallCourseGeo, (wr + wc) % 2 === 0 ? curedBlockMat : greenBlockMat);
        wallBlk.position.set(-0.56 + wc * 0.37, -0.92 + wr * 0.19, 0.62);
        wallBlk.castShadow = true;
        bldgGroup.add(wallBlk);
      }
      // Left side wall courses
      for (let wz = 0; wz < 3; wz++) {
        const sideBlk = new THREE.Mesh(
          sideWallCourseGeo,
          (wr + wz) % 2 === 0 ? greenBlockMat : curedBlockMat
        );
        sideBlk.position.set(-0.86, -0.92 + wr * 0.19, -0.36 + wz * 0.36);
        bldgGroup.add(sideBlk);
      }
    }

    // First-floor RCC slab + upper starter parapet courses
    const upperSlab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.98, 0.12, 1.5, 2, 0.02)), frameSteelMat);
    upperSlab.position.set(0, 0.08, 0);
    upperSlab.castShadow = true;
    bldgGroup.add(upperSlab);

    for (let uc = 0; uc < 3; uc++) {
      const topBlk = new THREE.Mesh(wallCourseGeo, curedBlockMat);
      topBlk.position.set(-0.5 + uc * 0.38, 0.24, 0.62);
      bldgGroup.add(topBlk);
    }

    // Neat on-site block stack BESIDE the building under construction (right yard)
    const sideStackPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.25, 0.06, 1.15, 2, 0.01)), frameSteelMat);
    sideStackPad.position.set(1.22, -1.13, 0.26);
    stage10Group.add(sideStackPad);
    addCubeBundle(stage10Group, 1.22, -1.1, 0.26, 2, 3, 3);

    // Neat on-site block stack BEHIND the building under construction (rear yard)
    const rearStackPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.65, 0.06, 0.72, 2, 0.01)), frameSteelMat);
    rearStackPad.position.set(-0.35, -1.13, -0.88);
    stage10Group.add(rearStackPad);
    addCubeBundle(stage10Group, -0.35, -1.1, -0.88, 3, 2, 2);

    // Brand rust highlight cap block on beside stack (resembling site stencil tag)
    const stencilCapBlock = new THREE.Mesh(bundleBlockA, accentRustMat);
    stencilCapBlock.position.set(1.22, -0.06, 0.56);
    stage10Group.add(stencilCapBlock);

    const stages = [
      stage1Group,
      stage2Group,
      stage3Group,
      stage4Group,
      stage5Group,
      stage6Group,
      stage7Group,
      stage8Group,
      stage9Group,
      stage10Group,
    ];
    // Clone materials per stage so fading inactive stages never mutates active stage opacity
    stages.forEach((grp) => isolateStageMaterials(grp, trackMat));

    let focusVal = liveRef.current.activeStage ?? 0;
    let curRootRotY = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetStage = liveRef.current.activeStage ?? 0;

      // Smooth dolly transition across all 7 stages
      focusVal = lerpVal(focusVal, targetStage, 0.1);

      stages.forEach((grp, idx) => {
        const dist = idx - focusVal;
        grp.position.x = dist * 5.4;
        const op = clamp01(1.12 - Math.abs(dist) * 1.25);
        setGroupOpacity(grp, op);
      });

      // Stage 01: Batching Plant — JCB scoops low, lifts above rim height, then advances cleanly to pour
      const jcbCycle = (Math.sin(t * 1.25) + 1) * 0.5;
      const advance = clamp01((jcbCycle - 0.58) / 0.34);
      jcbLoaderGroup.position.x = advance * 0.44;
      jcbBoomPivot.rotation.z = -0.36 + jcbCycle * 1.2;
      jcbBucketPivot.rotation.z = jcbCycle > 0.78 ? -0.68 : 0.25;

      // Stage 02: Conveyor granules climb the belt and discharge cleanly into mixer chute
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

      // Stage 03: Planetary Mixer blades spin briskly in wet mix
      mixerRotor.rotation.y = t * 1.65;

      // Stage 04: Brightly Lit High-Stroke Hydraulic Punching into precision steel molds
      const rawSin = Math.sin(t * 2.1);
      const punchCycle = Math.pow((rawSin + 1) * 0.5, 1.6);
      ramHeadGroup.position.y = -0.35 + punchCycle * 0.85;
      const isImpact = punchCycle < 0.16;
      vibPlate.position.x = isImpact ? Math.sin(t * 60) * 0.018 : 0;
      pressBlocks.forEach((b) => {
        b.scale.y = isImpact ? 0.92 : 1;
      });

      // Stage 05: Forklift lifts pallet of stacked blocks and transports smoothly toward curing zone
      const carryPhase = (Math.sin(t * 1.05) + 1) * 0.5;
      forkVehicleGroup.position.x = -0.22 + carryPhase * 0.62;
      forkCarriage.position.y = -0.78 + Math.sin(carryPhase * Math.PI) * 0.68;

      // Stage 06: Overhead water curing droplets over stacked blocks
      const wPos = waterGeo.getAttribute('position');
      for (let i = 0; i < waterCount; i++) {
        let wy = wPos.getY(i) - waterSpeeds[i];
        if (wy < -0.95) wy = 1.02;
        wPos.setY(i, wy);
      }
      wPos.needsUpdate = true;

      // Stage 07: Forklift moves cured blocks to the dispatch side and places onto tight cube stack
      const stackPhase = (Math.sin(t * 1.1) + 1) * 0.5;
      dispatchForkGroup.position.x = -0.24 + stackPhase * 0.46;
      dispatchCarriage.position.y = -0.74 + Math.sin(stackPhase * Math.PI) * 0.64;

      // Stage 08: Forklift lifts cube bundle and loads onto transport truck bed
      const loadPhase = (Math.sin(t * 1.05) + 1) * 0.5;
      loadForkGroup.position.x = -0.18 + loadPhase * 0.36;
      loadCarriage.position.y = -0.68 + Math.sin(loadPhase * Math.PI * 0.62) * 0.34;

      // Stage 09: Delivery truck arrives at site and unloads bundle onto ground skids
      const arrivePhase = (Math.sin(t * 0.95) + 1) * 0.5;
      siteTruck.position.x = -0.92 + Math.min(1, arrivePhase * 1.6) * 0.14;
      unloadStackGroup.position.set(
        -0.06 + arrivePhase * 0.96,
        -0.56 - Math.pow(arrivePhase, 1.3) * 0.52,
        0
      );

      // Stage 10: Gentle mason inspection rise on active stacked stencil cap
      stencilCapBlock.position.y = -0.06 + ((Math.sin(t * 1.5) + 1) * 0.5) * 0.08;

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
      cameraApiRef.current = null;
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
  }, [enableZoom]);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-white/50 p-6 text-center">
        Interactive 3D view requires WebGL support in your browser.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
        aria-label="Interactive 3D 10-Stage Block Manufacturing and Site Delivery Workflow Model"
      />
      <div className={`absolute ${zoomClassName} z-20 flex items-center gap-1.5 rounded-lg bg-black/75 border border-white/15 px-2 py-1.5 backdrop-blur-sm`}>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.zoom(0.84)}
          title="Zoom In"
          aria-label="Zoom In 3D View"
          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white/80 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.zoom(1.18)}
          title="Zoom Out"
          aria-label="Zoom Out 3D View"
          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white/80 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.reset()}
          title="Reset 360° Camera"
          aria-label="Reset 360° Camera"
          className="px-2 h-6 rounded flex items-center justify-center text-[9px] tracking-[0.14em] font-bold uppercase text-white/70 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          360° Reset
        </button>
      </div>
    </div>
  );
}
