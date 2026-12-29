import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CompanionRoom, MascotEmotion, MascotOutfit } from '../types/focus';

interface CompanionMascot3DProps {
  emotion: MascotEmotion;
  outfit?: MascotOutfit;
  room?: CompanionRoom;
  height?: number;
}

const EMOTION_COLORS: Record<MascotEmotion, { accent: number; emissive: number; body: number }> = {
  extremely_happy: { accent: 0x34d399, emissive: 0x10b981, body: 0xf0fdf9 },
  happy: { accent: 0x38bdf8, emissive: 0x0ea5e9, body: 0xeaf2ff },
  excited: { accent: 0xfbbf24, emissive: 0xf59e0b, body: 0xfffbeb },
  neutral: { accent: 0x818cf8, emissive: 0x6366f1, body: 0xe2e8f8 },
  disappointed: { accent: 0x94a3b8, emissive: 0x64748b, body: 0xcfd8e3 },
  sad: { accent: 0x64748b, emissive: 0x334155, body: 0xc3cedc },
  sleeping: { accent: 0xa78bfa, emissive: 0x7c3aed, body: 0xcdd5f4 },
  celebrating: { accent: 0x22d3ee, emissive: 0xec4899, body: 0xfef2f8 },
};

const ROOM_LIGHTS: Record<CompanionRoom, { rim: number; hemiSky: number; hemiGround: number }> = {
  midnight: { rim: 0x7c6df7, hemiSky: 0xdbeafe, hemiGround: 0x1e293b },
  nebula: { rim: 0xe879f9, hemiSky: 0xf3e8ff, hemiGround: 0x2e1065 },
  aurora: { rim: 0x22d3ee, hemiSky: 0xcffafe, hemiGround: 0x064e3b },
  sanctuary: { rim: 0xfbbf24, hemiSky: 0xfef3c7, hemiGround: 0x1e1b4b },
};

function makeContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(2, 5, 16, 0.65)');
  grad.addColorStop(0.55, 'rgba(2, 5, 16, 0.25)');
  grad.addColorStop(1, 'rgba(2, 5, 16, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export const CompanionMascot3D: React.FC<CompanionMascot3DProps> = ({
  emotion,
  outfit = 'none',
  room = 'midnight',
  height = 280,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const emotionRef = useRef<MascotEmotion>(emotion);
  const outfitRef = useRef<MascotOutfit>(outfit);
  const roomRef = useRef<CompanionRoom>(room);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const bounceBoostRef = useRef<number>(0);

  useEffect(() => {
    emotionRef.current = emotion;
    if (emotion === 'celebrating' || emotion === 'extremely_happy' || emotion === 'excited') {
      bounceBoostRef.current = 1;
    }
  }, [emotion]);

  useEffect(() => {
    outfitRef.current = outfit;
    bounceBoostRef.current = 0.7;
  }, [outfit]);

  useEffect(() => {
    roomRef.current = room;
  }, [room]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth || 300, 200);
    const canvasHeight = height;

    const probeCanvas = document.createElement('canvas');
    const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    let isSoftwareGl = false;
    if (probeGl) {
      const dbg = probeGl.getExtension('WEBGL_debug_renderer_info');
      const rendererStr = dbg
        ? String(probeGl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
        : String(probeGl.getParameter(probeGl.RENDERER));
      isSoftwareGl = /swiftshader|llvmpipe|software|mesa offscreen/i.test(rendererStr);
    }

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, canvasHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / canvasHeight, 0.1, 40);
    camera.position.set(0, 1.38, 5.1);
    camera.lookAt(0, 1.08, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(3.2, 5.4, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7c6df7, 1.65);
    rimLight.position.set(-3.4, 2.8, -2.8);
    scene.add(rimLight);

    const cyanFill = new THREE.PointLight(0x22d3ee, 1.2, 9);
    cyanFill.position.set(2.4, 1.6, 2.2);
    scene.add(cyanFill);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [envTex];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Grounded contact shadow & floating pedestal ring
    const shadowTex = makeContactShadowTexture();
    textures.push(shadowTex);
    const shadowPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.8, 2.8)),
      trackMat(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.01;
    scene.add(shadowPlane);

    const baseRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.72,
        roughness: 0.3,
        emissive: 0x7c6df7,
        emissiveIntensity: 0.55,
      })
    );
    const baseRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.98, 0.036, 16, 48)), baseRingMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.05;
    scene.add(baseRing);

    const outerPedestal = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.014, 12, 64)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0ea5e9, emissiveIntensity: 0.65, roughness: 0.25 }))
    );
    outerPedestal.rotation.x = Math.PI / 2;
    outerPedestal.position.y = 0.04;
    scene.add(outerPedestal);

    // Composite Mascot Group ("Lumi")
    const root = new THREE.Group();
    root.position.y = 1.08;
    scene.add(root);

    // Body Lathe (primary)
    const bodyPts = [
      new THREE.Vector2(0.01, -0.78),
      new THREE.Vector2(0.32, -0.76),
      new THREE.Vector2(0.62, -0.52),
      new THREE.Vector2(0.77, -0.14),
      new THREE.Vector2(0.75, 0.26),
      new THREE.Vector2(0.56, 0.56),
      new THREE.Vector2(0.28, 0.74),
      new THREE.Vector2(0.01, 0.77),
    ];
    const bodyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe2e8f8, metalness: 0.16, roughness: 0.32 })
    );
    const body = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(bodyPts, 40)), bodyMat);
    body.castShadow = !isSoftwareGl;
    root.add(body);

    // Chest reactor core
    const bellyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.28 })
    );
    const belly = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.26, 0.08, 24)), bellyMat);
    belly.rotation.x = Math.PI / 2;
    belly.position.set(0, -0.34, 0.67);
    root.add(belly);

    const coreGemMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x7c6df7,
        emissiveIntensity: 1.05,
        metalness: 0.2,
        roughness: 0.25,
      })
    );
    const coreGem = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.115, 1)), coreGemMat);
    coreGem.position.set(0, -0.34, 0.74);
    root.add(coreGem);

    // Glossy visor faceplate
    const visorMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x090e1f, metalness: 0.88, roughness: 0.25 })
    );
    const visor = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.57, 32, 24)), visorMat);
    visor.scale.set(1.06, 0.7, 0.5);
    visor.position.set(0, 0.14, 0.48);
    root.add(visor);

    // Face features container
    const faceGroup = new THREE.Group();
    faceGroup.position.set(0, 0.14, 0.77);
    root.add(faceGroup);

    const eyeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.15,
        roughness: 0.25,
      })
    );
    const eyeGeo = trackGeo(new THREE.CapsuleGeometry(0.068, 0.085, 8, 16));
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.2, 0.02, 0);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.2, 0.02, 0);
    faceGroup.add(leftEye, rightEye);

    const browGeo = trackGeo(new THREE.BoxGeometry(0.19, 0.036, 0.04));
    const browMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, emissive: 0x818cf8, emissiveIntensity: 0.45, roughness: 0.35 })
    );
    const leftBrow = new THREE.Mesh(browGeo, browMat);
    leftBrow.position.set(-0.2, 0.16, 0.02);
    const rightBrow = new THREE.Mesh(browGeo, browMat);
    rightBrow.position.set(0.2, 0.16, 0.02);
    faceGroup.add(leftBrow, rightBrow);

    const blushGeo = trackGeo(new THREE.CircleGeometry(0.08, 20));
    const blushMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.3 })
    );
    const leftBlush = new THREE.Mesh(blushGeo, blushMat);
    leftBlush.position.set(-0.33, -0.08, 0.01);
    const rightBlush = new THREE.Mesh(blushGeo, blushMat);
    rightBlush.position.set(0.33, -0.08, 0.01);
    faceGroup.add(leftBlush, rightBlush);

    const mouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.14, -0.1, 0),
      new THREE.Vector3(0, -0.18, 0.02),
      new THREE.Vector3(0.14, -0.1, 0)
    );
    const mouthMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0e7ff,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
        roughness: 0.28,
      })
    );
    const mouth = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(mouthCurve, 16, 0.024, 8, false)), mouthMat);
    faceGroup.add(mouth);

    // Side audio ears
    const earOuterMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.68, roughness: 0.3 }));
    const earRingMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x7c6df7, emissive: 0x7c6df7, emissiveIntensity: 0.9, roughness: 0.25 })
    );
    const earOuterGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.22, 0.14, 24));
    const earRingGeo = trackGeo(new THREE.TorusGeometry(0.15, 0.026, 12, 24));

    const leftEar = new THREE.Group();
    const leMesh = new THREE.Mesh(earOuterGeo, earOuterMat);
    leMesh.rotation.z = Math.PI / 2;
    const leRing = new THREE.Mesh(earRingGeo, earRingMat);
    leRing.rotation.y = Math.PI / 2;
    leRing.position.x = -0.075;
    leftEar.add(leMesh, leRing);
    leftEar.position.set(-0.77, 0.12, 0);

    const rightEar = new THREE.Group();
    const reMesh = new THREE.Mesh(earOuterGeo, earOuterMat);
    reMesh.rotation.z = Math.PI / 2;
    const reRing = new THREE.Mesh(earRingGeo, earRingMat);
    reRing.rotation.y = Math.PI / 2;
    reRing.position.x = 0.075;
    rightEar.add(reMesh, reRing);
    rightEar.position.set(0.77, 0.12, 0);
    root.add(leftEar, rightEar);

    // Floating flippers
    const armGeo = trackGeo(new THREE.CapsuleGeometry(0.11, 0.22, 8, 14));
    const armMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.2, roughness: 0.36 }));
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-0.94, -0.26, 0.16);
    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(0.94, -0.26, 0.16);
    root.add(leftArm, rightArm);

    // Antenna & default halo
    const stem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.038, 0.24, 12)), earOuterMat);
    stem.position.set(0, 0.85, 0);
    const orb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.095, 20, 16)), coreGemMat);
    orb.position.set(0, 1.0, 0);
    const halo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.46, 0.024, 12, 36)), earRingMat);
    halo.rotation.x = Math.PI / 2 - 0.12;
    halo.position.set(0, 0.94, 0);
    root.add(stem, orb, halo);

    // ===== UNLOCKABLE 3D OUTFITS =====
    // 1. Scholar Crown
    const crownGroup = new THREE.Group();
    const goldMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.88, roughness: 0.26, emissive: 0xb45309, emissiveIntensity: 0.28 }));
    const crownBand = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.28, 0.16, 6)), goldMat);
    crownGroup.add(crownBand);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spike = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.07, 0.22, 6)), goldMat);
      spike.position.set(Math.cos(a) * 0.24, 0.16, Math.sin(a) * 0.24);
      crownGroup.add(spike);
    }
    crownGroup.position.set(0, 0.88, 0);
    crownGroup.rotation.z = -0.1;
    root.add(crownGroup);

    // 2. Focus Glasses
    const glassesGroup = new THREE.Group();
    const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8, roughness: 0.25, emissive: 0x0284c7, emissiveIntensity: 0.45 }));
    const lensRingGeo = trackGeo(new THREE.TorusGeometry(0.155, 0.02, 10, 28));
    const lg = new THREE.Mesh(lensRingGeo, frameMat);
    lg.position.set(-0.2, 0.02, 0.04);
    const rg = new THREE.Mesh(lensRingGeo, frameMat);
    rg.position.set(0.2, 0.02, 0.04);
    const bridge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.028, 0.03)), frameMat);
    bridge.position.set(0, 0.03, 0.04);
    glassesGroup.add(lg, rg, bridge);
    faceGroup.add(glassesGroup);

    // 3. Midnight Scarf
    const scarfGroup = new THREE.Group();
    const scarfMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.55, metalness: 0.1 }));
    const scarfCollar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.7, 0.11, 14, 32)), scarfMat);
    scarfCollar.rotation.x = Math.PI / 2;
    scarfCollar.position.set(0, -0.36, 0);
    const scarfTail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.46, 0.08)), scarfMat);
    scarfTail.position.set(0.32, -0.62, 0.62);
    scarfTail.rotation.z = -0.22;
    scarfGroup.add(scarfCollar, scarfTail);
    root.add(scarfGroup);

    // 4. Starlight Wings
    const wingsGroup = new THREE.Group();
    const wingMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x7c6df7, emissiveIntensity: 0.75, metalness: 0.45, roughness: 0.25, transparent: true, opacity: 0.88 })
    );
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.quadraticCurveTo(0.65, 0.52, 1.05, 0.15);
    wingShape.quadraticCurveTo(0.75, -0.18, 0.5, -0.38);
    wingShape.quadraticCurveTo(0.25, -0.25, 0, -0.18);
    const wingGeo = trackGeo(new THREE.ExtrudeGeometry(wingShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }));
    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    leftWing.position.set(-0.45, 0.12, -0.58);
    leftWing.rotation.y = Math.PI - 0.35;
    const rightWing = new THREE.Mesh(wingGeo, wingMat);
    rightWing.position.set(0.45, 0.12, -0.58);
    rightWing.rotation.y = 0.35;
    wingsGroup.add(leftWing, rightWing);
    root.add(wingsGroup);

    // 5. Dual Cyber Halo
    const dualHaloGroup = new THREE.Group();
    const cyanHaloMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.0, roughness: 0.25 }));
    const h1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.62, 0.022, 12, 42)), cyanHaloMat);
    h1.rotation.x = Math.PI / 2 - 0.32;
    const h2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.78, 0.016, 12, 48)), earRingMat);
    h2.rotation.x = Math.PI / 2 + 0.28;
    dualHaloGroup.add(h1, h2);
    dualHaloGroup.position.set(0, 0.96, 0);
    root.add(dualHaloGroup);

    // Instanced ambient / celebration particles
    const STAR_COUNT = 22;
    const starGeo = trackGeo(new THREE.OctahedronGeometry(0.068, 0));
    const starMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0x38bdf8, emissiveIntensity: 0.9, roughness: 0.28 })
    );
    const stars = new THREE.InstancedMesh(starGeo, starMat, STAR_COUNT);
    const dummy = new THREE.Object3D();
    const starSeeds = Array.from({ length: STAR_COUNT }, (_, i) => ({
      angle: (i / STAR_COUNT) * Math.PI * 2,
      radius: 1.1 + (i % 3) * 0.28,
      heightOffset: ((i % 5) - 2) * 0.28,
      speed: 0.55 + (i % 4) * 0.2,
    }));
    scene.add(stars);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      pointerRef.current.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };
    const handlePointerDown = () => {
      bounceBoostRef.current = 1;
    };
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerdown', handlePointerDown);

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 10) return;
      renderer.setSize(rect.width, canvasHeight);
      camera.aspect = rect.width / canvasHeight;
      camera.updateProjectionMatrix();
    });
    ro.observe(container);

    const _targetAccent = new THREE.Color();
    const _targetEmissive = new THREE.Color();
    const _targetBody = new THREE.Color();
    const _targetRim = new THREE.Color();

    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();
    let elapsed = 0;

    const afterDraw = (next: () => void) => {
      if (disposed) return;
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(next);
        return;
      }
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        const poll = () => {
          if (disposed) return;
          if (!sync || gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.SIGNALED) {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(next, 90);
          } else {
            timerId = window.setTimeout(poll, 30);
          }
        };
        gl.flush();
        poll();
      } else {
        timerId = window.setTimeout(next, 120);
      }
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      elapsed += dt;
      bounceBoostRef.current = Math.max(0, bounceBoostRef.current - dt * 1.15);

      const em = emotionRef.current;
      const of = outfitRef.current;
      const rm = ROOM_LIGHTS[roomRef.current];
      const pal = EMOTION_COLORS[em];

      _targetAccent.setHex(pal.accent);
      _targetEmissive.setHex(pal.emissive);
      _targetBody.setHex(pal.body);
      _targetRim.setHex(rm.rim);

      rimLight.color.lerp(_targetRim, 0.06);
      hemiLight.color.setHex(rm.hemiSky);
      hemiLight.groundColor.setHex(rm.hemiGround);

      bodyMat.color.lerp(_targetBody, 0.06);
      eyeMat.emissive.lerp(_targetEmissive, 0.08);
      coreGemMat.color.lerp(_targetAccent, 0.08);
      coreGemMat.emissive.lerp(_targetEmissive, 0.08);
      earRingMat.color.lerp(_targetAccent, 0.08);
      earRingMat.emissive.lerp(_targetEmissive, 0.08);
      baseRingMat.emissive.lerp(_targetEmissive, 0.08);
      mouthMat.emissive.lerp(_targetEmissive, 0.08);

      // Outfit visibility toggles
      crownGroup.visible = of === 'crown';
      glassesGroup.visible = of === 'glasses';
      scarfGroup.visible = of === 'scarf';
      wingsGroup.visible = of === 'wings';
      dualHaloGroup.visible = of === 'cyber_halo';

      const isActive = em === 'celebrating' || em === 'excited' || em === 'extremely_happy';
      const isDown = em === 'sad' || em === 'disappointed';
      const bobSpeed = em === 'sleeping' ? 1.0 : isDown ? 1.3 : isActive ? 4.4 : 2.1;
      const bobAmp = em === 'sleeping' ? 0.045 : isDown ? 0.035 : isActive ? 0.14 : 0.08;
      const boostHop = Math.sin(bounceBoostRef.current * Math.PI) * 0.25;

      root.position.y = 1.08 + Math.sin(elapsed * bobSpeed) * bobAmp + boostHop;
      root.rotation.y += ((pointerRef.current.x * 0.42) - root.rotation.y) * 0.08;
      const targetPitch = em === 'sad' ? 0.2 : em === 'disappointed' ? 0.12 : em === 'sleeping' ? 0.14 : pointerRef.current.y * 0.14;
      root.rotation.x += (targetPitch - root.rotation.x) * 0.07;

      const shadowScale = 1 - (root.position.y - 1.05) * 0.4;
      shadowPlane.scale.setScalar(Math.max(0.7, Math.min(1.22, shadowScale)));

      // Blinking & eye shapes
      const blinkWave = Math.sin(elapsed * 0.85) > 0.982 ? 0.12 : 1;
      const targetEyeY =
        em === 'sleeping' ? 0.18
        : em === 'extremely_happy' || em === 'celebrating' ? 0.72 * blinkWave
        : em === 'disappointed' ? 0.65 * blinkWave
        : 1 * blinkWave;
      leftEye.scale.y += (targetEyeY - leftEye.scale.y) * 0.26;
      rightEye.scale.y += (targetEyeY - rightEye.scale.y) * 0.26;

      faceGroup.position.x = pointerRef.current.x * 0.065;
      faceGroup.position.y = 0.14 - pointerRef.current.y * 0.045;

      const browTilt =
        em === 'sad' ? 0.4
        : em === 'disappointed' ? 0.24
        : em === 'excited' || em === 'celebrating' ? -0.18
        : em === 'sleeping' ? 0.1
        : 0;
      leftBrow.rotation.z += (browTilt - leftBrow.rotation.z) * 0.1;
      rightBrow.rotation.z += (-browTilt - rightBrow.rotation.z) * 0.1;
      leftBrow.position.y = em === 'excited' || em === 'celebrating' ? 0.2 : isDown ? 0.13 : 0.16;
      rightBrow.position.y = leftBrow.position.y;

      const mouthTargetScaleY =
        em === 'sad' ? -0.95
        : em === 'disappointed' ? -0.45
        : em === 'neutral' ? 0.16
        : em === 'sleeping' ? 0.3
        : 1.18;
      mouth.scale.y += (mouthTargetScaleY - mouth.scale.y) * 0.12;
      mouth.position.y = isDown ? -0.22 : 0;

      blushMat.opacity = em === 'extremely_happy' || em === 'celebrating' ? 0.62 : em === 'happy' || em === 'excited' ? 0.38 : 0.08;

      // Arms, wings, halos animation
      const wave = isActive ? Math.sin(elapsed * 6.5) * 0.48 : Math.sin(elapsed * 1.8) * 0.08;
      leftArm.rotation.z = isDown ? 0.08 : 0.35 + wave;
      rightArm.rotation.z = isDown ? -0.08 : -0.35 - wave;
      leftArm.position.y = -0.24 + (isActive ? Math.abs(Math.sin(elapsed * 6.5)) * 0.24 : 0);
      rightArm.position.y = -0.24 + (isActive ? Math.abs(Math.sin(elapsed * 6.5)) * 0.24 : 0);

      if (wingsGroup.visible) {
        const flap = Math.sin(elapsed * (isActive ? 7.5 : 2.8)) * 0.24;
        leftWing.rotation.y = Math.PI - 0.35 + flap;
        rightWing.rotation.y = 0.35 - flap;
      }
      if (dualHaloGroup.visible) {
        dualHaloGroup.rotation.y = elapsed * 0.9;
      }
      halo.rotation.z = elapsed * (isActive ? 1.6 : 0.45);
      coreGem.rotation.y = elapsed * 1.6;
      outerPedestal.rotation.z = -elapsed * 0.25;

      // Particles: always subtle ambient, bright burst on active/celebrate
      for (let i = 0; i < STAR_COUNT; i++) {
        const s = starSeeds[i];
        const show = isActive || bounceBoostRef.current > 0.1 || i < 7;
        if (!show) {
          dummy.scale.setScalar(0);
        } else {
          const a = s.angle + elapsed * s.speed * (isActive ? 1.3 : 0.55);
          dummy.position.set(
            Math.cos(a) * s.radius,
            1.15 + s.heightOffset + Math.sin(elapsed * 2.5 + i) * 0.16,
            Math.sin(a) * s.radius * 0.65
          );
          dummy.rotation.set(elapsed * 1.4, elapsed * 1.8 + i, 0);
          const sc = isActive || bounceBoostRef.current > 0.1 ? 0.72 + Math.sin(elapsed * 4 + i) * 0.28 : 0.34;
          dummy.scale.setScalar(sc);
        }
        dummy.updateMatrix();
        stars.setMatrixAt(i, dummy.matrix);
      }
      stars.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      afterDraw(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      ro.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      pmrem.dispose();
      renderer.dispose();
    };
  }, [height]);

  return (
    <div
      ref={mountRef}
      style={{ height }}
      className="w-full relative cursor-pointer select-none"
      aria-label={`Lumi 3D companion — ${emotion}`}
    />
  );
};
