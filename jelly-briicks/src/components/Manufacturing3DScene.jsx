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
      50
    );
    camera.position.set(3.2, 1.85, 4.95);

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

    // Industrial studio lighting
    const hemi = new THREE.HemisphereLight('#eef4fa', '#26211d', 1.0);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight('#ffffff', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff2e6', 2.25);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#e09377', 1.45);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#c4daee', 1.0);
    fillLight.position.set(-4, 3, 5);
    scene.add(fillLight);

    // Blueprint Floor Grid & Shadow Catcher
    const grid = new THREE.GridHelper(14, 28, '#c87a5d', '#222222');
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
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShadowMaterial({ opacity: 0.44 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -1.34;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Procedural Textures & Tracking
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

    const lineRoot = new THREE.Group();
    scene.add(lineRoot);

    // ── STAGE 01: RAW MATERIAL BATCHING & PLANETARY MIXER ─────────────────────────
    const stage0Group = new THREE.Group();
    lineRoot.add(stage0Group);

    const mixerDrumMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#464b53',
        roughness: 0.48,
        metalness: 0.7,
        side: THREE.DoubleSide,
      })
    );
    const wetMixMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: mixTex,
        color: '#777b80',
        roughness: 0.92,
      })
    );

    // Pedestal + Open-top planetary drum
    const mixerBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.6, 0.28, 2.2, 2, 0.03)), frameSteelMat);
    mixerBase.position.set(0, -1.18, 0);
    mixerBase.castShadow = true;
    mixerBase.receiveShadow = true;
    stage0Group.add(mixerBase);

    const mixerFloorDisk = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.12, 1.12, 0.12, 36)), mixerDrumMat);
    mixerFloorDisk.position.set(0, -0.82, 0);
    mixerFloorDisk.receiveShadow = true;
    stage0Group.add(mixerFloorDisk);

    const mixerWall = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.15, 1.15, 0.68, 36, 1, true)), mixerDrumMat);
    mixerWall.position.set(0, -0.46, 0);
    mixerWall.castShadow = true;
    stage0Group.add(mixerWall);

    const mixerCollar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.15, 0.045, 12, 48)), accentRustMat);
    mixerCollar.rotation.x = Math.PI / 2;
    mixerCollar.position.set(0, -0.12, 0);
    stage0Group.add(mixerCollar);

    const wetMixBed = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.09, 1.09, 0.34, 32)), wetMixMat);
    wetMixBed.position.set(0, -0.62, 0);
    wetMixBed.receiveShadow = true;
    stage0Group.add(wetMixBed);

    // Spinning Planetary Rotor Hub & Blades
    const mixerRotor = new THREE.Group();
    mixerRotor.position.set(0, -0.4, 0);
    stage0Group.add(mixerRotor);

    const centerHub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.56, 20)), chromeSteelMat);
    mixerRotor.add(centerHub);

    const bladeGeo = trackGeo(new RoundedBoxGeometry(0.75, 0.14, 0.08, 2, 0.01));
    [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((angle, i) => {
      const armPivot = new THREE.Group();
      armPivot.rotation.y = angle;
      const blade = new THREE.Mesh(bladeGeo, i % 2 === 0 ? accentRustMat : frameSteelMat);
      blade.position.set(0.56, -0.08, 0);
      blade.rotation.x = 0.35;
      blade.castShadow = true;
      armPivot.add(blade);
      mixerRotor.add(armPivot);
    });

    // 3 Overhead Dosing Hoppers (6mm Aggregates, Stone Dust/M-Sand, Cement)
    const hopperGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.14, 0.58, 16));
    [
      { x: -0.78, color: '#6b727a' },
      { x: 0.0, color: '#8f949a' },
      { x: 0.78, color: '#c87a5d' },
    ].forEach((h) => {
      const hopper = new THREE.Mesh(
        hopperGeo,
        h.color === '#c87a5d' ? accentRustMat : frameSteelMat
      );
      hopper.position.set(h.x, 0.92, -0.15);
      hopper.castShadow = true;
      stage0Group.add(hopper);
    });

    // Animated falling raw material charge particles into the mixer
    const batchCount = 96;
    const batchPos = new Float32Array(batchCount * 3);
    const batchSpeeds = [];
    for (let i = 0; i < batchCount; i++) {
      const hopperIdx = i % 3;
      const hx = (hopperIdx - 1) * 0.78;
      batchPos[i * 3] = hx + (Math.random() - 0.5) * 0.18;
      batchPos[i * 3 + 1] = -0.45 + Math.random() * 1.1;
      batchPos[i * 3 + 2] = -0.15 + (Math.random() - 0.5) * 0.18;
      batchSpeeds.push(0.018 + Math.random() * 0.014);
    }
    const batchGeo = trackGeo(new THREE.BufferGeometry());
    batchGeo.setAttribute('position', new THREE.BufferAttribute(batchPos, 3));
    const batchMat = trackMat(
      new THREE.PointsMaterial({
        color: '#d4d8dc',
        size: 0.052,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      })
    );
    batchMat.userData = { baseOpacity: 0.82 };
    const batchStream = new THREE.Points(batchGeo, batchMat);
    stage0Group.add(batchStream);

    // ── STAGE 02: HIGH-PRESSURE HYDRAULIC VIBRO-COMPACTION / MOLDING ──────────────
    const stage1Group = new THREE.Group();
    lineRoot.add(stage1Group);

    const pressBed = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.7, 0.28, 1.8, 2, 0.03)), frameSteelMat);
    pressBed.position.set(0, -1.18, 0);
    pressBed.castShadow = true;
    pressBed.receiveShadow = true;
    stage1Group.add(pressBed);

    const vibPlate = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.05, 0.16, 1.28, 2, 0.02)), chromeSteelMat);
    vibPlate.position.set(0, -0.94, 0);
    vibPlate.receiveShadow = true;
    stage1Group.add(vibPlate);

    // 4 Corner Steel Press Guide Columns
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
      stage1Group.add(col);
    });

    // Top Press Crown Head
    const pressCrown = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.68, 0.34, 1.72, 2, 0.03)), frameSteelMat);
    pressCrown.position.set(0, 1.25, 0);
    pressCrown.castShadow = true;
    stage1Group.add(pressCrown);

    // Twin Terracotta Hydraulic Cylinders above crown
    const hydBarrelGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.56, 20));
    [-0.52, 0.52].forEach((hx) => {
      const barrel = new THREE.Mesh(hydBarrelGeo, accentRustMat);
      barrel.position.set(hx, 1.62, 0);
      barrel.castShadow = true;
      stage1Group.add(barrel);
    });

    // Precision 4-Cavity Steel Mold Box on the bed
    const moldWallMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: '#6b727c',
        roughness: 0.45,
        metalness: 0.72,
      })
    );
    const moldWallFront = new THREE.Mesh(trackGeo(new BoxGeometryWithBevelShim(1.86, 0.42, 0.06)), moldWallMat);
    moldWallFront.position.set(0, -0.65, 0.48);
    const moldWallBack = new THREE.Mesh(trackGeo(new BoxGeometryWithBevelShim(1.86, 0.42, 0.06)), moldWallMat);
    moldWallBack.position.set(0, -0.65, -0.48);
    const moldWallLeft = new THREE.Mesh(trackGeo(new BoxGeometryWithBevelShim(0.06, 0.42, 1.0)), moldWallMat);
    moldWallLeft.position.set(-0.9, -0.65, 0);
    const moldWallRight = new THREE.Mesh(trackGeo(new BoxGeometryWithBevelShim(0.06, 0.42, 1.0)), moldWallMat);
    moldWallRight.position.set(0.9, -0.65, 0);
    stage1Group.add(moldWallFront, moldWallBack, moldWallLeft, moldWallRight);

    // 4 Uniform Freshly Compacted Blocks inside the Mold Cavities
    const moldBlockGeo = trackGeo(new RoundedBoxGeometry(0.38, 0.36, 0.78, 2, 0.018));
    [-0.63, -0.21, 0.21, 0.63].forEach((bx) => {
      const b = new THREE.Mesh(moldBlockGeo, greenBlockMat);
      b.position.set(bx, -0.66, 0);
      b.castShadow = true;
      b.receiveShadow = true;
      stage1Group.add(b);
    });

    // Animated Hydraulic Upper Ram Head + Pistons
    const ramHeadGroup = new THREE.Group();
    stage1Group.add(ramHeadGroup);

    const ramPlaten = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.78, 0.14, 0.9, 2, 0.02)), accentRustMat);
    ramPlaten.castShadow = true;
    ramHeadGroup.add(ramPlaten);

    const pistonRodGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.09, 1.15, 16));
    [-0.52, 0.52].forEach((px) => {
      const rod = new THREE.Mesh(pistonRodGeo, chromeSteelMat);
      rod.position.set(px, 0.62, 0);
      ramHeadGroup.add(rod);
    });

    // ── STAGE 03: DEMOLDING & MECHANICAL PALLET STACKING ──────────────────────────
    const stage2Group = new THREE.Group();
    lineRoot.add(stage2Group);

    const conveyorBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.2, 0.22, 1.7, 2, 0.03)), frameSteelMat);
    conveyorBase.position.set(0, -1.22, 0);
    conveyorBase.receiveShadow = true;
    stage2Group.add(conveyorBase);

    // Lower Steel Curing Pallet & Formed Green Block Layer
    const palletMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#524942',
        roughness: 0.85,
        metalness: 0.15,
      })
    );
    const pallet1 = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.55, 0.1, 1.2, 2, 0.015)), palletMat);
    pallet1.position.set(0, -1.04, 0);
    pallet1.castShadow = true;
    pallet1.receiveShadow = true;
    stage2Group.add(pallet1);

    const stackBlockGeo = trackGeo(new RoundedBoxGeometry(0.56, 0.34, 0.44, 2, 0.02));
    for (let c = 0; c < 4; c++) {
      for (let d = 0; d < 2; d++) {
        const bx = -0.88 + c * 0.585;
        const bz = -0.24 + d * 0.48;
        const baseBlock = new THREE.Mesh(stackBlockGeo, greenBlockMat);
        baseBlock.position.set(bx, -0.8, bz);
        baseBlock.castShadow = true;
        baseBlock.receiveShadow = true;
        stage2Group.add(baseBlock);
      }
    }

    // Animated Mechanical Block Grabber & Second Pallet Course lowering onto stack
    const grabberAssembly = new THREE.Group();
    stage2Group.add(grabberAssembly);

    const grabberBeam = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.65, 0.14, 0.26, 2, 0.02)), accentRustMat);
    grabberBeam.position.set(0, 0.45, 0);
    grabberBeam.castShadow = true;
    grabberAssembly.add(grabberBeam);

    const sideClampGeo = trackGeo(new RoundedBoxGeometry(0.08, 0.46, 0.96, 2, 0.015));
    const clampLeft = new THREE.Mesh(sideClampGeo, chromeSteelMat);
    clampLeft.position.set(-1.26, 0.16, 0);
    const clampRight = new THREE.Mesh(sideClampGeo, chromeSteelMat);
    clampRight.position.set(1.26, 0.16, 0);
    grabberAssembly.add(clampLeft, clampRight);

    for (let c = 0; c < 4; c++) {
      for (let d = 0; d < 2; d++) {
        const bx = -0.88 + c * 0.585;
        const bz = -0.24 + d * 0.48;
        const liftedBlock = new THREE.Mesh(stackBlockGeo, greenBlockMat);
        liftedBlock.position.set(bx, 0.08, bz);
        liftedBlock.castShadow = true;
        grabberAssembly.add(liftedBlock);
      }
    }

    // ── STAGE 04: WATER CURING YARD & DISPATCH-READY STRENGTH GAIN ────────────────
    const stage3Group = new THREE.Group();
    lineRoot.add(stage3Group);

    const yardPad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.4, 0.24, 1.8, 2, 0.03)), frameSteelMat);
    yardPad.position.set(0, -1.21, 0);
    yardPad.receiveShadow = true;
    stage3Group.add(yardPad);

    // 3x4 Cured Concrete Block Stacks
    const curedUnitGeo = trackGeo(new RoundedBoxGeometry(0.68, 0.34, 0.44, 2, 0.02));
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        for (let z = 0; z < 2; z++) {
          const offsetX = row % 2 === 1 ? 0.18 : 0;
          const bx = -0.82 + col * 0.74 + offsetX;
          const by = -0.9 + row * 0.365;
          const bz = -0.25 + z * 0.5;
          const block = new THREE.Mesh(curedUnitGeo, curedBlockMat);
          block.position.set(bx, by, bz);
          block.castShadow = true;
          block.receiveShadow = true;
          stage3Group.add(block);
        }
      }
    }

    // Overhead Water Curing Sprinkler Manifold
    const postGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 2.45, 12));
    [-1.45, 1.45].forEach((px) => {
      const post = new THREE.Mesh(postGeo, frameSteelMat);
      post.position.set(px, 0.02, -0.58);
      stage3Group.add(post);
    });

    const pipeBar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 3.05, 16)), chromeSteelMat);
    pipeBar.rotation.z = Math.PI / 2;
    pipeBar.position.set(0, 1.2, 0);
    pipeBar.castShadow = true;
    stage3Group.add(pipeBar);

    const nozzleGeo = trackGeo(new THREE.ConeGeometry(0.075, 0.14, 12));
    [-0.9, -0.3, 0.3, 0.9].forEach((nx) => {
      const nozzle = new THREE.Mesh(nozzleGeo, accentRustMat);
      nozzle.rotation.x = Math.PI;
      nozzle.position.set(nx, 1.1, 0);
      stage3Group.add(nozzle);
    });

    // Animated Water Curing Spray Droplets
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
    stage3Group.add(waterSpray);

    const stages = [stage0Group, stage1Group, stage2Group, stage3Group];
    let focusVal = 0;
    let curRootRotY = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const targetStage = liveRef.current.activeStage ?? 0;

      // Smoothly glide the production line horizontally across stages
      focusVal = lerpVal(focusVal, targetStage, 0.085);

      stages.forEach((grp, idx) => {
        const dist = idx - focusVal;
        grp.position.x = dist * 5.2;
        const op = clamp01(1 - Math.abs(dist) * 1.15);
        setGroupOpacity(grp, op);
      });

      // Stage 01 Animations: Planetary blades + falling aggregate stream
      mixerRotor.rotation.y = t * 1.45;
      const bPos = batchGeo.getAttribute('position');
      for (let i = 0; i < batchCount; i++) {
        let py = bPos.getY(i) - batchSpeeds[i];
        if (py < -0.52) py = 0.65;
        bPos.setY(i, py);
      }
      bPos.needsUpdate = true;

      // Stage 02 Animations: Hydraulic press compression cycle + micro vibration
      const pressCycle = (Math.sin(t * 1.8) + 1) * 0.5; // 0 (down pressed) .. 1 (up)
      ramHeadGroup.position.y = -0.38 + pressCycle * 0.65;
      const isPressing = pressCycle < 0.25;
      vibPlate.position.x = isPressing ? Math.sin(t * 55) * 0.015 : 0;

      // Stage 03 Animations: Grabber lowers fresh block stack onto pallet
      const stackLift = (Math.sin(t * 1.4) + 1) * 0.5;
      grabberAssembly.position.y = -0.5 + stackLift * 0.55;
      clampLeft.position.x = -1.26 - stackLift * 0.06;
      clampRight.position.x = 1.26 + stackLift * 0.06;

      // Stage 04 Animations: Continuous overhead water curing droplets
      const wPos = waterGeo.getAttribute('position');
      for (let i = 0; i < waterCount; i++) {
        let wy = wPos.getY(i) - waterSpeeds[i];
        if (wy < -0.95) wy = 1.02;
        wPos.setY(i, wy);
      }
      wPos.needsUpdate = true;

      // Ambient idle turntable showcase sway
      const idleActive = !isDragging && t - lastInteractionTime > 1.8;
      const tgtRootRotY = idleActive ? Math.sin(t * 0.38) * 0.14 : 0;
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
      aria-label="Interactive 3D Block Manufacturing Workflow Model"
    />
  );
}

function BoxGeometryWithBevelShim(w, h, d) {
  return new THREE.BoxGeometry(w, h, d);
}
