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
    return optionalTarget.set(x * 0.0021, (y + 6) * 0.0021, 0);
  }
}

const sharedHeartCurve = new HeartCurve();

function createEyePaths() {
  const w = 0.028;
  const h = 0.036;
  const r = 0.02;
  const g = 0.004;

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

// Textura de sombra suave + halo cian de flotación para el piso
function createFloorShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 10, center, center, center);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.36)');
    grad.addColorStop(0.28, 'rgba(14, 165, 233, 0.22)');
    grad.addColorStop(0.55, 'rgba(30, 41, 59, 0.12)');
    grad.addColorStop(0.85, 'rgba(0, 229, 255, 0.04)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Halo cian luminoso debajo del PUMA BOT
function createCyanRingTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, size * 0.18, c, c, size * 0.42);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0)');
    grad.addColorStop(0.32, 'rgba(0, 229, 255, 0.25)');
    grad.addColorStop(0.46, 'rgba(56, 238, 255, 0.92)');
    grad.addColorStop(0.54, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.62, 'rgba(0, 229, 255, 0.85)');
    grad.addColorStop(0.78, 'rgba(0, 229, 255, 0.18)');
    grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Textura perlada satinada blanca limpia con sutil microporo de estudio
function createPearlCeramicTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#fcfdff';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2000; i++) {
      const rx = Math.random() * size;
      const ry = Math.random() * size;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(226, 232, 240, 0.35)' : 'rgba(255, 255, 255, 0.7)';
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
    camera.position.set(0, 0.16, 5.15);
    camera.lookAt(0, 0.04, 0);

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
      isMobile ? Math.min(window.devicePixelRatio, 1.4) : Math.min(window.devicePixelRatio, 2)
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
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

    // 2. Iluminación de Estudio Cinematográfica
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffcf2, 1.75);
    keyLight.position.set(3.4, 5.2, 4.4);
    keyLight.castShadow = !isMobile;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef6ff, 0.95);
    fillLight.position.set(-4.0, 2.2, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfff5db, 0.9);
    rimLight.position.set(0, 3.0, -4.2);
    scene.add(rimLight);

    // Luz suave cian inferior para el halo bajo el cuerpo del bot
    const underCyanLight = new THREE.PointLight(0x00e5ff, 0.75, 2.2);
    underCyanLight.position.set(0, -0.85, 0.25);
    scene.add(underCyanLight);

    // 3. Piso: Sombra suave + Halo cian luminoso
    const floorY = isMobile ? -1.48 : -1.24;

    const shadowTex = createFloorShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    });
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, floorY, 0);
    scene.add(shadowPlane);

    const cyanRingTex = createCyanRingTexture();
    const cyanRingMat = new THREE.MeshBasicMaterial({
      map: cyanRingTex,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const cyanRingMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.38), cyanRingMat);
    cyanRingMesh.rotation.x = -Math.PI / 2;
    cyanRingMesh.position.set(0, floorY + 0.008, 0.04);
    scene.add(cyanRingMesh);

    // 4. CONSTRUCCIÓN 3D DE PUMA BOT V2 (FIEL A LA IMAGEN DE REFERENCIA)
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    const pearlTex = createPearlCeramicTexture();

    // Materiales PBR
    const pearlWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pearlTex,
      roughness: 0.24,
      metalness: 0.06
    });

    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xe3ac32,
      roughness: 0.18,
      metalness: 0.88
    });

    const obsidianHeadMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b101b,
      roughness: 0.12,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });

    const cyanGlowMat = new THREE.MeshBasicMaterial({
      color: 0x16ebff,
      toneMapped: false
    });

    const cyanSoftMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.85,
      toneMapped: false
    });

    const heartPinkMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      toneMapped: false
    });

    // --- A. GRUPO TORSO (OVOID / CAPSULE PERFIL ORGÁNICO) ---
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.18, 0);
    robotRoot.add(bodyGroup);

    // Perfil Lathe suave: base redondeada inferior → cintura ancha → hombros suaves → cuello
    const torsoRadiusAtT = (t: number) => {
      const angle = t * Math.PI;
      const baseR = Math.sin(angle);
      const fullness = 0.28 + 0.16 * Math.sin(t * Math.PI * 0.85);
      return Math.max(0.001, baseR * fullness * (0.88 + 0.14 * t));
    };

    const torsoProfile: THREE.Vector2[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (abajo) -> 1 (arriba cuello)
      const y = -0.48 + t * 0.90;
      torsoProfile.push(new THREE.Vector2(torsoRadiusAtT(t), y));
    }
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 64);
    const torsoMesh = new THREE.Mesh(torsoGeo, pearlWhiteMat);
    torsoMesh.castShadow = !isMobile;
    torsoMesh.receiveShadow = !isMobile;
    bodyGroup.add(torsoMesh);

    // Luz cian sutil en el polo inferior del torso (propulsor/levitación)
    const bottomThrusterMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.012, 16, 48),
      cyanGlowMat
    );
    bottomThrusterMesh.rotation.x = Math.PI / 2;
    bottomThrusterMesh.position.set(0, -0.455, 0);
    bodyGroup.add(bottomThrusterMesh);

    // Anillo dorado metálico del cuello + cuello blanco superior
    const neckCollarMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.255, 0.028, 28, 64),
      goldMetalMat
    );
    neckCollarMesh.rotation.x = Math.PI / 2;
    neckCollarMesh.position.set(0, 0.365, 0);
    neckCollarMesh.castShadow = !isMobile;
    bodyGroup.add(neckCollarMesh);

    const upperNeckRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.252, 0.022, 24, 64),
      pearlWhiteMat
    );
    upperNeckRim.rotation.x = Math.PI / 2;
    upperNeckRim.position.set(0, 0.415, 0);
    bodyGroup.add(upperNeckRim);

    // --- B. HUELLA DE PUMA DORADA EN EL PECHO (3D RELIEVE METÁLICO FLUSH) ---
    const pawY = 0.15;
    const pawT = (pawY + 0.48) / 0.90;
    const pawZ = torsoRadiusAtT(pawT) + 0.002;
    const pawGroup = new THREE.Group();
    pawGroup.position.set(0, pawY, pawZ);
    pawGroup.rotation.x = -0.32; // Sigue exactamente la inclinación del pecho superior
    bodyGroup.add(pawGroup);

    // Almohadilla principal de la huella
    const mainPadShape = new THREE.Shape();
    mainPadShape.moveTo(0, -0.024);
    mainPadShape.bezierCurveTo(-0.038, -0.032, -0.044, -0.005, -0.022, 0.016);
    mainPadShape.bezierCurveTo(-0.008, 0.028, 0.008, 0.028, 0.022, 0.016);
    mainPadShape.bezierCurveTo(0.044, -0.005, 0.038, -0.032, 0, -0.024);

    const mainPadGeo = new THREE.ExtrudeGeometry(mainPadShape, {
      depth: 0.010,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.004,
      bevelThickness: 0.004
    });
    const mainPadMesh = new THREE.Mesh(mainPadGeo, goldMetalMat);
    pawGroup.add(mainPadMesh);

    // 4 deditos superiores de la huella de puma
    const toePositions = [
      { x: -0.040, y: 0.022, rz: 0.42 },
      { x: -0.015, y: 0.040, rz: 0.14 },
      { x: 0.015, y: 0.040, rz: -0.14 },
      { x: 0.040, y: 0.022, rz: -0.42 }
    ];
    const toeGeo = new THREE.SphereGeometry(0.0115, 20, 20);
    toePositions.forEach((tp) => {
      const toe = new THREE.Mesh(toeGeo, goldMetalMat);
      toe.position.set(tp.x, tp.y, 0.005);
      toe.scale.set(0.82, 1.18, 0.55);
      toe.rotation.z = tp.rz;
      pawGroup.add(toe);
    });

    // --- C. TIRAS LED CIAN EN COSTADOS DEL TORSO (SIGUIENDO CURVA EXACTA) ---
    const createTorsoLightStrip = (side: -1 | 1) => {
      const pts: THREE.Vector3[] = [];
      const stripAngle = 0.68; // ~39 grados al frente-lateral
      for (const yVal of [0.02, -0.09, -0.20, -0.29]) {
        const tVal = (yVal + 0.48) / 0.90;
        const rSurf = torsoRadiusAtT(tVal) + 0.002;
        pts.push(
          new THREE.Vector3(
            side * rSurf * Math.sin(stripAngle),
            yVal,
            rSurf * Math.cos(stripAngle)
          )
        );
      }
      const stripCurve = new THREE.CatmullRomCurve3(pts);
      const stripGeo = new THREE.TubeGeometry(stripCurve, 20, 0.008, 10, false);
      return new THREE.Mesh(stripGeo, cyanGlowMat);
    };
    bodyGroup.add(createTorsoLightStrip(-1));
    bodyGroup.add(createTorsoLightStrip(1));

    // --- D. BRAZOS ARTICULADOS TIPO ALETAS DE PINGÜINO ---
    const createFlipperArm = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.295, 0.22, 0.02);

      // Cuerpo orgánico de la aleta (apuntando hacia abajo desde el pivote)
      const armProfile: THREE.Vector2[] = [];
      const aSteps = 22;
      for (let i = 0; i <= aSteps; i++) {
        const t = i / aSteps; // 0 (punta inferior) -> 1 (hombro)
        const y = -0.46 + t * 0.46;
        // Forma gota redondeada: estrecha en punta, ancha a media altura
        const r = Math.max(0.002, Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.095 + 0.018 * t);
        armProfile.push(new THREE.Vector2(r, y));
      }
      const armGeo = new THREE.LatheGeometry(armProfile, 36);
      const armShell = new THREE.Mesh(armGeo, pearlWhiteMat);
      // Achatado lateralmente como aleta orgánica
      armShell.scale.set(0.75, 1.0, 1.15);
      armShell.castShadow = !isMobile;
      pivot.add(armShell);

      // Borde interno metálico dorado de la aleta
      const goldTrimCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * -0.045, -0.05, 0.055),
        new THREE.Vector3(side * -0.068, -0.22, 0.048),
        new THREE.Vector3(side * -0.035, -0.41, 0.02)
      ]);
      const goldTrim = new THREE.Mesh(
        new THREE.TubeGeometry(goldTrimCurve, 24, 0.015, 12, false),
        goldMetalMat
      );
      pivot.add(goldTrim);

      // Tira luminosa LED cian en el borde frontal-externo de la aleta
      const cyanTrimCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.025, -0.09, 0.088),
        new THREE.Vector3(side * 0.045, -0.23, 0.082),
        new THREE.Vector3(side * 0.028, -0.37, 0.045)
      ]);
      const cyanTrim = new THREE.Mesh(
        new THREE.TubeGeometry(cyanTrimCurve, 24, 0.0095, 10, false),
        cyanGlowMat
      );
      pivot.add(cyanTrim);

      return pivot;
    };

    const armLeftPivot = createFlipperArm(-1);
    const armRightPivot = createFlipperArm(1);
    armLeftPivot.rotation.z = -0.34;
    armRightPivot.rotation.z = 0.34;
    bodyGroup.add(armLeftPivot);
    bodyGroup.add(armRightPivot);

    // --- E. CABEZA ESFÉRICA NEGRA BRILLANTE CON VISOR FRESNEL ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.65, 0.01);
    bodyGroup.add(headGroup);

    const headRadius = 0.315;
    const headMesh = new THREE.Mesh(
      new THREE.SphereGeometry(headRadius, 64, 64),
      obsidianHeadMat
    );
    headMesh.castShadow = !isMobile;
    headGroup.add(headMesh);

    // Visor Fresnel sutil de cristal
    const glassUniforms = {
      color: { value: new THREE.Color(0x38e8ff) },
      power: { value: 3.9 },
      intensity: { value: 0.65 }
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
    const glassMesh = new THREE.Mesh(
      new THREE.SphereGeometry(headRadius + 0.005, 64, 64),
      glassMat
    );
    headGroup.add(glassMesh);

    // --- F. OREJAS TRIANGULARES DE PUMA CON MARCO DORADO Y RETÍCULA CIAN ---
    const createPumaEar = (side: -1 | 1) => {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.21, 0.22, -0.02);
      earPivot.rotation.z = side * -0.44;
      earPivot.rotation.y = side * 0.16;

      // Carcasa exterior blanca redondeada
      const outerShape = new THREE.Shape();
      outerShape.moveTo(-0.115, 0);
      outerShape.quadraticCurveTo(-0.105, 0.11, -0.025, 0.21);
      outerShape.quadraticCurveTo(0, 0.24, 0.025, 0.21);
      outerShape.quadraticCurveTo(0.105, 0.11, 0.115, 0);
      outerShape.quadraticCurveTo(0, -0.02, -0.115, 0);

      const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.022,
        bevelThickness: 0.022
      });
      outerGeo.center();
      const outerMesh = new THREE.Mesh(outerGeo, pearlWhiteMat);
      outerMesh.castShadow = !isMobile;
      earPivot.add(outerMesh);

      // Marco interno dorado
      const goldFrameShape = new THREE.Shape();
      goldFrameShape.moveTo(-0.088, -0.005);
      goldFrameShape.quadraticCurveTo(-0.075, 0.09, -0.016, 0.175);
      goldFrameShape.quadraticCurveTo(0, 0.195, 0.016, 0.175);
      goldFrameShape.quadraticCurveTo(0.075, 0.09, 0.088, -0.005);
      goldFrameShape.closePath();

      const goldGeo = new THREE.ExtrudeGeometry(goldFrameShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.008,
        bevelThickness: 0.008
      });
      goldGeo.center();
      const goldFrameMesh = new THREE.Mesh(goldGeo, goldMetalMat);
      goldFrameMesh.position.set(0, -0.005, 0.022);
      earPivot.add(goldFrameMesh);

      // Cavidad negra interior + retícula cian brillante
      const innerShape = new THREE.Shape();
      innerShape.moveTo(-0.070, -0.01);
      innerShape.quadraticCurveTo(-0.058, 0.075, -0.010, 0.145);
      innerShape.quadraticCurveTo(0, 0.16, 0.010, 0.145);
      innerShape.quadraticCurveTo(0.058, 0.075, 0.070, -0.01);
      innerShape.closePath();

      const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
        depth: 0.012,
        bevelEnabled: false
      });
      innerGeo.center();
      const innerMesh = new THREE.Mesh(innerGeo, obsidianHeadMat);
      innerMesh.position.set(0, -0.008, 0.032);
      earPivot.add(innerMesh);

      // Retícula triangular cian dentro de la oreja
      const gridPoints = [
        new THREE.Vector3(-0.05, -0.06, 0.044),
        new THREE.Vector3(0, 0.068, 0.044),
        new THREE.Vector3(0.05, -0.06, 0.044),
        new THREE.Vector3(-0.05, -0.06, 0.044),
        new THREE.Vector3(0.032, -0.005, 0.044),
        new THREE.Vector3(-0.032, -0.005, 0.044),
        new THREE.Vector3(0, -0.06, 0.044),
        new THREE.Vector3(0, 0.068, 0.044)
      ];
      const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPoints);
      const gridLine = new THREE.Line(gridGeo, cyanSoftMat);
      earPivot.add(gridLine);

      return earPivot;
    };

    const earLeft = createPumaEar(-1);
    const earRight = createPumaEar(1);
    headGroup.add(earLeft);
    headGroup.add(earRight);

    // --- G. ROSTRO DIGITAL FELINO: OJOS, NARIZ, HOCICO W, BIGOTES Y HUD ---
    const { topPath, bottomPath } = createEyePaths();
    const topEyeGeo = new THREE.TubeGeometry(topPath, 20, 0.0042, 8, false);
    const bottomEyeGeo = new THREE.TubeGeometry(bottomPath, 20, 0.0042, 8, false);
    const heartEyeGeo = new THREE.TubeGeometry(sharedHeartCurve, 64, 0.004, 8, true);

    // Ojo feliz felino (arco grueso ◠)
    const happyCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.038, -0.012, -0.003),
      new THREE.Vector3(0, 0.036, 0.003),
      new THREE.Vector3(0.038, -0.012, -0.003)
    );
    const happyEyeGeo = new THREE.TubeGeometry(happyCurve, 28, 0.0058, 10, false);

    // Ojo simpático confuso/triste (arco invertido suave ︵)
    const confusedCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.034, 0.012, -0.003),
      new THREE.Vector3(0, -0.022, 0.003),
      new THREE.Vector3(0.034, 0.012, -0.003)
    );
    const confusedEyeGeo = new THREE.TubeGeometry(confusedCurve, 24, 0.005, 10, false);

    // Ojo concentrado (- -)
    const focusedCurve = new THREE.LineCurve3(
      new THREE.Vector3(-0.034, 0, 0),
      new THREE.Vector3(0.034, 0, 0)
    );
    const focusedEyeGeo = new THREE.TubeGeometry(focusedCurve, 12, 0.0055, 8, false);

    const createFelineEye = (xPos: number, yRot: number) => {
      const eyeRoot = new THREE.Group();
      eyeRoot.position.set(xPos, -0.005, 0.316);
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

      const focusedMesh = new THREE.Mesh(focusedCurve ? focusedEyeGeo : focusedEyeGeo, cyanGlowMat);
      focusedMesh.visible = false;
      eyeRoot.add(focusedMesh);

      return { eyeRoot, normalGroup, happyMesh, heartMesh, confusedMesh, focusedMesh };
    };

    const eyeLeft = createFelineEye(-0.082, -0.24);
    const eyeRight = createFelineEye(0.082, 0.24);
    headGroup.add(eyeLeft.eyeRoot);
    headGroup.add(eyeRight.eyeRoot);

    // Nariz triangular felina + Boca "ω" + Boca "o" sorpresa
    const snoutGroup = new THREE.Group();
    snoutGroup.position.set(0, -0.048, 0.318);
    headGroup.add(snoutGroup);

    const noseShape = new THREE.Shape();
    noseShape.moveTo(-0.015, 0.010);
    noseShape.quadraticCurveTo(0, 0.015, 0.015, 0.010);
    noseShape.quadraticCurveTo(0.005, -0.006, 0, -0.008);
    noseShape.quadraticCurveTo(-0.005, -0.006, -0.015, 0.010);
    const noseGeo = new THREE.ExtrudeGeometry(noseShape, { depth: 0.004, bevelEnabled: false });
    const noseMesh = new THREE.Mesh(noseGeo, cyanGlowMat);
    noseMesh.position.set(0, 0.008, -0.002);
    snoutGroup.add(noseMesh);

    // Hocico / sonrisa "ω"
    const mouthWGroup = new THREE.Group();
    const leftMouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.036, -0.004, -0.005),
      new THREE.Vector3(-0.018, -0.025, 0),
      new THREE.Vector3(0, -0.003, 0.002)
    );
    const rightMouthCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, -0.003, 0.002),
      new THREE.Vector3(0.018, -0.025, 0),
      new THREE.Vector3(0.036, -0.004, -0.005)
    );
    const mouthLeftGeo = new THREE.TubeGeometry(leftMouthCurve, 18, 0.0042, 8, false);
    const mouthRightGeo = new THREE.TubeGeometry(rightMouthCurve, 18, 0.0042, 8, false);
    mouthWGroup.add(new THREE.Mesh(mouthLeftGeo, cyanGlowMat));
    mouthWGroup.add(new THREE.Mesh(mouthRightGeo, cyanGlowMat));
    snoutGroup.add(mouthWGroup);

    // Boquita pequeña "o" para sorpresa / curiosidad
    const mouthOGeo = new THREE.TorusGeometry(0.013, 0.0038, 12, 24);
    const mouthOMesh = new THREE.Mesh(mouthOGeo, cyanGlowMat);
    mouthOMesh.position.set(0, -0.016, -0.001);
    mouthOMesh.visible = false;
    snoutGroup.add(mouthOMesh);

    // Bigotes luminosos cian (3 por mejilla)
    const createWhiskers = (side: -1 | 1) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(side * 0.115, -0.052, 0.285);
      wGroup.rotation.y = side * 0.44;

      const angles = [0.22, 0.0, -0.22];
      angles.forEach((ang, idx) => {
        const len = idx === 1 ? 0.068 : 0.056;
        const wCurve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, idx * -0.012 + 0.012, 0),
          new THREE.Vector3(side * (len * 0.5), idx * -0.012 + 0.012 + Math.sin(ang) * 0.015, -0.004),
          new THREE.Vector3(side * len, idx * -0.012 + 0.012 + Math.sin(ang) * 0.032, -0.012)
        );
        const wGeo = new THREE.TubeGeometry(wCurve, 12, 0.0036, 8, false);
        wGroup.add(new THREE.Mesh(wGeo, cyanGlowMat));
      });
      return wGroup;
    };

    const whiskersLeft = createWhiskers(-1);
    const whiskersRight = createWhiskers(1);
    headGroup.add(whiskersLeft);
    headGroup.add(whiskersRight);

    // Pequeños indicadores HUD cian en la esquina superior izquierda del visor (como en la imagen)
    const hudGroup = new THREE.Group();
    hudGroup.position.set(-0.155, 0.125, 0.245);
    hudGroup.rotation.y = -0.52;
    hudGroup.rotation.x = -0.35;
    const hudCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.04, -0.025, 0),
      new THREE.Vector3(-0.035, 0.025, 0.005),
      new THREE.Vector3(0.025, 0.035, 0)
    );
    const hudBarGeo = new THREE.TubeGeometry(hudCurve, 14, 0.0048, 8, false);
    const hudBarMesh = new THREE.Mesh(hudBarGeo, cyanSoftMat);
    hudGroup.add(hudBarMesh);
    headGroup.add(hudGroup);

    // --- H. PARTÍCULAS DORADAS ORBITALES SUTILES (ESTÉTICA DE LA REFERENCIA) ---
    const sparkGroup = new THREE.Group();
    robotRoot.add(sparkGroup);
    const sparkGeo = new THREE.SphereGeometry(0.012, 12, 12);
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
    for (let i = 0; i < 14; i++) {
      const mesh = new THREE.Mesh(sparkGeo, i % 3 === 0 ? sparkCyanMat : sparkGoldMat);
      sparkGroup.add(mesh);
      sparks.push({
        mesh,
        radius: 0.58 + (i % 4) * 0.15,
        speed: (i % 2 === 0 ? 1 : -1) * (0.65 + (i % 3) * 0.25),
        phase: (i / 14) * Math.PI * 2,
        heightOffset: -0.35 + (i % 5) * 0.25,
        bobSpeed: 1.4 + (i % 4) * 0.35
      });
    }

    // 5. EVENTOS DE INTERACCIÓN Y MIRADA SUTIL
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

    // 6. BUCLE DE VIDA AUTÓNOMA Y EMOCIONES (ACTIVO DESDE EL INICIO EN /test)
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

      // Ciclo continuo expresivo de 18 segundos con 6 emociones de PUMA BOT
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
      let armLRotZ = -0.34;
      let armRRotZ = 0.34;
      let armLRotX = 0;
      let armRRotX = 0;
      let whiskerFlare = 0;
      let earPerk = 0;
      let forceBlink = false;

      if (loopT < 3.2) {
        // 1. Bienvenida y saludo entusiasta
        emotion = 'happy';
        emotionLabel = '¡Hola! Bienvenido a PUMAKER';
        const env = Math.sin((loopT / 3.2) * Math.PI);
        extraFloatY = Math.abs(Math.sin(loopT * 4.2)) * 0.06;
        headRotY = Math.sin(loopT * 2.8) * 0.24 * env;
        headRotZ = Math.sin(loopT * 2.8) * 0.09 * env;
        headRotX = -0.05 + Math.sin(loopT * 5.6) * 0.08 * env;
        bodyRotY = Math.sin(loopT * 2.8) * 0.10 * env;
        // Brazo derecho se levanta y saluda!
        armRRotZ = 0.34 + (1.45 + Math.sin(loopT * 10.5) * 0.38) * env;
        armRRotX = -0.25 * env;
        armLRotZ = -0.38 - Math.sin(loopT * 4.2) * 0.08 * env;
        whiskerFlare = 0.12 * env;
        earPerk = 0.08 * env;
      } else if (loopT < 6.4) {
        // 2. Curioso y observando el laboratorio (con seguimiento sutil del cursor en escritorio)
        const t = loopT - 3.2;
        const lookWave = Math.sin((t / 3.2) * Math.PI * 2);
        emotion = 'curious';
        emotionLabel = 'Observando con curiosidad';
        headRotY = lookWave * 0.45 + currentPointerX * 0.25;
        headRotZ = lookWave * 0.22;
        headRotX = -0.08 * Math.abs(lookWave) + currentPointerY * 0.15;
        bodyRotY = lookWave * 0.16;
        bodyRotZ = -lookWave * 0.07;
        armLRotZ = -0.45 - Math.max(0, lookWave) * 0.25;
        armRRotZ = 0.45 + Math.max(0, -lookWave) * 0.25;
        earPerk = lookWave * 0.08;
        if ((t > 1.3 && t < 1.46) || (t > 1.56 && t < 1.70)) {
          forceBlink = true;
        }
      } else if (loopT < 9.6) {
        // 3. ¡Emocionado! Aleteo feliz de pinguino + sacudida alegre
        const t = loopT - 6.4;
        const env = Math.sin((t / 3.2) * Math.PI);
        emotion = 'excited';
        emotionLabel = '¡Emocionado! Aleteo feliz';
        targetPosX = Math.sin(t * 14.0) * 0.055 * env;
        extraFloatY = Math.abs(Math.sin(t * 9.5)) * 0.095 * env;
        bodyRotZ = Math.sin(t * 18.0) * 0.14 * env;
        headRotZ = -Math.sin(t * 18.0 + 0.4) * 0.18 * env;
        headRotY = Math.sin(t * 9.0) * 0.18 * env;
        // Aleteo simétrico rápido con ambos brazos
        const flap = (0.55 + Math.sin(t * 17.0) * 0.48) * env;
        armLRotZ = -0.35 - flap;
        armRRotZ = 0.35 + flap;
        whiskerFlare = 0.18 * env;
        earPerk = Math.abs(Math.sin(t * 12.0)) * 0.12 * env;
      } else if (loopT < 12.6) {
        // 4. Concentrado / Pensando nuevas ideas
        const t = loopT - 9.6;
        const env = Math.sin((t / 3.0) * Math.PI);
        emotion = 'thinking';
        emotionLabel = 'Concentrado · Ideando proyectos';
        headRotX = 0.12 * env;
        headRotY = -0.20 * env;
        headRotZ = -0.14 * env;
        bodyRotY = -0.10 * env;
        // Sube una aleta cerca del mentón
        armRRotZ = 0.34 + 0.65 * env;
        armRRotX = -0.55 * env;
      } else if (loopT < 15.6) {
        // 5. Modo Amor & Giro 360° de celebración
        const t = loopT - 12.6;
        const u = t / 3.0;
        const smoothU = u * u * (3 - 2 * u);
        emotion = 'love';
        emotionLabel = '¡Entusiasmado por crear!';
        spinY = smoothU * Math.PI * 2;
        extraFloatY = Math.sin(u * Math.PI) * 0.13;
        headRotX = -0.09 * Math.sin(u * Math.PI);
        armLRotZ = -0.34 - 0.85 * Math.sin(u * Math.PI);
        armRRotZ = 0.34 + 0.85 * Math.sin(u * Math.PI);
        whiskerFlare = 0.16 * Math.sin(u * Math.PI);
      } else {
        // 6. Confusión simpática -> Guiño alegre
        const t = loopT - 15.6;
        if (t < 1.2) {
          const env = Math.sin((t / 1.2) * Math.PI);
          emotion = 'confused';
          emotionLabel = '¿Qué vamos a fabricar hoy?';
          headRotZ = 0.25 * env;
          headRotY = 0.15 * env;
          armLRotZ = -0.34 - 0.30 * env;
          earPerk = -0.08 * env;
        } else {
          const t2 = t - 1.2;
          const env = Math.sin((t2 / 1.2) * Math.PI);
          emotion = 'wink';
          emotionLabel = '¡Listo para crear juntos!';
          headRotZ = -0.16 * env;
          headRotY = -0.18 * env;
          extraFloatY = Math.abs(Math.sin(t2 * 5.0)) * 0.045 * env;
          armRRotZ = 0.34 + 0.55 * env;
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

      // Efectos extra al tocar / hacer click
      const tapEnv = tapBurst > 0 ? Math.sin(tapBurst * Math.PI) : 0;
      const tapFlap = tapBurst > 0 ? Math.abs(Math.sin(tapBurst * Math.PI * 5)) * 0.65 * tapBurst : 0;
      const tapHop = tapBurst > 0 ? Math.abs(Math.sin(tapBurst * Math.PI * 3)) * 0.09 * tapBurst : 0;

      // Flotación suave continua
      const floatY = Math.sin(time * 2.0) * 0.042;
      const baseElevation = isMobile ? -0.22 : 0.08;
      const scrollOffsetY = isMobile ? -currentScrollFraction * 0.18 : -currentScrollFraction * 0.30;

      robotRoot.position.x = THREE.MathUtils.lerp(
        robotRoot.position.x,
        targetPosX + (!isMobile ? currentPointerX * 0.18 : 0),
        4.5 * delta
      );
      robotRoot.position.y = baseElevation + floatY + extraFloatY + tapHop + scrollOffsetY;

      // Sombra y halo cian del suelo
      shadowPlane.position.x = robotRoot.position.x;
      cyanRingMesh.position.x = robotRoot.position.x;
      const heightRatio = Math.max(0, robotRoot.position.y - baseElevation);
      const haloScale = 1.0 + Math.sin(time * 3.0) * 0.05 + heightRatio * 0.3;
      cyanRingMesh.scale.set(haloScale, haloScale, 1);
      cyanRingMat.opacity = 0.78 + Math.sin(time * 3.2) * 0.15 + tapEnv * 0.2;
      shadowMat.opacity = Math.max(0.24, 0.48 - heightRatio * 0.35);

      // Cuerpo y rotación 360° limpia
      baseBodyRotY = THREE.MathUtils.lerp(
        baseBodyRotY,
        bodyRotY + (!isMobile ? currentPointerX * 0.18 : 0),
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
        headRotY + (!isMobile ? currentPointerX * 0.22 : 0),
        7.5 * delta
      );
      headGroup.rotation.x = THREE.MathUtils.lerp(
        headGroup.rotation.x,
        headRotX + (!isMobile ? currentPointerY * 0.14 : 0),
        7.5 * delta
      );
      headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, headRotZ, 8.0 * delta);

      earLeft.rotation.z = 0.44 + earPerk + tapEnv * 0.12;
      earRight.rotation.z = -0.44 - earPerk - tapEnv * 0.12;

      // Brazos articulados (aletas de pingüino)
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

      // Bigotes y boca según emoción
      whiskersLeft.rotation.z = -whiskerFlare - tapEnv * 0.15;
      whiskersRight.rotation.z = whiskerFlare + tapEnv * 0.15;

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
        const pulse = emotion === 'excited' ? 1.06 + Math.sin(time * 10.0) * 0.07 : 1.03;
        eyeLeft.eyeRoot.scale.set(pulse, pulse, 1);
        eyeRight.eyeRoot.scale.set(pulse, pulse, 1);
      } else if (emotion === 'wink') {
        setEyeVisibility(eyeLeft, 'normal');
        setEyeVisibility(eyeRight, 'happy');
        eyeLeft.eyeRoot.scale.set(1, 1, 1);
        eyeRight.eyeRoot.scale.set(1.08, 1.08, 1);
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

      // HUD corner telemetry pulse
      hudBarMesh.scale.setScalar(0.95 + Math.sin(time * 4.0) * 0.08);

      // Partículas orbitales doradas y cian
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        const ang = sp.phase + time * sp.speed;
        sp.mesh.position.set(
          Math.cos(ang) * sp.radius,
          sp.heightOffset + Math.sin(time * sp.bobSpeed + sp.phase) * 0.14,
          Math.sin(ang) * (sp.radius * 0.55)
        );
        const sScale = 0.72 + Math.sin(time * 4.5 + sp.phase) * 0.32 + tapEnv * 0.4;
        sp.mesh.scale.setScalar(Math.max(0.15, sScale));
      }

      // Cámara suave con scroll
      if (!isMobile) {
        camera.position.y = 0.16 - currentScrollFraction * 0.20;
        camera.position.z = 5.15 + currentScrollFraction * 0.30;
        camera.lookAt(robotRoot.position.x * 0.12, 0.04 + scrollOffsetY * 0.2, 0);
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
      mouthLeftGeo.dispose();
      mouthRightGeo.dispose();
      mouthOGeo.dispose();
      hudBarGeo.dispose();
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
