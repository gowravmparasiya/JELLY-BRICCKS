import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function createSurfaceTexture(baseHex, speckLight, speckDark, count = 1400) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = i % 2 === 0 ? speckLight : speckDark;
    ctx.globalAlpha = Math.random() * 0.3 + 0.08;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, Math.random() * 2 + 0.6, Math.random() * 2 + 0.6);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const STATION_X = [-11.4, -7.6, -3.8, 0.0, 3.8, 7.6, 11.4];

export default function Crusher3DScene({ progressRef, activeStage = 0, enableZoom = false, zoomClassName = 'bottom-3 right-3' }) {
  const mountRef = useRef(null);
  const cameraApiRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const stageRef = useRef(activeStage);

  useEffect(() => {
    stageRef.current = activeStage;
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
    renderer.toneMappingExposure = 1.7;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 600) / (container.clientHeight || 480),
      0.1,
      80
    );
    camera.position.set(1.2, 2.35, 6.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = Boolean(enableZoom);
    controls.minDistance = 3.2;
    controls.maxDistance = 12.0;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(0, -0.05, 0);
    controls.update();

    cameraApiRef.current = {
      zoom: (factor) => {
        const offset = camera.position.clone().sub(controls.target);
        const nextDist = Math.max(3.2, Math.min(12.0, offset.length() * factor));
        offset.setLength(nextDist);
        camera.position.copy(controls.target).add(offset);
        controls.update();
      },
      reset: () => {
        camera.position.set(1.2, 2.35, 6.4);
        controls.target.set(0, -0.05, 0);
        controls.update();
      },
    };

    let isDragging = false;
    let lastInteract = -10;
    const clock = new THREE.Clock();
    const onStart = () => {
      isDragging = true;
    };
    const onEnd = () => {
      isDragging = false;
      lastInteract = clock.getElapsedTime();
    };
    controls.addEventListener('start', onStart);
    controls.addEventListener('end', onEnd);

    // Bright Industrial Quarry Studio Lighting
    const hemi = new THREE.HemisphereLight('#ffffff', '#6b7280', 2.05);
    scene.add(hemi);
    scene.add(new THREE.AmbientLight('#ffffff', 1.1));

    const keyLight = new THREE.DirectionalLight('#fff8ee', 3.2);
    keyLight.position.set(4, 10, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const frontFill = new THREE.DirectionalLight('#e8f2ff', 2.4);
    frontFill.position.set(-4, 4, 8);
    scene.add(frontFill);

    const rimLight = new THREE.DirectionalLight('#ffb699', 1.9);
    rimLight.position.set(-5, 5, -6);
    scene.add(rimLight);

    const stageSpot = new THREE.PointLight('#fff4e6', 5.0, 14, 1.3);
    stageSpot.position.set(0, 3.0, 2.5);
    scene.add(stageSpot);

    // Ground Grid
    const grid = new THREE.GridHelper(34, 48, '#d88868', '#2c3036');
    grid.position.y = -1.36;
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

    const trackedGeos = [];
    const trackedMats = [];
    const trackGeo = (g) => {
      trackedGeos.push(g);
      return g;
    };
    const trackMat = (m) => {
      trackedMats.push(m);
      return m;
    };

    const rockTex = createSurfaceTexture('#7b828c', '#a2aab6', '#565b63', 1900);
    const steelTex = createSurfaceTexture('#6c7480', '#96a0ae', '#4e545e', 1200);
    const sandTex = createSurfaceTexture('#9a9ea4', '#c5c9cf', '#6e7278', 2200);

    const earthMat = trackMat(new THREE.MeshStandardMaterial({ color: '#8a6b54', roughness: 0.9, metalness: 0.05 }));
    const quarryRockMat = trackMat(new THREE.MeshStandardMaterial({ map: rockTex, color: '#8c949e', roughness: 0.86 }));
    const steelFrameMat = trackMat(new THREE.MeshStandardMaterial({ map: steelTex, color: '#9ba4b2', roughness: 0.44, metalness: 0.48 }));
    const blueCladMat = trackMat(new THREE.MeshStandardMaterial({ color: '#3b6496', roughness: 0.42, metalness: 0.35 }));
    const accentRustMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#df8666',
        roughness: 0.38,
        metalness: 0.22,
        emissive: new THREE.Color('#c87a5d'),
        emissiveIntensity: 0.22,
      })
    );
    const amberMat = trackMat(new THREE.MeshStandardMaterial({ color: '#edb034', roughness: 0.35, metalness: 0.18 }));
    const cabMat = trackMat(new THREE.MeshStandardMaterial({ color: '#454c56', roughness: 0.44, metalness: 0.35 }));
    const glassMat = trackMat(new THREE.MeshStandardMaterial({ color: '#96bed8', roughness: 0.2, metalness: 0.3 }));
    const beltMat = trackMat(new THREE.MeshStandardMaterial({ color: '#272a2f', roughness: 0.85 }));
    const chromeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#dce4ee', roughness: 0.24, metalness: 0.72 }));
    const wheelMat = trackMat(new THREE.MeshStandardMaterial({ color: '#2b2e33', roughness: 0.85 }));
    const mSandMat = trackMat(new THREE.MeshStandardMaterial({ map: sandTex, color: '#aeb4bc', roughness: 0.88 }));

    const wheelGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 18));
    const hubGeo = trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.18, 12));
    const addWheel = (parent, wx, wy, wz) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, wy, wz);
      w.castShadow = true;
      parent.add(w);
      const h = new THREE.Mesh(hubGeo, chromeMat);
      h.rotation.x = Math.PI / 2;
      h.position.set(wx, wy, wz);
      parent.add(h);
    };

    // Continuous World Root (moves cleanly along -targetX on scroll)
    const plantRoot = new THREE.Group();
    scene.add(plantRoot);

    // Continuous Connected Foundation Apron spanning full plant (x = -13.6 to +13.6)
    const baseApron = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(27.6, 0.18, 3.0, 2, 0.02)),
      steelFrameMat
    );
    baseApron.position.set(0, -1.25, 0);
    baseApron.receiveShadow = true;
    plantRoot.add(baseApron);

    // Shared belt rock flow chunks array
    const beltFlows = [];
    const pebbleGeo = trackGeo(new THREE.DodecahedronGeometry(0.085, 0));

    const addConveyorLink = (x1, y1, x2, y2, z = 0, isReturn = false, stoneCount = 7) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const midX = (x1 + x2) * 0.5;
      const midY = (y1 + y2) * 0.5;

      const conv = new THREE.Group();
      conv.position.set(midX, midY, z);
      conv.rotation.z = angle;

      const frame = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(len, 0.1, isReturn ? 0.34 : 0.48, 2, 0.01)),
        isReturn ? accentRustMat : chromeMat
      );
      conv.add(frame);

      const belt = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(len - 0.04, 0.04, isReturn ? 0.26 : 0.38)),
        beltMat
      );
      belt.position.y = 0.06;
      conv.add(belt);
      plantRoot.add(conv);

      // Vertical support stanchions at midpoint if elevated
      if (midY > -0.75) {
        const postH = midY - (-1.16);
        const post = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, postH, 0.08)), steelFrameMat);
        post.position.set(midX, -1.16 + postH * 0.5, z + (isReturn ? -0.14 : 0.18));
        plantRoot.add(post);
      }

      for (let i = 0; i < stoneCount; i++) {
        const pebble = new THREE.Mesh(pebbleGeo, isReturn ? quarryRockMat : mSandMat);
        pebble.rotation.set(i, i * 0.7, 0);
        plantRoot.add(pebble);
        beltFlows.push({
          mesh: pebble,
          x1,
          y1: y1 + 0.12,
          x2,
          y2: y2 + 0.12,
          z,
          phase: i / stoneCount,
          speed: isReturn ? 0.28 : 0.34,
        });
      }
    };

    // ── 01. QUARRY EXTRACTION & HAULING (x = -11.4) ─────────────────────────────
    const quarryGround = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(3.4, 0.12, 2.6, 2, 0.02)), earthMat);
    quarryGround.position.set(-11.4, -1.12, 0);
    plantRoot.add(quarryGround);

    // Stepped Quarry Rock Face Benches
    [
      [-12.2, -0.55, -0.78, 2.2, 1.05, 0.85],
      [-12.4, 0.32, -0.92, 1.85, 0.78, 0.65],
    ].forEach(([bx, by, bz, bw, bh, bd]) => {
      const bench = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(bw, bh, bd, 2, 0.04)), quarryRockMat);
      bench.position.set(bx, by, bz);
      bench.castShadow = true;
      plantRoot.add(bench);
    });

    // Quarry Excavator scooping blasted rock
    const excBase = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.85, 0.22, 0.62, 2, 0.02)), cabMat);
    excBase.position.set(-11.85, -0.96, 0.28);
    plantRoot.add(excBase);
    const excCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.68, 0.46, 0.56, 2, 0.03)), amberMat);
    excCab.position.set(-11.88, -0.64, 0.28);
    excCab.castShadow = true;
    plantRoot.add(excCab);

    const excBoom = new THREE.Group();
    excBoom.position.set(-11.55, -0.52, 0.28);
    plantRoot.add(excBoom);
    const boom1 = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.92, 0.12, 0.12, 2, 0.01)), amberMat);
    boom1.position.set(0.42, 0.24, 0);
    boom1.rotation.z = 0.42;
    excBoom.add(boom1);
    const excBucket = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.32, 0.24, 0.34, 2, 0.02)), cabMat);
    excBucket.position.set(0.88, 0.12, 0);
    excBoom.add(excBucket);

    // Quarry Hauler Dumper Truck hauling towards Stage 02 Feeder
    const haulerGroup = new THREE.Group();
    haulerGroup.position.set(-10.1, 0, 0.15);
    plantRoot.add(haulerGroup);
    const dumpBed = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.12, 0.42, 0.78, 2, 0.02)), amberMat);
    dumpBed.position.set(-0.22, -0.58, 0);
    dumpBed.castShadow = true;
    haulerGroup.add(dumpBed);
    const dumpRockLoad = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.95, 0.2, 0.65, 2, 0.04)), quarryRockMat);
    dumpRockLoad.position.set(-0.22, -0.34, 0);
    haulerGroup.add(dumpRockLoad);
    const haulerCab = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.52, 0.56, 0.72, 2, 0.02)), chromeMat);
    haulerCab.position.set(0.54, -0.54, 0);
    haulerGroup.add(haulerCab);
    const hGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 0.26, 0.58)), glassMat);
    hGlass.position.set(0.8, -0.45, 0);
    haulerGroup.add(hGlass);
    [
      [-0.5, -0.96, 0.4],
      [-0.5, -0.96, -0.4],
      [0.48, -0.96, 0.4],
      [0.48, -0.96, -0.4],
    ].forEach(([wx, wy, wz]) => addWheel(haulerGroup, wx, wy, wz));

    // ── 02. FEEDING — HOPPER & VIBRATING GRIZZLY FEEDER (x = -7.6) ─────────────
    [
      [-8.15, -0.52],
      [-7.05, -0.52],
      [-8.15, 0.52],
      [-7.05, 0.52],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.32, 0.12)), steelFrameMat);
      leg.position.set(lx, -0.5, lz);
      plantRoot.add(leg);
    });
    const feedHopper = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.84, 0.42, 0.82, 4)), steelFrameMat);
    feedHopper.rotation.y = Math.PI / 4;
    feedHopper.position.set(-7.6, 0.34, 0);
    feedHopper.castShadow = true;
    plantRoot.add(feedHopper);
    const feedRim = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.26, 0.1, 1.26, 2, 0.02)), accentRustMat);
    feedRim.position.set(-7.6, 0.77, 0);
    plantRoot.add(feedRim);
    const grizzlyTray = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.45, 0.12, 0.62, 2, 0.015)), amberMat);
    grizzlyTray.rotation.z = -0.18;
    grizzlyTray.position.set(-6.9, -0.26, 0);
    plantRoot.add(grizzlyTray);

    // Overhead Apron Feed Chute & Dynamic Falling Stones dropping from above into Primary Hopper (x = -7.6)
    const feedGantryPost = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 2.95, 0.14)), steelFrameMat);
    feedGantryPost.position.set(-8.55, 0.3, -0.58);
    plantRoot.add(feedGantryPost);
    const feedChute = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.18, 0.24, 0.72, 2, 0.02)), chromeMat);
    feedChute.rotation.z = -0.34;
    feedChute.position.set(-8.08, 2.15, 0);
    feedChute.castShadow = true;
    plantRoot.add(feedChute);
    const feedChuteLip = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.18, 0.14, 0.74, 2, 0.02)), accentRustMat);
    feedChuteLip.position.set(-7.62, 1.94, 0);
    plantRoot.add(feedChuteLip);

    const dropStoneGeo = trackGeo(new THREE.DodecahedronGeometry(0.11, 0));
    const hopperDrops = [];
    for (let i = 0; i < 20; i++) {
      const rock = new THREE.Mesh(dropStoneGeo, i % 3 === 0 ? mSandMat : quarryRockMat);
      const scale = 0.72 + (i % 4) * 0.18;
      rock.scale.set(scale * 1.1, scale * 0.85, scale);
      rock.castShadow = true;
      plantRoot.add(rock);
      hopperDrops.push({
        mesh: rock,
        phase: i / 20,
        offsetX: ((i % 5) - 2) * 0.095,
        offsetZ: (((i * 7) % 5) - 2) * 0.085,
        speed: 0.72 + (i % 3) * 0.12,
        spinSpeed: 2.2 + (i % 4) * 0.8,
      });
    }

    const hopperDustCount = 90;
    const hopperDustPos = new Float32Array(hopperDustCount * 3);
    const hopperDustSpeeds = [];
    for (let i = 0; i < hopperDustCount; i++) {
      hopperDustPos[i * 3] = -7.6 + (Math.random() - 0.5) * 0.55;
      hopperDustPos[i * 3 + 1] = 0.52 + Math.random() * 1.5;
      hopperDustPos[i * 3 + 2] = (Math.random() - 0.5) * 0.45;
      hopperDustSpeeds.push(0.024 + Math.random() * 0.02);
    }
    const hopperDustGeo = trackGeo(new THREE.BufferGeometry());
    hopperDustGeo.setAttribute('position', new THREE.BufferAttribute(hopperDustPos, 3));
    const hopperDustMat = trackMat(
      new THREE.PointsMaterial({ color: '#e5dcd2', size: 0.052, transparent: true, opacity: 0.82, depthWrite: false })
    );
    plantRoot.add(new THREE.Points(hopperDustGeo, hopperDustMat));

    // Feeder-to-Primary transfer belt (-6.2 -> -4.35)
    addConveyorLink(-6.25, -0.38, -4.35, 0.35, 0, false, 5);

    // ── 03. PRIMARY CRUSHING — JAW CRUSHER (x = -3.8) ───────────────────────────
    const jawStand = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.45, 0.92, 1.15, 2, 0.02)), steelFrameMat);
    jawStand.position.set(-3.8, -0.7, 0);
    jawStand.castShadow = true;
    plantRoot.add(jawStand);
    const jawHousing = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 0.86, 1.02, 2, 0.03)), blueCladMat);
    jawHousing.position.set(-3.8, 0.12, 0);
    jawHousing.castShadow = true;
    plantRoot.add(jawHousing);
    const jawFlywheel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 20)), accentRustMat);
    jawFlywheel.rotation.x = Math.PI / 2;
    jawFlywheel.position.set(-3.8, 0.1, 0.56);
    plantRoot.add(jawFlywheel);
    const jawPlate = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.18, 0.55, 0.62, 2, 0.01)), chromeMat);
    jawPlate.position.set(-3.8, 0.25, 0);
    plantRoot.add(jawPlate);

    // Primary -> Secondary Conveyor (-3.1, -0.45 -> -0.65, 0.55)
    addConveyorLink(-3.12, -0.48, -0.62, 0.56, 0, false, 7);

    // ── 04. SECONDARY CRUSHING — CONE CRUSHER (x = 0.0) ─────────────────────────
    const conePedestal = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.38, 0.92, 1.18, 2, 0.02)), steelFrameMat);
    conePedestal.position.set(0.0, -0.7, 0);
    conePedestal.castShadow = true;
    plantRoot.add(conePedestal);
    const coneBowl = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.62, 0.42, 0.68, 16)), blueCladMat);
    coneBowl.position.set(0.0, 0.06, 0);
    coneBowl.castShadow = true;
    plantRoot.add(coneBowl);
    const coneMantle = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.36, 0.52, 16)), chromeMat);
    coneMantle.position.set(0.0, 0.48, 0);
    plantRoot.add(coneMantle);
    const coneRing = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.66, 0.66, 0.1, 18)), accentRustMat);
    coneRing.position.set(0.0, 0.4, 0);
    plantRoot.add(coneRing);

    // Secondary -> Screening Conveyor (0.65, -0.48 -> 3.1, 0.62)
    addConveyorLink(0.65, -0.48, 3.1, 0.62, 0, false, 8);

    // ── 05. SCREENING & RECIRCULATION — MULTI-DECK VIBRATORY SCREEN (x = +3.8) ──
    [
      [3.15, -0.58],
      [4.45, -0.58],
      [3.15, 0.58],
      [4.45, 0.58],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 1.85, 0.11)), steelFrameMat);
      leg.position.set(lx, -0.24, lz);
      plantRoot.add(leg);
    });
    const screenBox = new THREE.Group();
    screenBox.position.set(3.8, 0.34, 0);
    screenBox.rotation.z = -0.24;
    plantRoot.add(screenBox);

    const screenBody = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.65, 0.72, 1.06, 2, 0.02)), blueCladMat);
    screenBody.castShadow = true;
    screenBox.add(screenBody);
    [-0.18, 0.06, 0.3].forEach((dy) => {
      const meshDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.52, 0.04, 0.96)), accentRustMat);
      meshDeck.position.y = dy;
      screenBox.add(meshDeck);
    });

    // Overhead RETURN RECIRCULATION Conveyor looping oversized stone back to Cone Crusher (+3.3 -> +0.25 at high y, back z=-0.46)
    addConveyorLink(3.3, 0.92, 0.25, 0.72, -0.46, true, 6);

    // Screening -> Tertiary VSI Conveyor (4.48, -0.35 -> 6.95, 0.58)
    addConveyorLink(4.48, -0.35, 6.98, 0.58, 0, false, 7);

    // ── 06. TERTIARY CRUSHING — VSI M-SAND SHAPER (x = +7.6) ────────────────────
    const vsiPedestal = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.38, 0.92, 1.15, 2, 0.02)), steelFrameMat);
    vsiPedestal.position.set(7.6, -0.7, 0);
    vsiPedestal.castShadow = true;
    plantRoot.add(vsiPedestal);
    const vsiDrum = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.64, 0.64, 0.68, 20)), blueCladMat);
    vsiDrum.position.set(7.6, 0.08, 0);
    vsiDrum.castShadow = true;
    plantRoot.add(vsiDrum);
    const vsiRotorCap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.34, 0.36, 16)), accentRustMat);
    vsiRotorCap.position.set(7.6, 0.56, 0);
    plantRoot.add(vsiRotorCap);
    const vsiSpinMark = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(0.76, 0.08, 0.14, 2, 0.01)), chromeMat);
    vsiSpinMark.position.set(7.6, 0.44, 0);
    plantRoot.add(vsiSpinMark);

    // VSI -> Washing & Stockpiling Conveyor (8.25, -0.48 -> 10.65, 0.58)
    addConveyorLink(8.25, -0.48, 10.65, 0.58, 0, false, 7);

    // ── 07. WASHING & STOCKPILING — HYDRO WASH + CONICAL STOCKPILES (x = +11.4) ─
    const washTank = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.1, 0.72, 0.96, 2, 0.02)), steelFrameMat);
    washTank.position.set(10.75, -0.8, 0);
    washTank.castShadow = true;
    plantRoot.add(washTank);
    const radialBoom = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.85, 0.1, 0.36, 2, 0.01)), chromeMat);
    radialBoom.rotation.z = 0.24;
    radialBoom.position.set(11.35, 0.44, 0);
    plantRoot.add(radialBoom);

    // Twin Conical Stockpiles matching crusher-conveyor-plant.jpg aesthetic
    const conePile1 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.86, 1.05, 24)), mSandMat);
    conePile1.position.set(12.15, -0.64, 0.38);
    conePile1.castShadow = true;
    plantRoot.add(conePile1);
    const conePile2 = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.68, 0.82, 24)), quarryRockMat);
    conePile2.position.set(11.65, -0.75, -0.58);
    conePile2.castShadow = true;
    plantRoot.add(conePile2);

    // Falling washed sand/aggregate stream from radial boom onto stockpile
    const streamCount = 80;
    const streamPos = new Float32Array(streamCount * 3);
    const streamSpeeds = [];
    for (let i = 0; i < streamCount; i++) {
      streamPos[i * 3] = 12.15 + (Math.random() - 0.5) * 0.18;
      streamPos[i * 3 + 1] = -0.25 + Math.random() * 0.92;
      streamPos[i * 3 + 2] = 0.28 + (Math.random() - 0.5) * 0.28;
      streamSpeeds.push(0.016 + Math.random() * 0.014);
    }
    const streamGeo = trackGeo(new THREE.BufferGeometry());
    streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
    const streamMat = trackMat(
      new THREE.PointsMaterial({ color: '#d6dce4', size: 0.055, transparent: true, opacity: 0.85, depthWrite: false })
    );
    plantRoot.add(new THREE.Points(streamGeo, streamMat));

    const initialProgress = progressRef?.current ?? stageRef.current / (STATION_X.length - 1);
    let curPanX = STATION_X[0] + initialProgress * (STATION_X[STATION_X.length - 1] - STATION_X[0]);
    let curRotY = 0;
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Continuous smooth scroll glide along the entire conveyor-linked crusher circuit
      const rawProgress = progressRef?.current ?? stageRef.current / (STATION_X.length - 1);
      const targetPanX = STATION_X[0] + rawProgress * (STATION_X[STATION_X.length - 1] - STATION_X[0]);
      curPanX += (targetPanX - curPanX) * 0.085;
      plantRoot.position.x = -curPanX;

      // Animate dynamic boulders falling from overhead feed chute into Primary Crusher Hopper
      hopperDrops.forEach((d) => {
        const p = (d.phase + t * d.speed) % 1;
        const fallY = 1.98 - Math.pow(p, 1.45) * 1.46;
        d.mesh.position.set(
          -7.6 + d.offsetX * (0.65 + p * 0.5),
          fallY,
          d.offsetZ * (0.65 + p * 0.5)
        );
        d.mesh.rotation.set(t * d.spinSpeed, t * d.spinSpeed * 0.7, p * Math.PI);
      });
      const hdPos = hopperDustGeo.getAttribute('position');
      for (let i = 0; i < hopperDustCount; i++) {
        let hy = hdPos.getY(i) - hopperDustSpeeds[i];
        if (hy < 0.52) hy = 1.98;
        hdPos.setY(i, hy);
      }
      hdPos.needsUpdate = true;

      // Animate streaming stones continuously along ALL belt conveyors + return recirculation belt
      beltFlows.forEach((f) => {
        const p = (f.phase + t * f.speed) % 1;
        f.mesh.position.set(
          f.x1 + (f.x2 - f.x1) * p,
          f.y1 + (f.y2 - f.y1) * p,
          f.z
        );
      });

      // Stage animations running continuously in real time
      excBoom.rotation.z = Math.sin(t * 1.1) * 0.16;
      haulerGroup.position.x = -10.1 + ((Math.sin(t * 0.8) + 1) * 0.5) * 0.95;
      grizzlyTray.position.y = -0.26 + Math.sin(t * 22) * 0.012;
      jawFlywheel.rotation.y = t * 3.8;
      jawPlate.position.x = -3.8 + Math.sin(t * 9) * 0.045;
      coneMantle.rotation.y = t * 2.8;
      screenBox.position.y = 0.34 + Math.sin(t * 26) * 0.016;
      vsiSpinMark.rotation.y = t * 7.5;

      // Falling stockpile pour stream
      const sPos = streamGeo.getAttribute('position');
      for (let i = 0; i < streamCount; i++) {
        let py = sPos.getY(i) - streamSpeeds[i];
        if (py < -0.25) py = 0.65;
        sPos.setY(i, py);
      }
      sPos.needsUpdate = true;

      const idle = !isDragging && t - lastInteract > 2.0;
      const targetRot = idle ? Math.sin(t * 0.3) * 0.06 : 0;
      curRotY += (targetRot - curRotY) * 0.04;
      scene.rotation.y = curRotY;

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
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('end', onEnd);
      controls.dispose();
      trackedGeos.forEach((g) => g.dispose());
      trackedMats.forEach((m) => m.dispose());
      [rockTex, steelTex, sandTex].forEach((tx) => tx.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, enableZoom]);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-white/50 p-6 text-center">
        Interactive 3D crusher circuit view requires WebGL support in your browser.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
        aria-label="Continuous 7-Stage Connected Quarry and Stone Crusher Plant 3D Model"
      />
      <div className={`absolute ${zoomClassName} z-20 flex items-center gap-1.5 rounded-lg bg-black/75 border border-white/15 px-2 py-1.5 backdrop-blur-sm`}>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.zoom(0.84)}
          title="Zoom In"
          aria-label="Zoom In Crusher 3D View"
          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white/80 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.zoom(1.18)}
          title="Zoom Out"
          aria-label="Zoom Out Crusher 3D View"
          className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white/80 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => cameraApiRef.current?.reset()}
          title="Reset 360° Camera"
          aria-label="Reset Crusher 360° Camera"
          className="px-2 h-6 rounded flex items-center justify-center text-[9px] tracking-[0.14em] font-bold uppercase text-white/70 hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
        >
          360° Reset
        </button>
      </div>
    </div>
  );
}
