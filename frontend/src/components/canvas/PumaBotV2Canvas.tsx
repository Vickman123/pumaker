import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type BotEmotion =
  | 'happy'
  | 'curious'
  | 'excited'
  | 'thinking'
  | 'love'
  | 'confused'
  | 'wink';

class HeartCurve extends THREE.Curve<THREE.Vector3> {
  constructor() {
    super();
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    const angle = t * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(angle), 3);
    const y =
      13 * Math.cos(angle) -
      5 * Math.cos(2 * angle) -
      2 * Math.cos(3 * angle) -
      Math.cos(4 * angle);
    return optionalTarget.set(x * 0.0029, (y + 6) * 0.0029, 0);
  }
}

const sharedHeartCurve = new HeartCurve();

function createEyePaths() {
  const w = 0.042;
  const h = 0.050;
  const r = 0.026;
  const g = 0.005;

  const topPath = new THREE.CurvePath<THREE.Vector3>();
  topPath.add(new THREE.LineCurve3(new THREE.Vector3(-w, g, 0), new THREE.Vector3(-w, h - r, 0)));
  topPath.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-w, h - r, 0),
      new THREE.Vector3(-w, h, 0),
      new THREE.Vector3(-w + r, h, 0)
    )
  );
  topPath.add(new THREE.LineCurve3(new THREE.Vector3(-w + r, h, 0), new THREE.Vector3(w - r, h, 0)));
  topPath.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(w - r, h, 0),
      new THREE.Vector3(w, h, 0),
      new THREE.Vector3(w, h - r, 0)
    )
  );
  topPath.add(new THREE.LineCurve3(new THREE.Vector3(w, h - r, 0), new THREE.Vector3(w, g, 0)));

  const bottomPath = new THREE.CurvePath<THREE.Vector3>();
  bottomPath.add(new THREE.LineCurve3(new THREE.Vector3(-w, -g, 0), new THREE.Vector3(-w, -(h - r), 0)));
  bottomPath.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-w, -(h - r), 0),
      new THREE.Vector3(-w, -h, 0),
      new THREE.Vector3(-w + r, -h, 0)
    )
  );
  bottomPath.add(new THREE.LineCurve3(new THREE.Vector3(-w + r, -h, 0), new THREE.Vector3(w - r, -h, 0)));
  bottomPath.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(w - r, -h, 0),
      new THREE.Vector3(w, -h, 0),
      new THREE.Vector3(w, -(h - r), 0)
    )
  );
  bottomPath.add(new THREE.LineCurve3(new THREE.Vector3(w, -(h - r), 0), new THREE.Vector3(w, -g, 0)));

  return { topPath, bottomPath };
}

function createFloorShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 12, c, c, c);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
    grad.addColorStop(0.32, 'rgba(14, 116, 144, 0.24)');
    grad.addColorStop(0.62, 'rgba(30, 41, 59, 0.10)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createCyanRingTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, size * 0.12, c, c, size * 0.45);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0)');
    grad.addColorStop(0.28, 'rgba(0, 229, 255, 0.22)');
    grad.addColorStop(0.45, 'rgba(22, 235, 255, 0.96)');
    grad.addColorStop(0.52, 'rgba(255, 255, 255, 0.98)');
    grad.addColorStop(0.60, 'rgba(0, 229, 255, 0.88)');
    grad.addColorStop(0.80, 'rgba(0, 229, 255, 0.14)');
    grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createPearlCeramicTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1600; i++) {
      const rx = Math.random() * size;
      const ry = Math.random() * size;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(226, 232, 240, 0.25)' : 'rgba(255, 255, 255, 0.8)';
      ctx.fillRect(rx, ry, 1.5, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export interface PumaBotV2CanvasProps {
  onEmotionChange?: (label: string) => void;
}

export const PumaBotV2Canvas: React.FC<PumaBotV2CanvasProps> = ({ onEmotionChange }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [greetingVisible, setGreetingVisible] = useState<boolean>(false);
  const onEmotionRef = useRef(onEmotionChange);

  useEffect(() => {
    onEmotionRef.current = onEmotionChange;
  }, [onEmotionChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    let isVisible = true;
    let animationFrameId: number;

    const checkIsMobile = () => {
      const isSmallScreen = window.innerWidth < 768;
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      return isSmallScreen || (isTouch && isMobileUA);
    };
    let isMobile = checkIsMobile();

    // 1. Escena y Cámara
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf6f7fa, 12, 32);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 750;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const updateCameraRest = () => {
      if (isMobile) {
        camera.position.set(0, 0.10, 5.55);
        camera.lookAt(0, 0.04, 0);
      } else {
        camera.position.set(0, 0.14, 5.15);
        camera.lookAt(0, 0.06, 0);
      }
    };
    updateCameraRest();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
        precision: isMobile ? 'mediump' : 'highp'
      });
    } catch {
      setHasWebGL(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isMobile ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2)
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    container.style.touchAction = 'pan-y';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(animationFrameId);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // 2. Iluminación de Estudio
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffdf5, 1.8);
    keyLight.position.set(3.4, 5.4, 4.6);
    keyLight.castShadow = !isMobile;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef6ff, 1.0);
    fillLight.position.set(-4.2, 2.2, 3.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfff5db, 0.95);
    rimLight.position.set(0, 3.2, -4.4);
    scene.add(rimLight);

    // Luz cian sutil reflejada en la base del torso
    const underCyanLight = new THREE.PointLight(0x00e5ff, 0.85, 1.8);
    underCyanLight.position.set(0, -0.78, 0.15);
    scene.add(underCyanLight);

    // 3. Piso: Sombra suave + Anillo holográfico cian cercano debajo del robot
    const baseElevation = isMobile ? -0.18 : 0.08;
    const floorY = baseElevation - 0.82;

    const shadowTex = createFloorShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, floorY, 0);
    scene.add(shadowPlane);

    const cyanRingTex = createCyanRingTexture();
    const cyanRingMat = new THREE.MeshBasicMaterial({
      map: cyanRingTex,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const cyanRingPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.18), cyanRingMat);
    cyanRingPlane.rotation.x = -Math.PI / 2;
    cyanRingPlane.position.set(0, floorY + 0.006, 0.02);
    scene.add(cyanRingPlane);

    // Toro físico delgado cian brillante para nitidez en el anillo del piso
    const cyanHoloMat = new THREE.MeshBasicMaterial({
      color: 0x22f0ff,
      transparent: true,
      opacity: 0.92,
      toneMapped: false
    });
    const cyanFloorTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.014, 16, 64),
      cyanHoloMat
    );
    cyanFloorTorus.rotation.x = Math.PI / 2;
    cyanFloorTorus.position.set(0, floorY + 0.01, 0.02);
    scene.add(cyanFloorTorus);

    // 4. PUMA BOT 2.0 — CONSTRUCCIÓN FIEL A LA REFERENCIA
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    const pearlTex = createPearlCeramicTexture();

    const pearlWhiteMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: pearlTex,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18
    });

    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xe2a829,
      roughness: 0.18,
      metalness: 0.88
    });

    const obsidianVisorMat = new THREE.MeshPhysicalMaterial({
      color: 0x090d16,
      roughness: 0.09,
      metalness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06
    });

    const cyanGlowMat = new THREE.MeshBasicMaterial({
      color: 0x16ebff,
      toneMapped: false
    });

    const cyanSoftMat = new THREE.MeshBasicMaterial({
      color: 0x3be9ff,
      transparent: true,
      opacity: 0.9,
      toneMapped: false
    });

    const heartPinkMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      toneMapped: false
    });

    // --- A. CUERPO OVALADO ROBUSTO (SIN PUNTA, SILUETA DE HUEVO SUAVE) ---
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.15, 0);
    robotRoot.add(bodyGroup);

    // Perfil elíptico: u en [-1, +0.80]
    const torsoRadiusAtU = (u: number) => {
      const clamped = Math.max(-1, Math.min(1, u));
      return 0.43 * Math.sqrt(Math.max(0, 1 - clamped * clamped)) * (1 + 0.07 * clamped);
    };
    const torsoYAtU = (u: number) => -0.04 + 0.43 * u;

    const torsoProfile: THREE.Vector2[] = [];
    const latSteps = 36;
    for (let i = 0; i <= latSteps; i++) {
      const t = i / latSteps;
      const u = -1.0 + t * 1.80; // -1 (polo inferior redondeado) a +0.80 (cuello)
      torsoProfile.push(new THREE.Vector2(Math.max(0.0005, torsoRadiusAtU(u)), torsoYAtU(u)));
    }
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 64);
    const torsoMesh = new THREE.Mesh(torsoGeo, pearlWhiteMat);
    torsoMesh.castShadow = !isMobile;
    torsoMesh.receiveShadow = !isMobile;
    bodyGroup.add(torsoMesh);

    // Base luminosa cian sutil en el polo inferior (sin aro despegado)
    const bottomCapGlow = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.011, 16, 48),
      cyanSoftMat
    );
    bottomCapGlow.rotation.x = Math.PI / 2;
    bottomCapGlow.position.set(0, -0.455, 0);
    bodyGroup.add(bottomCapGlow);

    // Cuello y Collar Metálico Dorado Prominente (~5% de transición limpia)
    const neckGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.285, 0.038, 28, 64),
      goldMetalMat
    );
    neckGoldRing.rotation.x = Math.PI / 2;
    neckGoldRing.position.set(0, 0.315, 0);
    neckGoldRing.castShadow = !isMobile;
    bodyGroup.add(neckGoldRing);

    const neckWhiteRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.305, 0.026, 24, 64),
      pearlWhiteMat
    );
    neckWhiteRim.rotation.x = Math.PI / 2;
    neckWhiteRim.position.set(0, 0.358, 0);
    bodyGroup.add(neckWhiteRim);

    // --- B. HUELLA DE PUMA DORADA 3D EN EL PECHO (CLARA Y RECONOCIBLE) ---
    const pawU = 0.44;
    const pawY = torsoYAtU(pawU); // ~0.15
    const pawZ = torsoRadiusAtU(pawU) + 0.002; // ~0.398
    const pawGroup = new THREE.Group();
    pawGroup.position.set(0, pawY, pawZ);
    pawGroup.rotation.x = -0.42; // Sigue exactamente la inclinación superior del pecho
    bodyGroup.add(pawGroup);

    const mainPadShape = new THREE.Shape();
    mainPadShape.moveTo(0, -0.032);
    mainPadShape.bezierCurveTo(-0.052, -0.042, -0.058, -0.006, -0.030, 0.022);
    mainPadShape.bezierCurveTo(-0.011, 0.038, 0.011, 0.038, 0.030, 0.022);
    mainPadShape.bezierCurveTo(0.058, -0.006, 0.052, -0.042, 0, -0.032);

    const mainPadGeo = new THREE.ExtrudeGeometry(mainPadShape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.005,
      bevelThickness: 0.005
    });
    pawGroup.add(new THREE.Mesh(mainPadGeo, goldMetalMat));

    const toePositions = [
      { x: -0.052, y: 0.030, rz: 0.44 },
      { x: -0.019, y: 0.054, rz: 0.14 },
      { x: 0.019, y: 0.054, rz: -0.14 },
      { x: 0.052, y: 0.030, rz: -0.44 }
    ];
    const toeGeo = new THREE.SphereGeometry(0.0155, 20, 20);
    toePositions.forEach((tp) => {
      const toe = new THREE.Mesh(toeGeo, goldMetalMat);
      toe.position.set(tp.x, tp.y, 0.007);
      toe.scale.set(0.84, 1.22, 0.56);
      toe.rotation.z = tp.rz;
      pawGroup.add(toe);
    });

    // --- C. LÍNEAS LED CIAN EN LOS COSTADOS DEL TORSO ---
    const createTorsoLightStrip = (side: -1 | 1) => {
      const pts: THREE.Vector3[] = [];
      const stripAngle = 0.64; // frontal-lateral limpio
      for (const uVal of [0.10, -0.12, -0.34, -0.54]) {
        const yVal = torsoYAtU(uVal);
        const rSurf = torsoRadiusAtU(uVal) + 0.003;
        pts.push(
          new THREE.Vector3(
            side * rSurf * Math.sin(stripAngle),
            yVal,
            rSurf * Math.cos(stripAngle)
          )
        );
      }
      const stripCurve = new THREE.CatmullRomCurve3(pts);
      const stripGeo = new THREE.TubeGeometry(stripCurve, 22, 0.011, 12, false);
      return new THREE.Mesh(stripGeo, cyanGlowMat);
    };
    bodyGroup.add(createTorsoLightStrip(-1));
    bodyGroup.add(createTorsoLightStrip(1));

    // --- D. BRAZOS ARTICULADOS LARGOS TIPO ALETAS DE PINGÜINO ---
    const createFlipperArm = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      // Pivote anidado dentro del hombro superior del torso para conexión orgánica sin huecos
      pivot.position.set(side * 0.315, 0.225, 0.015);

      // Geometría orgánica de aleta (cúpula en hombro y = +0.06 hasta punta redondeada y = -0.56)
      const armProfile: THREE.Vector2[] = [];
      const aSteps = 28;
      for (let i = 0; i <= aSteps; i++) {
        const t = i / aSteps; // 0 (punta inferior) -> 1 (hombro redondeado)
        const y = -0.56 + t * 0.63;
        const r = Math.max(
          0.001,
          Math.sin(Math.pow(t, 0.65) * Math.PI) * 0.122 + Math.sin(t * Math.PI * 0.5) * 0.015
        );
        armProfile.push(new THREE.Vector2(r, y));
      }
      const armGeo = new THREE.LatheGeometry(armProfile, 40);
      const armShell = new THREE.Mesh(armGeo, pearlWhiteMat);
      armShell.scale.set(0.76, 1.0, 1.18);
      armShell.castShadow = !isMobile;
      pivot.add(armShell);

      // Sección interior metálica dorada gruesa y visible a lo largo de la aleta
      const goldShellCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * -0.062, -0.05, 0.085),
        new THREE.Vector3(side * -0.084, -0.26, 0.082),
        new THREE.Vector3(side * -0.052, -0.48, 0.036)
      ]);
      const goldMesh = new THREE.Mesh(
        new THREE.TubeGeometry(goldShellCurve, 24, 0.025, 14, false),
        goldMetalMat
      );
      pivot.add(goldMesh);

      // Tira luminosa LED cian longitudinal en el borde frontal-externo de la aleta
      const cyanStripCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.014, -0.08, 0.125),
        new THREE.Vector3(side * 0.022, -0.26, 0.145),
        new THREE.Vector3(side * 0.012, -0.45, 0.095)
      ]);
      const cyanMesh = new THREE.Mesh(
        new THREE.TubeGeometry(cyanStripCurve, 24, 0.013, 12, false),
        cyanGlowMat
      );
      pivot.add(cyanMesh);

      return pivot;
    };

    const armLeftPivot = createFlipperArm(-1);
    const armRightPivot = createFlipperArm(1);
    armLeftPivot.rotation.z = -0.42;
    armRightPivot.rotation.z = 0.42;
    bodyGroup.add(armLeftPivot);
    bodyGroup.add(armRightPivot);

    // --- E. CABEZA GRANDE DE GATO/PUMA (~40% ALTURA TOTAL) CON VISOR ANCHO ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.69, 0.01);
    bodyGroup.add(headGroup);

    // Radios del elipsoide ancho del visor felino
    const rx = 0.435;
    const ry = 0.355;
    const rz = 0.355;

    // Función auxiliar para proyectar cualquier coordenada (x, y) justo sobre el visor curvo frontal
    const visorSurfaceZ = (x: number, y: number, offset = 0.005) => {
      const inner = Math.max(0.08, 1 - (x / rx) ** 2 - (y / ry) ** 2);
      return rz * Math.sqrt(inner) + offset;
    };

    // Visor frontal negro piano brillante (ancho, ligeramente ovalado)
    const headVisorGeo = new THREE.SphereGeometry(1.0, 64, 64);
    const headVisorMesh = new THREE.Mesh(headVisorGeo, obsidianVisorMat);
    headVisorMesh.scale.set(rx, ry, rz);
    headVisorMesh.castShadow = !isMobile;
    headGroup.add(headVisorMesh);

    // Carcasa blanca perlada posterior que enmarca el visor negro (efecto casco felino de la referencia)
    const headHoodGeo = new THREE.SphereGeometry(1.0, 64, 64);
    const headHoodMesh = new THREE.Mesh(headHoodGeo, pearlWhiteMat);
    headHoodMesh.scale.set(rx * 1.03, ry * 1.035, rz * 0.99);
    headHoodMesh.position.set(0, 0.012, -0.042);
    headGroup.add(headHoodMesh);

    // Vidrio Fresnel sutil sobre el visor negro
    const glassUniforms = {
      color: { value: new THREE.Color(0x38e8ff) },
      power: { value: 3.6 },
      intensity: { value: 0.52 }
    };
    const glassMat = new THREE.ShaderMaterial({
      uniforms: glassUniforms,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float power;
        uniform float intensity;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = 1.0 - max(dot(viewDir, normal), 0.0);
          fresnel = pow(fresnel, power);
          gl_FragColor = vec4(color, fresnel * intensity);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const glassMesh = new THREE.Mesh(new THREE.SphereGeometry(1.0, 64, 64), glassMat);
    glassMesh.scale.set(rx + 0.005, ry + 0.005, rz + 0.005);
    headGroup.add(glassMesh);

    // --- F. OREJAS TRIANGULARES GRANDES E INTEGRADAS (BLANCO + ORO + CIRCUITOS CIAN) ---
    const createPumaEar = (side: -1 | 1) => {
      const earPivot = new THREE.Group();
      // Base apoyada sobre la corona exterior de la cabeza para visibilidad completa de marco dorado y circuitos
      earPivot.position.set(side * 0.265, 0.245, 0.018);
      earPivot.rotation.z = side * -0.44;
      earPivot.rotation.y = side * 0.12;

      // Carcasa exterior blanca redondeada
      const outerShape = new THREE.Shape();
      outerShape.moveTo(-0.14, -0.04);
      outerShape.quadraticCurveTo(-0.125, 0.13, -0.028, 0.275);
      outerShape.quadraticCurveTo(0, 0.31, 0.028, 0.275);
      outerShape.quadraticCurveTo(0.125, 0.13, 0.14, -0.04);
      outerShape.quadraticCurveTo(0, -0.06, -0.14, -0.04);

      const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.026,
        bevelThickness: 0.026
      });
      outerGeo.translate(0, 0, -0.022);
      const outerMesh = new THREE.Mesh(outerGeo, pearlWhiteMat);
      outerMesh.castShadow = !isMobile;
      earPivot.add(outerMesh);

      // Marco dorado interior grueso
      const goldFrameShape = new THREE.Shape();
      goldFrameShape.moveTo(-0.105, 0.0);
      goldFrameShape.quadraticCurveTo(-0.09, 0.115, -0.018, 0.225);
      goldFrameShape.quadraticCurveTo(0, 0.25, 0.018, 0.225);
      goldFrameShape.quadraticCurveTo(0.09, 0.115, 0.105, 0.0);
      goldFrameShape.closePath();

      const goldGeo = new THREE.ExtrudeGeometry(goldFrameShape, {
        depth: 0.022,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.008,
        bevelThickness: 0.008
      });
      const goldMesh = new THREE.Mesh(goldGeo, goldMetalMat);
      goldMesh.position.set(0, 0, 0.028);
      earPivot.add(goldMesh);

      // Cavidad negra interior
      const innerShape = new THREE.Shape();
      innerShape.moveTo(-0.082, 0.01);
      innerShape.quadraticCurveTo(-0.068, 0.10, -0.012, 0.19);
      innerShape.quadraticCurveTo(0, 0.21, 0.012, 0.19);
      innerShape.quadraticCurveTo(0.068, 0.10, 0.082, 0.01);
      innerShape.closePath();

      const innerGeo = new THREE.ExtrudeGeometry(innerShape, { depth: 0.012, bevelEnabled: false });
      const innerMesh = new THREE.Mesh(innerGeo, obsidianVisorMat);
      innerMesh.position.set(0, 0, 0.044);
      earPivot.add(innerMesh);

      // Circuitos luminosos cian dentro de la oreja usando TubeGeometry (nítidos en cualquier pantalla!)
      const addCircuitTube = (pts: THREE.Vector3[]) => {
        const c = new THREE.CatmullRomCurve3(pts);
        earPivot.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.0048, 8, false), cyanGlowMat));
      };
      addCircuitTube([
        new THREE.Vector3(-0.062, 0.022, 0.058),
        new THREE.Vector3(0, 0.185, 0.058),
        new THREE.Vector3(0.062, 0.022, 0.058),
        new THREE.Vector3(-0.062, 0.022, 0.058)
      ]);
      addCircuitTube([
        new THREE.Vector3(-0.038, 0.088, 0.058),
        new THREE.Vector3(0.038, 0.088, 0.058)
      ]);
      addCircuitTube([
        new THREE.Vector3(0, 0.022, 0.058),
        new THREE.Vector3(0, 0.185, 0.058)
      ]);

      return earPivot;
    };

    const earLeft = createPumaEar(-1);
    const earRight = createPumaEar(1);
    headGroup.add(earLeft);
    headGroup.add(earRight);

    // --- G. ROSTRO DIGITAL FELINO GRANDE Y EXPRESIVO EN EL VISOR ---
    const { topPath, bottomPath } = createEyePaths();
    const topEyeGeo = new THREE.TubeGeometry(topPath, 20, 0.0068, 10, false);
    const bottomEyeGeo = new THREE.TubeGeometry(bottomPath, 20, 0.0068, 10, false);
    const heartEyeGeo = new THREE.TubeGeometry(sharedHeartCurve, 64, 0.0062, 10, true);

    // Ojo feliz grueso y curvo (◠) como en la imagen objetivo
    const happyCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.056, -0.015, -0.006),
      new THREE.Vector3(0, 0.052, 0.005),
      new THREE.Vector3(0.056, -0.015, -0.006)
    );
    const happyEyeGeo = new THREE.TubeGeometry(happyCurve, 28, 0.0105, 12, false);

    // Ojo simpático confuso/triste (︵)
    const confusedCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.048, 0.016, -0.004),
      new THREE.Vector3(0, -0.030, 0.004),
      new THREE.Vector3(0.048, 0.016, -0.004)
    );
    const confusedEyeGeo = new THREE.TubeGeometry(confusedCurve, 24, 0.0085, 10, false);

    // Ojo concentrado (- -)
    const focusedCurve = new THREE.LineCurve3(
      new THREE.Vector3(-0.048, 0, 0),
      new THREE.Vector3(0.048, 0, 0)
    );
    const focusedEyeGeo = new THREE.TubeGeometry(focusedCurve, 12, 0.009, 10, false);

    const createFelineEye = (xPos: number, yRot: number) => {
      const eyeRoot = new THREE.Group();
      const yPos = 0.018;
      eyeRoot.position.set(xPos, yPos, visorSurfaceZ(xPos, yPos, 0.006));
      eyeRoot.rotation.set(0, yRot, 0);

      const normalGroup = new THREE.Group();
      normalGroup.add(new THREE.Mesh(topEyeGeo, cyanGlowMat));
      normalGroup.add(new THREE.Mesh(bottomEyeGeo, cyanGlowMat));
      eyeRoot.add(normalGroup);

      const happyMesh = new THREE.Mesh(happyEyeGeo, cyanGlowMat);
      happyMesh.visible = false;
      eyeRoot.add(happyMesh);

      const heartMesh = new THREE.Mesh(heartEyeGeo, heartPinkMat);
      heartMesh.visible = false;
      eyeRoot.add(heartMesh);

      const confusedMesh = new THREE.Mesh(confusedEyeGeo, cyanGlowMat);
      confusedMesh.visible = false;
      eyeRoot.add(confusedMesh);

      const focusedMesh = new THREE.Mesh(focusedEyeGeo, cyanGlowMat);
      focusedMesh.visible = false;
      eyeRoot.add(focusedMesh);

      return { eyeRoot, normalGroup, happyMesh, heartMesh, confusedMesh, focusedMesh };
    };

    const eyeLeft = createFelineEye(-0.125, -0.26);
    const eyeRight = createFelineEye(0.125, 0.26);
    headGroup.add(eyeLeft.eyeRoot);
    headGroup.add(eyeRight.eyeRoot);

    // Nariz triangular redondeada + Hocico felino simétrico ("ω") + "o"
    const snoutY = -0.055;
    const snoutGroup = new THREE.Group();
    snoutGroup.position.set(0, snoutY, visorSurfaceZ(0, snoutY, 0.008));
    headGroup.add(snoutGroup);

    const noseShape = new THREE.Shape();
    noseShape.moveTo(-0.022, 0.015);
    noseShape.quadraticCurveTo(0, 0.022, 0.022, 0.015);
    noseShape.quadraticCurveTo(0.009, -0.010, 0, -0.012);
    noseShape.quadraticCurveTo(-0.009, -0.010, -0.022, 0.015);
    const noseGeo = new THREE.ExtrudeGeometry(noseShape, { depth: 0.005, bevelEnabled: false });
    const noseMesh = new THREE.Mesh(noseGeo, cyanGlowMat);
    noseMesh.position.set(0, 0.012, 0);
    snoutGroup.add(noseMesh);

    const mouthWGroup = new THREE.Group();
    const leftMouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.052, -0.005, -0.007),
      new THREE.Vector3(-0.026, -0.034, 0.001),
      new THREE.Vector3(0, -0.004, 0.003)
    );
    const rightMouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, -0.004, 0.003),
      new THREE.Vector3(0.026, -0.034, 0.001),
      new THREE.Vector3(0.052, -0.005, -0.007)
    );
    const mouthLeftGeo = new THREE.TubeGeometry(leftMouthCurve, 20, 0.0068, 10, false);
    const mouthRightGeo = new THREE.TubeGeometry(rightMouthCurve, 20, 0.0068, 10, false);
    mouthWGroup.add(new THREE.Mesh(mouthLeftGeo, cyanGlowMat));
    mouthWGroup.add(new THREE.Mesh(mouthRightGeo, cyanGlowMat));
    snoutGroup.add(mouthWGroup);

    const mouthOGeo = new THREE.TorusGeometry(0.018, 0.0058, 12, 24);
    const mouthOMesh = new THREE.Mesh(mouthOGeo, cyanGlowMat);
    mouthOMesh.position.set(0, -0.022, -0.001);
    mouthOMesh.visible = false;
    snoutGroup.add(mouthOMesh);

    // Bigotes luminosos cian (3 por cada lado, proyectados exactamente sobre la curvatura del visor)
    const createWhiskers = (side: -1 | 1) => {
      const wGroup = new THREE.Group();
      const startX = side * 0.165;
      const startY = -0.042;

      const angles = [0.22, 0.0, -0.22];
      angles.forEach((ang, idx) => {
        const len = idx === 1 ? 0.115 : 0.095;
        const y0 = startY + (1 - idx) * 0.024;
        const x0 = startX;
        const x1 = x0 + side * (len * 0.5);
        const y1 = y0 + Math.sin(ang) * 0.020;
        const x2 = x0 + side * len;
        const y2 = y0 + Math.sin(ang) * 0.042;

        const wCurve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(x0, y0, visorSurfaceZ(x0, y0, 0.007)),
          new THREE.Vector3(x1, y1, visorSurfaceZ(x1, y1, 0.007)),
          new THREE.Vector3(x2, y2, visorSurfaceZ(x2, y2, 0.007))
        );
        const wGeo = new THREE.TubeGeometry(wCurve, 14, 0.0064, 8, false);
        wGroup.add(new THREE.Mesh(wGeo, cyanGlowMat));
      });
      return wGroup;
    };

    const whiskersLeft = createWhiskers(-1);
    const whiskersRight = createWhiskers(1);
    headGroup.add(whiskersLeft);
    headGroup.add(whiskersRight);

    // Detalles de interfaz digital (pequeños bloques HUD en la esquina superior izquierda del visor)
    const hudGroup = new THREE.Group();
    const hudSegGeo = new THREE.BoxGeometry(0.022, 0.010, 0.004);
    const hudCoords = [
      { x: -0.255, y: 0.125, rz: 1.05 },
      { x: -0.235, y: 0.155, rz: 0.78 },
      { x: -0.205, y: 0.180, rz: 0.45 },
      { x: -0.172, y: 0.196, rz: 0.20 },
      { x: -0.138, y: 0.204, rz: 0.05 }
    ];
    hudCoords.forEach((hc) => {
      const seg = new THREE.Mesh(hudSegGeo, cyanSoftMat);
      seg.position.set(hc.x, hc.y, visorSurfaceZ(hc.x, hc.y, 0.004));
      seg.rotation.y = hc.x * 1.4;
      seg.rotation.x = -hc.y * 1.5;
      seg.rotation.z = hc.rz;
      hudGroup.add(seg);
    });
    headGroup.add(hudGroup);

    // --- H. PARTÍCULAS SUTILES DE ENERGÍA Y ÓRBITA DORADA ---
    const sparkGroup = new THREE.Group();
    robotRoot.add(sparkGroup);
    const sparkGeo = new THREE.SphereGeometry(0.013, 12, 12);
    const sparkGoldMat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
      transparent: true,
      opacity: 0.85
    });
    const sparkCyanMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.75
    });

    interface SparkItem {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      heightOffset: number;
      bobSpeed: number;
    }

    const sparks: SparkItem[] = [];
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(sparkGeo, i % 3 === 0 ? sparkCyanMat : sparkGoldMat);
      sparkGroup.add(mesh);
      sparks.push({
        mesh,
        radius: 0.68 + (i % 3) * 0.14,
        speed: (i % 2 === 0 ? 1 : -1) * (0.60 + (i % 3) * 0.22),
        phase: (i / 12) * Math.PI * 2,
        heightOffset: -0.30 + (i % 5) * 0.26,
        bobSpeed: 1.4 + (i % 3) * 0.35
      });
    }

    // 5. EVENTOS DE INTERACCIÓN
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    let targetScrollFraction = 0;
    let currentScrollFraction = 0;

    let isLoved = false;
    let loveTimer: ReturnType<typeof setTimeout> | null = null;
    let tapBurst = 0;

    const handleGlobalPointerMove = (e: MouseEvent | PointerEvent) => {
      if (isMobile) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handlePointerDown = () => {
      isLoved = true;
      tapBurst = 1.0;
      setGreetingVisible(true);
      if (loveTimer) clearTimeout(loveTimer);
      loveTimer = setTimeout(() => {
        isLoved = false;
        setGreetingVisible(false);
      }, 3200);
    };

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const heroHeight = container.clientHeight || 700;
      targetScrollFraction = Math.min(Math.max(scrollY / heroHeight, 0), 2.0);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      isMobile = checkIsMobile();
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 6. BUCLE DE VIDA AUTÓNOMA Y EMOCIONES
    const clock = new THREE.Clock();
    const blinkCycle = 3.2;
    const blinkDuration = 0.20;
    let baseBodyRotY = 0;
    let lastEmotionLabel = '';

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const time = clock.getElapsedTime();

      if (tapBurst > 0) {
        tapBurst = Math.max(0, tapBurst - delta * 0.55);
      }

      if (!isMobile) {
        currentPointerX = THREE.MathUtils.lerp(currentPointerX, targetPointerX, 4.5 * delta);
        currentPointerY = THREE.MathUtils.lerp(currentPointerY, targetPointerY, 4.5 * delta);
      } else {
        currentPointerX = 0;
        currentPointerY = 0;
      }
      currentScrollFraction = THREE.MathUtils.lerp(
        currentScrollFraction,
        targetScrollFraction,
        3.5 * delta
      );

      const loopT = time % 18.0;
      let emotion: BotEmotion = 'happy';
      let emotionLabel = 'Feliz y dando la bienvenida';

      let targetPosX = 0;
      let extraFloatY = 0;
      let bodyRotX = 0;
      let bodyRotY = 0;
      let bodyRotZ = 0;
      let spinY = 0;
      let headRotX = 0;
      let headRotY = 0;
      let headRotZ = 0;
      let armLRotZ = -0.42;
      let armRRotZ = 0.42;
      let armLRotX = 0;
      let armRRotX = 0;
      let whiskerFlare = 0;
      let earPerk = 0;
      let forceBlink = false;

      if (loopT < 3.2) {
        // 1. Bienvenida entusiasta (pose emblemática + saludo de aleta)
        emotion = 'happy';
        emotionLabel = '¡Hola! Bienvenido a PUMAKER';
        const env = Math.sin((loopT / 3.2) * Math.PI);
        extraFloatY = Math.abs(Math.sin(loopT * 4.0)) * 0.055;
        headRotY = Math.sin(loopT * 2.6) * 0.20 * env;
        headRotZ = Math.sin(loopT * 2.6) * 0.08 * env;
        headRotX = -0.04 + Math.sin(loopT * 5.2) * 0.06 * env;
        bodyRotY = Math.sin(loopT * 2.6) * 0.09 * env;
        armRRotZ = 0.42 + (1.15 + Math.sin(loopT * 9.5) * 0.32) * env;
        armRRotX = -0.20 * env;
        armLRotZ = -0.44 - Math.sin(loopT * 4.0) * 0.06 * env;
        whiskerFlare = 0.10 * env;
        earPerk = 0.06 * env;
      } else if (loopT < 6.4) {
        // 2. Curioso y observando
        const t = loopT - 3.2;
        const lookWave = Math.sin((t / 3.2) * Math.PI * 2);
        emotion = 'curious';
        emotionLabel = 'Observando con curiosidad';
        headRotY = lookWave * 0.42 + currentPointerX * 0.24;
        headRotZ = lookWave * 0.20;
        headRotX = -0.07 * Math.abs(lookWave) + currentPointerY * 0.14;
        bodyRotY = lookWave * 0.15;
        bodyRotZ = -lookWave * 0.06;
        armLRotZ = -0.46 - Math.max(0, lookWave) * 0.22;
        armRRotZ = 0.46 + Math.max(0, -lookWave) * 0.22;
        earPerk = lookWave * 0.06;
        if ((t > 1.3 && t < 1.46) || (t > 1.56 && t < 1.70)) {
          forceBlink = true;
        }
      } else if (loopT < 9.6) {
        // 3. ¡Emocionado! Aleteo feliz de pingüino
        const t = loopT - 6.4;
        const env = Math.sin((t / 3.2) * Math.PI);
        emotion = 'excited';
        emotionLabel = '¡Emocionado! Aleteo feliz';
        targetPosX = Math.sin(t * 14.0) * 0.05 * env;
        extraFloatY = Math.abs(Math.sin(t * 9.0)) * 0.085 * env;
        bodyRotZ = Math.sin(t * 16.0) * 0.12 * env;
        headRotZ = -Math.sin(t * 16.0 + 0.4) * 0.15 * env;
        headRotY = Math.sin(t * 8.0) * 0.16 * env;
        const flap = (0.48 + Math.sin(t * 15.5) * 0.42) * env;
        armLRotZ = -0.42 - flap;
        armRRotZ = 0.42 + flap;
        whiskerFlare = 0.15 * env;
        earPerk = Math.abs(Math.sin(t * 11.0)) * 0.10 * env;
      } else if (loopT < 12.6) {
        // 4. Concentrado / Pensando
        const t = loopT - 9.6;
        const env = Math.sin((t / 3.0) * Math.PI);
        emotion = 'thinking';
        emotionLabel = 'Concentrado · Ideando proyectos';
        headRotX = 0.10 * env;
        headRotY = -0.18 * env;
        headRotZ = -0.13 * env;
        bodyRotY = -0.09 * env;
        armRRotZ = 0.42 + 0.52 * env;
        armRRotX = -0.45 * env;
      } else if (loopT < 15.6) {
        // 5. Modo Amor & Giro 360°
        const t = loopT - 12.6;
        const u = t / 3.0;
        const smoothU = u * u * (3 - 2 * u);
        emotion = 'love';
        emotionLabel = '¡Entusiasmado por crear!';
        spinY = smoothU * Math.PI * 2;
        extraFloatY = Math.sin(u * Math.PI) * 0.11;
        headRotX = -0.08 * Math.sin(u * Math.PI);
        armLRotZ = -0.42 - 0.72 * Math.sin(u * Math.PI);
        armRRotZ = 0.42 + 0.72 * Math.sin(u * Math.PI);
        whiskerFlare = 0.14 * Math.sin(u * Math.PI);
      } else {
        // 6. Confusión simpática -> Guiño
        const t = loopT - 15.6;
        if (t < 1.2) {
          const env = Math.sin((t / 1.2) * Math.PI);
          emotion = 'confused';
          emotionLabel = '¿Qué vamos a fabricar hoy?';
          headRotZ = 0.22 * env;
          headRotY = 0.14 * env;
          armLRotZ = -0.42 - 0.25 * env;
          earPerk = -0.06 * env;
        } else {
          const t2 = t - 1.2;
          const env = Math.sin((t2 / 1.2) * Math.PI);
          emotion = 'wink';
          emotionLabel = '¡Listo para crear juntos!';
          headRotZ = -0.15 * env;
          headRotY = -0.16 * env;
          extraFloatY = Math.abs(Math.sin(t2 * 4.8)) * 0.04 * env;
          armRRotZ = 0.42 + 0.45 * env;
        }
      }

      if (isLoved) {
        emotion = 'love';
        emotionLabel = '¡PUMA BOT te saluda con cariño!';
      }

      if (emotionLabel !== lastEmotionLabel) {
        lastEmotionLabel = emotionLabel;
        onEmotionRef.current?.(emotionLabel);
      }

      const tapEnv = tapBurst > 0 ? Math.sin(tapBurst * Math.PI) : 0;
      const tapFlap = tapBurst > 0 ? Math.abs(Math.sin(tapBurst * Math.PI * 5)) * 0.55 * tapBurst : 0;
      const tapHop = tapBurst > 0 ? Math.abs(Math.sin(tapBurst * Math.PI * 3)) * 0.08 * tapBurst : 0;

      const floatY = Math.sin(time * 2.0) * 0.038;
      const currentBaseY = isMobile ? -0.18 : 0.08;
      const currentFloorY = currentBaseY - 0.82;
      const scrollOffsetY = isMobile ? -currentScrollFraction * 0.18 : -currentScrollFraction * 0.28;

      robotRoot.position.x = THREE.MathUtils.lerp(
        robotRoot.position.x,
        targetPosX + (!isMobile ? currentPointerX * 0.16 : 0),
        4.5 * delta
      );
      robotRoot.position.y = currentBaseY + floatY + extraFloatY + tapHop + scrollOffsetY;

      // Halo holográfico cian y sombra en el piso
      shadowPlane.position.set(robotRoot.position.x, currentFloorY, 0);
      cyanRingPlane.position.set(robotRoot.position.x, currentFloorY + 0.006, 0.02);
      cyanFloorTorus.position.set(robotRoot.position.x, currentFloorY + 0.01, 0.02);

      const heightDelta = Math.max(0, robotRoot.position.y - currentBaseY);
      const haloScale = 1.0 + Math.sin(time * 3.0) * 0.045 + heightDelta * 0.25;
      cyanRingPlane.scale.set(haloScale, haloScale, 1);
      cyanFloorTorus.scale.set(haloScale, haloScale, 1);
      cyanRingMat.opacity = 0.82 + Math.sin(time * 3.2) * 0.14 + tapEnv * 0.15;
      shadowMat.opacity = Math.max(0.24, 0.45 - heightDelta * 0.30);

      // Cuerpo y giro 360° limpio
      baseBodyRotY = THREE.MathUtils.lerp(
        baseBodyRotY,
        bodyRotY + (!isMobile ? currentPointerX * 0.16 : 0),
        5.5 * delta
      );
      bodyGroup.rotation.y = baseBodyRotY + spinY;
      bodyGroup.rotation.x = THREE.MathUtils.lerp(
        bodyGroup.rotation.x,
        bodyRotX + (!isMobile ? currentPointerY * 0.08 : 0),
        5.5 * delta
      );
      bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, bodyRotZ, 6.5 * delta);

      // Cabeza y orejas
      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        headRotY + (!isMobile ? currentPointerX * 0.20 : 0),
        7.5 * delta
      );
      headGroup.rotation.x = THREE.MathUtils.lerp(
        headGroup.rotation.x,
        headRotX + (!isMobile ? currentPointerY * 0.12 : 0),
        7.5 * delta
      );
      headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, headRotZ, 8.0 * delta);

      earLeft.rotation.z = 0.44 + earPerk + tapEnv * 0.10;
      earRight.rotation.z = -0.44 - earPerk - tapEnv * 0.10;

      // Aletas de pingüino articuladas
      armLeftPivot.rotation.z = THREE.MathUtils.lerp(
        armLeftPivot.rotation.z,
        armLRotZ - tapFlap,
        10.0 * delta
      );
      armRightPivot.rotation.z = THREE.MathUtils.lerp(
        armRightPivot.rotation.z,
        armRRotZ + tapFlap,
        10.0 * delta
      );
      armLeftPivot.rotation.x = THREE.MathUtils.lerp(armLeftPivot.rotation.x, armLRotX, 8.0 * delta);
      armRightPivot.rotation.x = THREE.MathUtils.lerp(armRightPivot.rotation.x, armRRotX, 8.0 * delta);

      // Bigotes y boca
      whiskersLeft.rotation.z = -whiskerFlare - tapEnv * 0.12;
      whiskersRight.rotation.z = whiskerFlare + tapEnv * 0.12;

      const showW = emotion === 'happy' || emotion === 'excited' || emotion === 'love' || emotion === 'wink';
      const showO = emotion === 'curious' || emotion === 'confused';
      mouthWGroup.visible = showW;
      mouthOMesh.visible = showO;

      // Ojos según emoción
      const cycle = time % blinkCycle;
      let eyeScaleY = 1.0;
      if (forceBlink) {
        eyeScaleY = 0.08;
      } else if (cycle < blinkDuration) {
        eyeScaleY = Math.max(0.06, 1.0 - Math.sin((cycle / blinkDuration) * Math.PI));
      }

      const setEyeVisibility = (
        eye: typeof eyeLeft,
        mode: 'normal' | 'happy' | 'heart' | 'confused' | 'focused'
      ) => {
        eye.normalGroup.visible = mode === 'normal';
        eye.happyMesh.visible = mode === 'happy';
        eye.heartMesh.visible = mode === 'heart';
        eye.confusedMesh.visible = mode === 'confused';
        eye.focusedMesh.visible = mode === 'focused';
      };

      if (emotion === 'love') {
        setEyeVisibility(eyeLeft, 'heart');
        setEyeVisibility(eyeRight, 'heart');
        const beat = 1.0 + Math.sin(time * 8.5) * 0.12;
        eyeLeft.eyeRoot.scale.setScalar(beat);
        eyeRight.eyeRoot.scale.setScalar(beat);
      } else if (emotion === 'happy' || emotion === 'excited') {
        setEyeVisibility(eyeLeft, 'happy');
        setEyeVisibility(eyeRight, 'happy');
        const pulse = emotion === 'excited' ? 1.05 + Math.sin(time * 10.0) * 0.06 : 1.02;
        eyeLeft.eyeRoot.scale.set(pulse, pulse, 1);
        eyeRight.eyeRoot.scale.set(pulse, pulse, 1);
      } else if (emotion === 'wink') {
        setEyeVisibility(eyeLeft, 'normal');
        setEyeVisibility(eyeRight, 'happy');
        eyeLeft.eyeRoot.scale.set(1, 1, 1);
        eyeRight.eyeRoot.scale.set(1.06, 1.06, 1);
      } else if (emotion === 'confused') {
        setEyeVisibility(eyeLeft, 'confused');
        setEyeVisibility(eyeRight, 'confused');
        eyeLeft.eyeRoot.scale.set(1, 1, 1);
        eyeRight.eyeRoot.scale.set(1, 1, 1);
      } else if (emotion === 'thinking') {
        setEyeVisibility(eyeLeft, 'focused');
        setEyeVisibility(eyeRight, 'focused');
        eyeLeft.eyeRoot.scale.set(1, 1, 1);
        eyeRight.eyeRoot.scale.set(1, 1, 1);
      } else {
        setEyeVisibility(eyeLeft, 'normal');
        setEyeVisibility(eyeRight, 'normal');
        eyeLeft.eyeRoot.scale.set(1, eyeScaleY, 1);
        eyeRight.eyeRoot.scale.set(1, eyeScaleY, 1);
      }

      // Pulso sutil de interfaz HUD en esquina del visor
      hudGroup.children.forEach((seg, idx) => {
        const pulse = 0.85 + Math.sin(time * 4.5 + idx * 0.5) * 0.18;
        seg.scale.setScalar(pulse);
      });

      // Partículas de energía sutiles
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        const ang = sp.phase + time * sp.speed;
        sp.mesh.position.set(
          Math.cos(ang) * sp.radius,
          sp.heightOffset + Math.sin(time * sp.bobSpeed + sp.phase) * 0.14,
          Math.sin(ang) * (sp.radius * 0.55)
        );
        const sScale = 0.72 + Math.sin(time * 4.5 + sp.phase) * 0.30 + tapEnv * 0.35;
        sp.mesh.scale.setScalar(Math.max(0.15, sScale));
      }

      if (!isMobile) {
        camera.position.y = 0.14 - currentScrollFraction * 0.18;
        camera.position.z = 5.15 + currentScrollFraction * 0.28;
        camera.lookAt(robotRoot.position.x * 0.12, 0.06 + scrollOffsetY * 0.2, 0);
      } else {
        camera.position.set(0, 0.10, 5.55);
        camera.lookAt(0, 0.04, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      container.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      observer.disconnect();
      if (loveTimer) clearTimeout(loveTimer);

      pearlTex.dispose();
      shadowTex.dispose();
      cyanRingTex.dispose();
      topEyeGeo.dispose();
      bottomEyeGeo.dispose();
      heartEyeGeo.dispose();
      happyEyeGeo.dispose();
      confusedEyeGeo.dispose();
      focusedEyeGeo.dispose();
      mainPadGeo.dispose();
      toeGeo.dispose();
      torsoGeo.dispose();
      headVisorGeo.dispose();
      headHoodGeo.dispose();
      mouthLeftGeo.dispose();
      mouthRightGeo.dispose();
      mouthOGeo.dispose();
      hudSegGeo.dispose();
      sparkGeo.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-3xl p-6 text-center">
        <h4 className="font-bold text-slate-800 text-sm">PUMA BOT · PUMAKER UNAM</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          Activa WebGL en tu navegador para interactuar con la mascota 3D.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full cursor-pointer select-none touch-pan-y"
      title="Toca a PUMA BOT para interactuar"
    >
      {greetingVisible && (
        <div className="absolute top-2 sm:top-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full border border-amber-300 shadow-xl text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2 animate-bounce pointer-events-none z-30 whitespace-nowrap">
          <span>¡Hola! Soy PUMA BOT · ¡Vamos a crear juntos!</span>
        </div>
      )}
    </div>
  );
};
