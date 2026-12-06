import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function createGranularTexture(baseHex, speckLight, speckDark, count = 1800) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < count; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const size = Math.random() * 2.2 + 0.6;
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
    }
  });
  group.visible = opacity > 0.02;
}

function lerpVal(current, target, alpha) {
  return current + (target - current) * alpha;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(v) {
  const x = clamp01(v);
  return 1 - Math.pow(1 - x, 3);
}

export default function Wall3DScene({ scrollProgress = 0, activeLayer = 3, blockType = 'scb' }) {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Sync React props to animation loop safely via effect
  const liveRef = useRef({ scrollProgress, activeLayer, blockType });
  const pulseTimerRef = useRef({ layer: activeLayer, pulse: 0 });

  useEffect(() => {
    const prevLayer = liveRef.current.activeLayer;
    liveRef.current = { scrollProgress, activeLayer, blockType };
    if (prevLayer !== activeLayer) {
      pulseTimerRef.current = { layer: activeLayer, pulse: 1 };
    }
  }, [scrollProgress, activeLayer, blockType]);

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
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 600) / (container.clientHeight || 480),
      0.1,
      50
    );
    camera.position.set(3.15, 1.18, 4.75);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, -0.08, 0.1);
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

    // 360-degree architectural studio lighting
    const hemi = new THREE.HemisphereLight('#eef4fa', '#2d2621', 0.95);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight('#ffffff', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff2e6', 2.2);
    keyLight.position.set(5, 7, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#e09377', 1.35);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const rearFillLight = new THREE.DirectionalLight('#b9cfe3', 1.0);
    rearFillLight.position.set(3, 2, -6);
    scene.add(rearFillLight);

    const fillLight = new THREE.DirectionalLight('#dbe4ee', 0.95);
    fillLight.position.set(-4, 2, 5);
    scene.add(fillLight);

    // Subtle Blueprint Floor Grid
    const grid = new THREE.GridHelper(12, 24, '#c87a5d', '#222222');
    grid.position.y = -1.52;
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
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.42 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -1.51;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Procedural Material Textures
    const concreteTex = createGranularTexture('#3a3b3d', '#6e7175', '#1d1e20', 2200);
    const brickTex = createGranularTexture('#6e7378', '#8d9399', '#4a4e52', 1800);
    const aacTex = createGranularTexture('#d8dcd8', '#ecefeb', '#bcc1bd', 1500);
    const plasterTex = createGranularTexture('#52565b', '#6c7076', '#383b3f', 1600);
    const finishTex = createGranularTexture('#c87a5d', '#df967b', '#9c563d', 1100);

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

    const wallRoot = new THREE.Group();
    scene.add(wallRoot);

    // ── Floating Architectural Dust / Aggregate Motes ──
    const particleCount = 65;
    const pPositions = new Float32Array(particleCount * 3);
    const pSpeeds = [];
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 1] = -1.4 + Math.random() * 3.2;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.8;
      pSpeeds.push(0.12 + Math.random() * 0.22);
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        color: '#e59a7d',
        size: 0.032,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Animated Laser Scan Frame around Cutaway ──
    const scanEdgesGeo = trackGeo(new THREE.EdgesGeometry(trackGeo(new THREE.BoxGeometry(4.25, 0.018, 1.45))));
    const scanEdgesMat = trackMat(
      new THREE.LineBasicMaterial({
        color: '#e09377',
        transparent: true,
        opacity: 0.45,
      })
    );
    const scanWire = new THREE.LineSegments(scanEdgesGeo, scanEdgesMat);
    wallRoot.add(scanWire);

    // ── LAYER 1: STRUCTURE (RCC Plinth, Column, Lintel Beam, Core & Rebar) ──
    const structureGroup = new THREE.Group();
    wallRoot.add(structureGroup);

    const concreteMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: '#73777e',
        roughness: 0.85,
        metalness: 0.08,
        emissive: new THREE.Color('#c87a5d'),
        emissiveIntensity: 0,
      })
    );

    const rebarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#96a0ac',
        roughness: 0.32,
        metalness: 0.84,
      })
    );

    const plinth = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(4.1, 0.34, 1.45, 3, 0.03)),
      concreteMat
    );
    plinth.position.set(0, -1.34, -0.05);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    structureGroup.add(plinth);

    const column = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.46, 2.45, 0.68, 3, 0.03)),
      concreteMat
    );
    column.position.set(-1.62, -0.02, -0.18);
    column.castShadow = true;
    column.receiveShadow = true;
    structureGroup.add(column);

    const lintel = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(3.7, 0.34, 0.62, 3, 0.03)),
      concreteMat
    );
    lintel.position.set(0.0, 1.06, -0.18);
    lintel.castShadow = true;
    lintel.receiveShadow = true;
    structureGroup.add(lintel);

    const backCore = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(3.18, 2.04, 0.14, 2, 0.02)),
      concreteMat
    );
    backCore.position.set(0.18, -0.14, -0.44);
    backCore.castShadow = true;
    backCore.receiveShadow = true;
    structureGroup.add(backCore);

    const vertRebarGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.52, 12));
    [
      [-1.74, -0.3],
      [-1.5, -0.3],
      [-1.74, -0.06],
      [-1.5, -0.06],
    ].forEach(([rx, rz]) => {
      const rod = new THREE.Mesh(vertRebarGeo, rebarMat);
      rod.position.set(rx, 1.44, rz);
      rod.castShadow = true;
      structureGroup.add(rod);
    });

    const horizRebarGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.48, 12));
    [
      [1.14, -0.28],
      [0.98, -0.28],
      [1.14, -0.08],
      [0.98, -0.08],
    ].forEach(([ry, rz]) => {
      const rod = new THREE.Mesh(horizRebarGeo, rebarMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(2.04, ry, rz);
      rod.castShadow = true;
      structureGroup.add(rod);
    });

    // ── LAYER 2: BLOCKWORK (SCB Hydro-Pressed Concrete Blocks & AAC Wire-Cut Modular Blocks) ──
    const masonryGroup = new THREE.Group();
    wallRoot.add(masonryGroup);

    const scbSubGroup = new THREE.Group();
    const aacSubGroup = new THREE.Group();
    masonryGroup.add(scbSubGroup);
    masonryGroup.add(aacSubGroup);

    const masonryMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: brickTex,
        color: '#9aa0a6',
        roughness: 0.84,
        metalness: 0.03,
        emissive: new THREE.Color('#8c939c'),
        emissiveIntensity: 0,
      })
    );

    const mortarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#34373b',
        roughness: 0.95,
      })
    );

    const mortarBed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.06, 1.98, 0.24)),
      mortarMat
    );
    mortarBed.position.set(0.18, -0.15, -0.06);
    scbSubGroup.add(mortarBed);

    const fullBrickGeo = trackGeo(new RoundedBoxGeometry(0.73, 0.37, 0.34, 2, 0.022));
    const halfBrickGeo = trackGeo(new RoundedBoxGeometry(0.35, 0.37, 0.34, 2, 0.022));

    const brickMeshes = [];
    const rows = 5;
    const startY = -0.96;
    const rowStepY = 0.405;

    for (let r = 0; r < rows; r++) {
      const y = startY + r * rowStepY;
      const isStaggered = r % 2 === 1;
      const rowSpecs = isStaggered
        ? [
            { x: -1.17, geo: halfBrickGeo },
            { x: -0.59, geo: fullBrickGeo },
            { x: 0.18, geo: fullBrickGeo },
            { x: 0.95, geo: fullBrickGeo },
            { x: 1.53, geo: halfBrickGeo },
          ]
        : [
            { x: -0.98, geo: fullBrickGeo },
            { x: -0.21, geo: fullBrickGeo },
            { x: 0.56, geo: fullBrickGeo },
            { x: 1.33, geo: fullBrickGeo },
          ];

      rowSpecs.forEach((spec, cIdx) => {
        const brick = new THREE.Mesh(spec.geo, masonryMat);
        brick.position.set(spec.x, y, -0.06);
        brick.userData = {
          baseX: spec.x,
          baseY: y,
          baseZ: -0.06,
          rowIdx: r,
          colIdx: cIdx,
          waveDelay: r * 0.1 + cIdx * 0.07,
        };
        brick.castShadow = true;
        brick.receiveShadow = true;
        scbSubGroup.add(brick);
        brickMeshes.push(brick);
      });
    }

    // AAC Modular Wire-Cut Light-Grey/White Blocks (600x200mm scale + 3mm thin-bed adhesive)
    const aacMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: aacTex,
        color: '#e5e9e6',
        roughness: 0.9,
        metalness: 0.01,
        emissive: new THREE.Color('#c8d0ca'),
        emissiveIntensity: 0,
      })
    );

    const aacAdhesiveMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#a3a8a4',
        roughness: 0.94,
      })
    );

    const aacAdhesiveBed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.04, 1.98, 0.25)),
      aacAdhesiveMat
    );
    aacAdhesiveBed.position.set(0.18, -0.15, -0.06);
    aacSubGroup.add(aacAdhesiveBed);

    const fullAacGeo = trackGeo(new RoundedBoxGeometry(1.0, 0.385, 0.34, 2, 0.008));
    const halfAacGeo = trackGeo(new RoundedBoxGeometry(0.495, 0.385, 0.34, 2, 0.008));

    const aacMeshes = [];
    for (let r = 0; r < rows; r++) {
      const y = startY + r * rowStepY;
      const isStaggered = r % 2 === 1;
      const rowSpecs = isStaggered
        ? [
            { x: -1.0875, geo: halfAacGeo },
            { x: -0.3275, geo: fullAacGeo },
            { x: 0.6875, geo: fullAacGeo },
            { x: 1.4475, geo: halfAacGeo },
          ]
        : [
            { x: -0.835, geo: fullAacGeo },
            { x: 0.18, geo: fullAacGeo },
            { x: 1.195, geo: fullAacGeo },
          ];

      rowSpecs.forEach((spec, cIdx) => {
        const block = new THREE.Mesh(spec.geo, aacMat);
        block.position.set(spec.x, y, -0.06);
        block.userData = {
          baseX: spec.x,
          baseY: y,
          baseZ: -0.06,
          rowIdx: r,
          colIdx: cIdx,
          waveDelay: r * 0.1 + cIdx * 0.08,
        };
        block.castShadow = true;
        block.receiveShadow = true;
        aacSubGroup.add(block);
        aacMeshes.push(block);
      });
    }
    aacSubGroup.visible = false;

    // ── LAYER 3: PLASTER (3D Stepped Cutaway Render Coat) ──
    const plasterGroup = new THREE.Group();
    wallRoot.add(plasterGroup);

    const plasterMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: plasterTex,
        color: '#767b82',
        roughness: 0.92,
        metalness: 0.03,
        emissive: new THREE.Color('#707780'),
        emissiveIntensity: 0,
      })
    );

    const plasterLower = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(2.72, 1.05, 0.11, 2, 0.015)),
      plasterMat
    );
    plasterLower.position.set(0.0, -0.62, 0.2);
    plasterLower.castShadow = true;
    plasterLower.receiveShadow = true;
    plasterGroup.add(plasterLower);

    const plasterUpper = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.98, 0.98, 0.11, 2, 0.015)),
      plasterMat
    );
    plasterUpper.position.set(-0.37, 0.36, 0.2);
    plasterUpper.castShadow = true;
    plasterUpper.receiveShadow = true;
    plasterGroup.add(plasterUpper);

    // ── LAYER 4: FINISH (3D Architectural Facade Coat with Reveal Grooves) ──
    const finishGroup = new THREE.Group();
    wallRoot.add(finishGroup);

    const finishMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: finishTex,
        color: '#d28062',
        roughness: 0.62,
        metalness: 0.06,
        emissive: new THREE.Color('#ffd3bf'),
        emissiveIntensity: 0,
      })
    );

    const revealMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#783d29',
        roughness: 0.85,
      })
    );

    const finishLower = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(2.12, 0.88, 0.075, 2, 0.014)),
      finishMat
    );
    finishLower.position.set(-0.3, -0.71, 0.35);
    finishLower.castShadow = true;
    finishLower.receiveShadow = true;
    finishGroup.add(finishLower);

    const finishUpper = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(1.42, 1.08, 0.075, 2, 0.014)),
      finishMat
    );
    finishUpper.position.set(-0.65, 0.25, 0.35);
    finishUpper.castShadow = true;
    finishUpper.receiveShadow = true;
    finishGroup.add(finishUpper);

    [-0.78, -0.28, 0.25].forEach((gy, i) => {
      const stripW = i === 2 ? 1.38 : 2.08;
      const stripX = i === 2 ? -0.65 : -0.3;
      const groove = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(stripW, 0.025, 0.085)),
        revealMat
      );
      groove.position.set(stripX, gy, 0.35);
      finishGroup.add(groove);
    });

    // Animated state
    const cur = {
      structZ: -0.6,
      masonryZ: 0.35,
      masonryOp: 1,
      plasterZ: 0.9,
      plasterX: 0.25,
      plasterRotY: 0,
      plasterOp: 1,
      finishZ: 1.4,
      finishX: 0.45,
      finishY: 0.2,
      finishRotY: 0,
      finishOp: 1,
      rootRotY: 0,
    };

    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { scrollProgress: sp, activeLayer: curLayer, blockType: curBlockType } = liveRef.current;
      const isAacMode = curBlockType === 'aac';

      // Decay active layer highlight pulse
      if (pulseTimerRef.current.pulse > 0.001) {
        pulseTimerRef.current.pulse = lerpVal(pulseTimerRef.current.pulse, 0, 0.05);
      } else {
        pulseTimerRef.current.pulse = 0;
      }
      const activePulse = pulseTimerRef.current.pulse;

      // Intro architectural assembly drop-in over first ~1.5s
      const introStruct = easeOutCubic(t / 0.75);
      const introPlaster = easeOutCubic((t - 0.35) / 0.75);
      const introFinish = easeOutCubic((t - 0.55) / 0.75);

      // Scroll-driven Cutaway Peel with subtle 3D rotation & breathing separation
      const finishPeel = clamp01((sp - 0.14) / 0.16);
      const plasterPeel = clamp01((sp - 0.39) / 0.16);
      const masonryPeel = clamp01((sp - 0.64) / 0.16);

      // Subtle perpetual architectural accordion breathe
      const breathe = Math.sin(t * 1.15) * 0.035;

      const tgtStructZ = (1 - introStruct) * -0.9 + (curLayer === 0 ? activePulse * 0.12 : 0);
      const tgtMasonryZ = masonryPeel * 1.35 + breathe * 0.3 + (curLayer === 1 ? activePulse * 0.16 : 0);
      const tgtMasonryOp = 1 - masonryPeel;

      const tgtPlasterZ = (1 - introPlaster) * 0.9 + plasterPeel * 1.6 + breathe * 0.7 + (curLayer === 2 ? activePulse * 0.16 : 0);
      const tgtPlasterX = plasterPeel * 1.45;
      const tgtPlasterRotY = plasterPeel * 0.24;
      const tgtPlasterOp = introPlaster * (1 - plasterPeel);

      const tgtFinishZ = (1 - introFinish) * 1.35 + finishPeel * 1.7 + breathe * 1.15 + (curLayer === 3 ? activePulse * 0.18 : 0);
      const tgtFinishX = finishPeel * 1.5;
      const tgtFinishY = finishPeel * 0.16 + (1 - introFinish) * 0.4;
      const tgtFinishRotY = finishPeel * 0.3;
      const tgtFinishOp = introFinish * (1 - finishPeel);

      const k = 0.1;
      cur.structZ = lerpVal(cur.structZ, tgtStructZ, k);
      cur.masonryZ = lerpVal(cur.masonryZ, tgtMasonryZ, k);
      cur.masonryOp = lerpVal(cur.masonryOp, tgtMasonryOp, k);

      cur.plasterZ = lerpVal(cur.plasterZ, tgtPlasterZ, k);
      cur.plasterX = lerpVal(cur.plasterX, tgtPlasterX, k);
      cur.plasterRotY = lerpVal(cur.plasterRotY, tgtPlasterRotY, k);
      cur.plasterOp = lerpVal(cur.plasterOp, tgtPlasterOp, k);

      cur.finishZ = lerpVal(cur.finishZ, tgtFinishZ, k);
      cur.finishX = lerpVal(cur.finishX, tgtFinishX, k);
      cur.finishY = lerpVal(cur.finishY, tgtFinishY, k);
      cur.finishRotY = lerpVal(cur.finishRotY, tgtFinishRotY, k);
      cur.finishOp = lerpVal(cur.finishOp, tgtFinishOp, k);

      structureGroup.position.z = cur.structZ;
      masonryGroup.position.z = cur.masonryZ;
      plasterGroup.position.set(cur.plasterX, 0, cur.plasterZ);
      plasterGroup.rotation.y = cur.plasterRotY;
      finishGroup.position.set(cur.finishX, cur.finishY, cur.finishZ);
      finishGroup.rotation.y = cur.finishRotY;

      masonryGroup.visible = cur.masonryOp > 0.02;
      if (isAacMode) {
        scbSubGroup.visible = false;
        setGroupOpacity(aacSubGroup, cur.masonryOp);
      } else {
        aacSubGroup.visible = false;
        setGroupOpacity(scbSubGroup, cur.masonryOp);
      }
      setGroupOpacity(plasterGroup, cur.plasterOp);
      setGroupOpacity(finishGroup, cur.finishOp);

      // Subtle emissive highlight pulse on newly focused layer
      concreteMat.emissiveIntensity = curLayer === 0 ? activePulse * 0.35 + 0.03 : 0;
      masonryMat.emissiveIntensity = curLayer === 1 && !isAacMode ? activePulse * 0.24 + 0.04 : 0;
      aacMat.emissiveIntensity = curLayer === 1 && isAacMode ? activePulse * 0.22 + 0.04 : 0;
      plasterMat.emissiveIntensity = curLayer === 2 ? activePulse * 0.3 + 0.02 : 0;
      finishMat.emissiveIntensity = curLayer === 3 ? activePulse * 0.25 + 0.02 : 0;

      // Animated individual 3D block entrance cascade + peel ripple
      const staggerAmount = Math.max(0, 1 - cur.masonryOp) * 0.6;
      const idleBrickPulse = curLayer === 1 ? Math.sin(t * 2.1) * 0.016 : 0;
      const activeMeshes = isAacMode ? aacMeshes : brickMeshes;
      activeMeshes.forEach((b) => {
        const { baseX, baseY, baseZ, rowIdx, colIdx, waveDelay } = b.userData;
        const brickIntro = easeOutCubic((t - (rowIdx * 0.09 + colIdx * 0.04)) / 0.55);
        const dropY = (1 - brickIntro) * 0.85;
        const waveZ = idleBrickPulse * Math.sin(t * 2.2 - waveDelay * 4);
        b.position.x = baseX + staggerAmount * Math.sin(waveDelay * 5) * 0.2;
        b.position.y = baseY + dropY + staggerAmount * 0.28 * waveDelay;
        b.position.z = baseZ + staggerAmount * waveDelay * 0.72 + waveZ;
        b.rotation.x = staggerAmount * Math.sin(waveDelay * 4) * 0.14;
        b.rotation.y = staggerAmount * Math.cos(waveDelay * 3) * 0.12;
      });

      // Architectural wireframe laser scan sweeping smoothly across the wall height
      scanWire.position.y = Math.sin(t * 0.85) * 1.25;
      scanEdgesMat.opacity = 0.22 + (Math.sin(t * 2.2) * 0.5 + 0.5) * 0.22;

      // Floating warm dust/aggregate motes drifting gently around the assembly
      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + pSpeeds[i] * 0.008;
        if (py > 1.85) py = -1.45;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      // Gentle ambient idle showcase turntable sway (pauses while dragging or right after drag)
      const idleActive = !isDragging && t - lastInteractionTime > 1.8;
      const tgtRootRotY = idleActive ? Math.sin(t * 0.42) * 0.15 : 0;
      cur.rootRotY = lerpVal(cur.rootRotY, tgtRootRotY, 0.04);
      wallRoot.rotation.y = cur.rootRotY;
      wallRoot.position.y = Math.sin(t * 1.15) * 0.028;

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
      [concreteTex, brickTex, aacTex, plasterTex, finishTex].forEach((tex) => tex.dispose());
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
      aria-label="Interactive 3D Wall Assembly Model"
    />
  );
}
