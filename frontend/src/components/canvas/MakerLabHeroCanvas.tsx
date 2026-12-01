import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Curva matemática del corazón para la reacción interactiva de los ojos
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
    return optionalTarget.set(x * 0.002, (y + 6) * 0.002, 0);
  }
}

const sharedHeartCurve = new HeartCurve();

// Caminos Bezier para los ojos digitales normales
function createEyePaths() {
  const w = 0.025;
  const h = 0.035;
  const r = 0.02;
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

// Textura PBR procedimental con el emblema Puma UNAM en el pecho
function generateRobotTextures(): { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const canvasC = document.createElement('canvas');
  const canvasB = document.createElement('canvas');
  canvasC.width = canvasB.width = size;
  canvasC.height = canvasB.height = size;
  const ctxC = canvasC.getContext('2d');
  const ctxB = canvasB.getContext('2d');

  if (ctxC && ctxB) {
    // Fondo blanco cerámico satinado
    ctxC.fillStyle = '#f8fafc';
    ctxC.fillRect(0, 0, size, size);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, size, size);

    // Microporos técnicos
    for (let i = 0; i < 7000; i++) {
      const rx = Math.random() * size;
      const ry = Math.random() * size;
      const rad = 0.5 + Math.random() * 1.3;
      const isDark = Math.random() > 0.2;

      ctxC.beginPath();
      ctxC.arc(rx, ry, rad, 0, Math.PI * 2);
      ctxC.fillStyle = isDark ? '#e2e8f0' : '#ffffff';
      ctxC.fill();

      ctxB.beginPath();
      ctxB.arc(rx, ry, rad, 0, Math.PI * 2);
      ctxB.fillStyle = isDark ? '#757575' : '#8a8a8a';
      ctxB.fill();
    }

    // Dibujo del emblema Puma UNAM en el pecho
    const drawPumaLogo = (ctx: CanvasRenderingContext2D, isBump: boolean) => {
      ctx.save();
      ctx.translate(size * 0.5, size * 0.58);
      const scale = 0.52;
      ctx.scale(scale, scale);

      ctx.beginPath();
      ctx.moveTo(0, 48);
      ctx.lineTo(-24, 40);
      ctx.lineTo(-42, 10);
      ctx.lineTo(-48, -14);
      ctx.lineTo(-34, -48);
      ctx.lineTo(-14, -36);
      ctx.lineTo(0, -32);
      ctx.lineTo(14, -36);
      ctx.lineTo(34, -48);
      ctx.lineTo(48, -14);
      ctx.lineTo(42, 10);
      ctx.lineTo(24, 40);
      ctx.closePath();

      if (isBump) {
        ctx.fillStyle = '#555555';
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#252525';
        ctx.stroke();
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#64748b';
        ctx.stroke();
      }

      // Triángulo nasal/frente
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.lineTo(-14, -6);
      ctx.lineTo(14, -6);
      ctx.closePath();
      if (isBump) {
        ctx.fillStyle = '#808080';
        ctx.fill();
      } else {
        ctx.fillStyle = '#f1f5f9';
        ctx.fill();
      }

      ctx.restore();
    };

    drawPumaLogo(ctxC, false);
    drawPumaLogo(ctxB, true);
  }

  const texC = new THREE.CanvasTexture(canvasC);
  const texB = new THREE.CanvasTexture(canvasB);
  texC.wrapS = texB.wrapS = THREE.RepeatWrapping;
  texC.wrapT = texB.wrapT = THREE.ClampToEdgeWrapping;
  texC.needsUpdate = true;
  texB.needsUpdate = true;

  return { colorMap: texC, bumpMap: texB };
}

// Textura de sombra de contacto suave para el suelo con sutil tinte cálido (Gaussian Falloff)
function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, 'rgba(15, 23, 42, 0.52)');
    gradient.addColorStop(0.28, 'rgba(20, 28, 45, 0.32)');
    gradient.addColorStop(0.60, 'rgba(30, 42, 60, 0.12)');
    gradient.addColorStop(0.82, 'rgba(230, 168, 38, 0.06)'); // Leve rebote cálido dorado
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export interface MakerLabHeroCanvasProps {
  demoMode?: boolean;
  enhancedInteractions?: boolean;
  onDemoPhaseChange?: (phaseLabel: string) => void;
}

export const MakerLabHeroCanvas: React.FC<MakerLabHeroCanvasProps> = ({
  demoMode = false,
  enhancedInteractions = false,
  onDemoPhaseChange,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [showHeartHint, setShowHeartHint] = useState<boolean>(false);

  const demoModeRef = useRef<boolean>(demoMode);
  const enhancedRef = useRef<boolean>(enhancedInteractions);
  const onPhaseChangeRef = useRef(onDemoPhaseChange);

  useEffect(() => {
    demoModeRef.current = demoMode;
  }, [demoMode]);

  useEffect(() => {
    enhancedRef.current = enhancedInteractions;
  }, [enhancedInteractions]);

  useEffect(() => {
    onPhaseChangeRef.current = onDemoPhaseChange;
  }, [onDemoPhaseChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Verificación WebGL
    try {
      const canvasTest = document.createElement('canvas');
      const gl = canvasTest.getContext('webgl') || canvasTest.getContext('experimental-webgl');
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

    // Detección precisa de dispositivo móvil
    const checkIsMobile = () => {
      const isSmallScreen = window.innerWidth < 768;
      const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
      const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      return isSmallScreen || (isTouch && isMobileUA);
    };
    let isMobile = checkIsMobile();

    // Preferencias de accesibilidad (prefers-reduced-motion)
    let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionMediaQuery.addEventListener('change', handleMotionChange);

    // 1. Escena, Cámara y Renderizador Optimizado (Liviano para móviles, alta calidad en escritorio)
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf6f7fa, 12, 32);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 750;

    // Cámara ajustada
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.22, 5.0);
    camera.lookAt(0, 0.08, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
        precision: isMobile ? 'mediump' : 'highp',
      });
    } catch {
      setHasWebGL(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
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

    // 2. Iluminación Premium de Estudio (Luz suave, sin resplandores excesivos ni halos)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambientLight);

    // Luz principal suave cenital-frontal
    const mainLight = new THREE.DirectionalLight(0xfffaea, 1.65);
    mainLight.position.set(3.2, 5.0, 4.2);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.bias = -0.0004;
    scene.add(mainLight);

    // Luz de relleno neutra suave
    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 0.85);
    fillLight.position.set(-4.0, 2.5, 3.0);
    scene.add(fillLight);

    // Luz de borde trasera sutil para separar la silueta del robot del fondo
    const rimLight = new THREE.DirectionalLight(0xfff7e6, 0.75);
    rimLight.position.set(0, 2.8, -4.0);
    scene.add(rimLight);

    // 3. Entorno Espacial: Sombra de Contacto Suave (SIN CUADRÍCULA NI PEDESTAL)
    const floorY = -1.22;

    // 4. Sombra de Contacto Suave Flotante en el Suelo (proporcional al tamaño mayor)
    const shadowTex = createSoftShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.0, 3.0);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const floatingShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    floatingShadowMesh.rotation.x = -Math.PI / 2;
    floatingShadowMesh.position.set(0, floorY + 0.01, 0);
    scene.add(floatingShadowMesh);

    // 5. ROBOT PROCEDURAL PUMAKER (FLOTACIÓN LIBRE)
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);
    robotRoot.position.set(0, 0.15, 0);

    const { colorMap, bumpMap } = generateRobotTextures();

    // Material del cuerpo cerámico/técnico con el emblema Puma UNAM
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: colorMap,
      bumpMap: bumpMap,
      bumpScale: 0.005,
      roughness: 0.45,
      metalness: 0.05,
    });

    // Material dorado pulido para acentos
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd6a63b,
      roughness: 0.22,
      metalness: 0.85,
    });

    // Grupo Torso
    const bodyGroup = new THREE.Group();
    robotRoot.add(bodyGroup);
    bodyGroup.position.set(0, -0.15, 0);

    // Torso esférico
    const torsoGeo = new THREE.SphereGeometry(0.43, 64, 64, 0, Math.PI * 2, Math.PI * 0.15, Math.PI * 0.85);
    const torsoMesh = new THREE.Mesh(torsoGeo, chassisMat);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    torsoMesh.rotation.y = Math.PI; // Muestra el escudo Puma al frente
    bodyGroup.add(torsoMesh);

    // Bisel toroidal dorado
    const bevelGeo = new THREE.TorusGeometry(0.235, 0.024, 32, 64);
    const bevelMesh = new THREE.Mesh(bevelGeo, goldAccentMat);
    bevelMesh.position.set(0, 0.34, 0);
    bevelMesh.rotation.x = Math.PI / 2;
    bevelMesh.castShadow = true;
    bodyGroup.add(bevelMesh);

    // Cuello torneado
    const neckPoints = [
      new THREE.Vector2(0.1, -0.05),
      new THREE.Vector2(0.215, -0.05),
      new THREE.Vector2(0.28, 0.02),
      new THREE.Vector2(0.295, 0.045),
      new THREE.Vector2(0.27, 0.055),
      new THREE.Vector2(0.1, 0.055),
      new THREE.Vector2(0.1, 0.055),
    ];
    const neckGeo = new THREE.LatheGeometry(neckPoints, 64);
    const neckMesh = new THREE.Mesh(neckGeo, chassisMat);
    neckMesh.position.set(0, 0.38, 0);
    neckMesh.castShadow = true;
    bodyGroup.add(neckMesh);

    // Grupo Cabeza
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.6, 0);
    bodyGroup.add(headGroup);

    // Carcasa negra obsidiana de la cabeza
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.18,
      metalness: 0.72,
    });
    const headGeo = new THREE.SphereGeometry(0.28, 64, 64);
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Visor Fresnel sutil (GlassCapsule)
    const glassUniforms = {
      color: { value: new THREE.Color(0x35d5ff) },
      power: { value: 3.8 },
      intensity: { value: 0.75 }, // Suave, controlado, sin sobreexposición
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
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(new THREE.SphereGeometry(0.285, 64, 64), glassMat);
    headGroup.add(glassMesh);

    // Ojos y Parpadeo
    const eyeNormalMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x00e5ff),
      toneMapped: false,
    });
    const eyeHeartMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xf43f5e),
      toneMapped: false,
    });

    const { topPath, bottomPath } = createEyePaths();
    const topEyeGeo = new THREE.TubeGeometry(topPath, 20, 0.0038, 8, false);
    const bottomEyeGeo = new THREE.TubeGeometry(bottomPath, 20, 0.0038, 8, false);
    const heartEyeGeo = new THREE.TubeGeometry(sharedHeartCurve, 64, 0.0036, 8, true);

    // Ojo feliz (^ ^) y sonrisa digital para expresiones del robot
    const happyEyeCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.028, -0.008, 0),
      new THREE.Vector3(0, 0.032, 0),
      new THREE.Vector3(0.028, -0.008, 0)
    );
    const happyEyeGeo = new THREE.TubeGeometry(happyEyeCurve, 24, 0.0044, 8, false);

    const smileCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.045, 0.010, -0.004),
      new THREE.Vector3(0, -0.024, 0.002),
      new THREE.Vector3(0.045, 0.010, -0.004)
    );
    const smileGeo = new THREE.TubeGeometry(smileCurve, 32, 0.0042, 8, false);
    const smileMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x00e5ff),
      toneMapped: false,
      transparent: true,
      opacity: 0.95,
    });
    const smileMesh = new THREE.Mesh(smileGeo, smileMat);
    smileMesh.position.set(0, -0.072, 0.280);
    smileMesh.visible = false;
    headGroup.add(smileMesh);

    const createEye = (xPos: number, yRot: number) => {
      const eyeRoot = new THREE.Group();
      eyeRoot.position.set(xPos, -0.015, 0.282);
      eyeRoot.rotation.set(0, yRot, 0);

      const normalGroup = new THREE.Group();
      normalGroup.add(new THREE.Mesh(topEyeGeo, eyeNormalMat));
      normalGroup.add(new THREE.Mesh(bottomEyeGeo, eyeNormalMat));
      eyeRoot.add(normalGroup);

      const heartMesh = new THREE.Mesh(heartEyeGeo, eyeHeartMat);
      heartMesh.visible = false;
      eyeRoot.add(heartMesh);

      const happyMesh = new THREE.Mesh(happyEyeGeo, eyeNormalMat);
      happyMesh.visible = false;
      eyeRoot.add(happyMesh);

      return { eyeRoot, normalGroup, heartMesh, happyMesh };
    };

    const eyeLeft = createEye(-0.07, -0.2);
    const eyeRight = createEye(0.07, 0.2);
    headGroup.add(eyeLeft.eyeRoot);
    headGroup.add(eyeRight.eyeRoot);

    // Orejas y Antenas
    const earBaseMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 });
    const earRingMat = new THREE.MeshStandardMaterial({ color: 0x35d5ff, roughness: 0.25, metalness: 0.4 });
    const earCenterMat = new THREE.MeshStandardMaterial({ color: 0xd6a63b, roughness: 0.3, metalness: 0.8 });
    const antennaTipMat = new THREE.MeshBasicMaterial({ color: 0xf5b82e });

    const createEar = (isLeft: boolean) => {
      const earGroup = new THREE.Group();
      const dir = isLeft ? -1 : 1;
      earGroup.position.set(dir * 0.29, 0, 0);

      const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.024, 32), earBaseMat);
      baseMesh.rotation.z = Math.PI / 2;
      earGroup.add(baseMesh);

      const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 16, 32), earRingMat);
      ringM.position.x = dir * 0.014;
      ringM.rotation.y = Math.PI / 2;
      earGroup.add(ringM);

      const centerM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 32), earCenterMat);
      centerM.position.x = dir * 0.014;
      centerM.rotation.z = Math.PI / 2;
      earGroup.add(centerM);

      const antGroup = new THREE.Group();
      antGroup.position.set(dir * 0.015, 0.038, 0);
      antGroup.rotation.x = -0.38;

      const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.11, 8), goldAccentMat);
      antStem.position.y = 0.055;
      antGroup.add(antStem);

      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 16, 16), antennaTipMat);
      antTip.position.y = 0.115;
      antGroup.add(antTip);

      earGroup.add(antGroup);
      return { earGroup, antGroup };
    };

    const earLeft = createEar(true);
    const earRight = createEar(false);
    headGroup.add(earLeft.earGroup);
    headGroup.add(earRight.earGroup);

    // Partículas ambientales flotantes para el Modo Demo / Interacciones
    const sparkGroup = new THREE.Group();
    sparkGroup.visible = false;
    robotRoot.add(sparkGroup);

    const sparkGeo = new THREE.SphereGeometry(0.013, 12, 12);
    const sparkGoldMat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
      transparent: true,
      opacity: 0,
    });
    const sparkCyanMat = new THREE.MeshBasicMaterial({
      color: 0x35d5ff,
      transparent: true,
      opacity: 0,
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
    for (let i = 0; i < 16; i++) {
      const mesh = new THREE.Mesh(sparkGeo, i % 2 === 0 ? sparkGoldMat : sparkCyanMat);
      sparkGroup.add(mesh);
      sparks.push({
        mesh,
        radius: 0.56 + (i % 4) * 0.14,
        speed: (i % 2 === 0 ? 1 : -1) * (0.9 + (i % 3) * 0.35),
        phase: (i / 16) * Math.PI * 2,
        heightOffset: -0.25 + (i % 5) * 0.24,
        bobSpeed: 1.8 + (i % 4) * 0.45,
      });
    }

    // 6. CONTROLADORES DE EVENTOS: MOUSE TRACKING GLOBAL & SCROLL DRIVEN
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    let targetScrollFraction = 0;
    let currentScrollFraction = 0;

    let isLoved = false;
    let loveTimer: ReturnType<typeof setTimeout> | null = null;
    let tapBurst = 0;

    // Escucha del puntero global en window (desactivado en móviles para que no se mueva)
    const handleGlobalPointerMove = (e: MouseEvent | PointerEvent) => {
      if (isMobile) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1; // -1 a +1
      const ny = (e.clientY / window.innerHeight) * 2 - 1; // -1 a +1
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    // Reacción de ojos de corazón y saludo interactivo al hacer clic o touch sobre el robot
    const handlePointerDown = () => {
      isLoved = true;
      if (enhancedRef.current) {
        tapBurst = 1.0;
      }
      setShowHeartHint(true);
      if (loveTimer) clearTimeout(loveTimer);
      loveTimer = setTimeout(() => {
        isLoved = false;
        setShowHeartHint(false);
      }, 3000);
    };

    // Escucha de scroll para movimiento guiado entre secciones
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const heroHeight = container.clientHeight || 700;
      // Fracción de scroll en el Hero (0 arriba, 1 al salir del Hero)
      targetScrollFraction = Math.min(Math.max(scrollY / heroHeight, 0), 2.0);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    window.addEventListener('mousemove', handleGlobalPointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown);
    container.addEventListener('touchstart', handlePointerDown, { passive: true });

    // 7. Observer de visibilidad y resize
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

    // 8. Bucle de Animación Cinemática & Física (60 FPS)
    const clock = new THREE.Clock();
    const blinkCycle = 3.4;
    const blinkDuration = 0.22;

    let demoElapsed = 0;
    let wasDemoMode = false;
    let lastReportedPhase = '';
    let sparkIntensity = 0;
    let baseBodyRotY = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const time = clock.getElapsedTime();
      const isDemo = demoModeRef.current;

      if (isDemo && !wasDemoMode) {
        demoElapsed = 0;
        wasDemoMode = true;
      } else if (!isDemo && wasDemoMode) {
        wasDemoMode = false;
        if (lastReportedPhase !== '') {
          lastReportedPhase = '';
          onPhaseChangeRef.current?.('');
        }
      }

      if (tapBurst > 0) {
        tapBurst = Math.max(0, tapBurst - delta * 0.55);
      }

      // --- EN MÓVILES: ROBOT ESTÁTICO MIRANDO AL FRENTE CON SUS ANIMACIONES BASE (salvo en Modo Demo) ---
      if (isMobile) {
        currentPointerX = 0;
        currentPointerY = 0;
        targetPointerX = 0;
        targetPointerY = 0;
      } else {
        // En escritorio/laptop: interactividad completa, fluida e intacta
        currentPointerX = THREE.MathUtils.lerp(currentPointerX, targetPointerX, 5.5 * delta);
        currentPointerY = THREE.MathUtils.lerp(currentPointerY, targetPointerY, 5.5 * delta);
      }
      currentScrollFraction = THREE.MathUtils.lerp(currentScrollFraction, targetScrollFraction, 3.5 * delta);

      const baseElevation = isMobile ? -0.25 : 0.15;
      const scrollOffsetX = isMobile ? 0 : currentScrollFraction * 0.45;
      const scrollOffsetY = isMobile ? -currentScrollFraction * 0.20 : -currentScrollFraction * 0.35;

      // Variables de expresión y movimiento por defecto
      let eyeMode: 'normal' | 'happy' | 'heart' | 'wink' = 'normal';
      let showSmile = false;
      let demoPhaseLabel = '';
      let demoPosX = 0;
      let demoExtraY = 0;
      let demoBodyRotX = 0;
      let demoBodyRotY = 0;
      let demoBodyRotZ = 0;
      let demoSpinY = 0;
      let demoHeadRotX = 0;
      let demoHeadRotY = 0;
      let demoHeadRotZ = 0;
      let demoGazeX = 0;
      let demoGazeY = 0;
      let antWiggleL = 0;
      let antWiggleR = 0;
      let demoBlinkForce = false;

      if (isDemo) {
        demoElapsed += delta;
        const loopTime = demoElapsed % 14.0;

        if (loopTime < 2.8) {
          // Fase 1: Saludando feliz y asintiendo
          demoPhaseLabel = 'Saludando feliz';
          const env = Math.sin((loopTime / 2.8) * Math.PI);
          eyeMode = 'happy';
          showSmile = true;
          demoExtraY = Math.abs(Math.sin(loopTime * 4.5)) * 0.065;
          demoHeadRotX = -0.06 + Math.sin(loopTime * 6.5) * 0.14 * env;
          demoHeadRotY = Math.sin(loopTime * 3.4) * 0.30 * env;
          demoHeadRotZ = Math.sin(loopTime * 3.4) * 0.10 * env;
          demoBodyRotY = Math.sin(loopTime * 3.4) * 0.14 * env;
          demoBodyRotZ = Math.sin(loopTime * 3.4) * 0.05 * env;
          antWiggleL = Math.sin(loopTime * 11.0) * 0.16;
          antWiggleR = -Math.sin(loopTime * 11.0 + 0.4) * 0.16;
        } else if (loopTime < 5.6) {
          // Fase 2: Explorando curioso con ladeos de cabeza
          demoPhaseLabel = 'Explorando curioso';
          const t2 = loopTime - 2.8;
          const lookWave = Math.sin((t2 / 2.8) * Math.PI * 2);
          eyeMode = 'normal';
          showSmile = false;
          demoHeadRotY = lookWave * 0.56;
          demoHeadRotZ = lookWave * 0.22;
          demoHeadRotX = -0.10 * Math.abs(lookWave);
          demoBodyRotY = lookWave * 0.20;
          demoBodyRotZ = -lookWave * 0.08;
          demoGazeX = lookWave * 0.022;
          demoGazeY = 0.006 * Math.cos((t2 / 2.8) * Math.PI * 2);
          antWiggleL = lookWave * 0.12;
          antWiggleR = -lookWave * 0.12;
          if ((t2 > 1.15 && t2 < 1.32) || (t2 > 1.42 && t2 < 1.58)) {
            demoBlinkForce = true;
          }
        } else if (loopTime < 8.6) {
          // Fase 3: ¡Sacudida alegre y chispas!
          demoPhaseLabel = '¡Sacudida alegre!';
          const t3 = loopTime - 5.6;
          const env = Math.sin((t3 / 3.0) * Math.PI);
          eyeMode = 'happy';
          showSmile = true;
          demoPosX = Math.sin(t3 * 16.0) * 0.065 * env;
          demoExtraY = Math.abs(Math.sin(t3 * 10.5)) * 0.095 * env;
          demoBodyRotZ = Math.sin(t3 * 22.0) * 0.17 * env;
          demoHeadRotZ = -Math.sin(t3 * 22.0 + 0.6) * 0.24 * env;
          demoHeadRotY = Math.sin(t3 * 12.0) * 0.24 * env;
          demoHeadRotX = -0.08 * env;
          antWiggleL = Math.sin(t3 * 26.0) * 0.30 * env;
          antWiggleR = -Math.sin(t3 * 26.0) * 0.30 * env;
        } else if (loopTime < 11.4) {
          // Fase 4: Ojos de corazón + giro 360°
          demoPhaseLabel = 'Modo Amor & Giro 360°';
          const t4 = loopTime - 8.6;
          const u = t4 / 2.8;
          const smoothU = u * u * (3 - 2 * u);
          eyeMode = 'heart';
          showSmile = true;
          demoSpinY = smoothU * Math.PI * 2;
          demoExtraY = Math.sin(u * Math.PI) * 0.12;
          demoHeadRotX = -0.10 * Math.sin(u * Math.PI);
          antWiggleL = Math.sin(t4 * 12.0) * 0.14;
          antWiggleR = Math.sin(t4 * 12.0) * 0.14;
        } else {
          // Fase 5: Guiño Maker divertido
          demoPhaseLabel = 'Guiño Maker';
          const t5 = loopTime - 11.4;
          const env = Math.sin((t5 / 2.6) * Math.PI);
          eyeMode = 'wink';
          showSmile = true;
          demoExtraY = Math.abs(Math.sin(t5 * 4.2)) * 0.045 * env;
          demoHeadRotZ = 0.20 * env;
          demoHeadRotY = -0.22 * env;
          demoHeadRotX = -0.06 * env;
          demoBodyRotZ = 0.06 * env;
          antWiggleL = 0.10 * env;
          antWiggleR = -0.18 * env;
        }

        if (demoPhaseLabel !== lastReportedPhase) {
          lastReportedPhase = demoPhaseLabel;
          onPhaseChangeRef.current?.(demoPhaseLabel);
        }
      }

      // Efecto extra al tocar/cliquear en el modo interactivo mejorado (/test)
      const tapEnv = tapBurst > 0 ? Math.sin(tapBurst * Math.PI) : 0;
      const tapShake = tapBurst > 0 ? Math.sin(tapBurst * Math.PI * 6) * 0.14 * tapBurst : 0;
      const tapHop = tapBurst > 0 ? Math.abs(Math.sin(tapBurst * Math.PI * 3)) * 0.08 * tapBurst : 0;

      // --- A. DESPLAZAMIENTO LATERAL ---
      const maxLateralMove = isMobile ? 0 : Math.min(0.42, (width / 2600));
      const targetPosX = isDemo ? demoPosX : currentPointerX * maxLateralMove;

      if (isDemo) {
        robotRoot.position.x = THREE.MathUtils.lerp(robotRoot.position.x, targetPosX, 6.0 * delta);
      } else {
        robotRoot.position.x = isMobile
          ? THREE.MathUtils.lerp(robotRoot.position.x, 0, 5.0 * delta)
          : THREE.MathUtils.lerp(robotRoot.position.x, targetPosX + scrollOffsetX, 2.8 * delta);
      }

      // --- B. FLOTACIÓN LIBRE CONTINUA ---
      let floatY = 0;
      let idleSwayZ = 0;
      if (!prefersReducedMotion || isDemo) {
        floatY = Math.sin(time * 1.8) * 0.04;
        idleSwayZ = isMobile ? 0 : Math.sin(time * 1.4) * 0.015;
      }

      robotRoot.position.y = baseElevation + floatY + demoExtraY + tapHop + scrollOffsetY;

      // --- C. SOMBRA DE CONTACTO DINÁMICA BAJO EL ROBOT ---
      floatingShadowMesh.position.x = robotRoot.position.x;
      floatingShadowMesh.position.z = robotRoot.position.z;
      floatingShadowMesh.position.y = (isMobile ? -1.62 : floorY) + 0.01;
      const shadowScale = (isMobile ? 0.9 : 1.0) + (robotRoot.position.y - baseElevation) * 0.35;
      floatingShadowMesh.scale.set(shadowScale, shadowScale, shadowScale);
      shadowMat.opacity = Math.max(0.12, 0.28 - (robotRoot.position.y - baseElevation) * 0.25);

      // --- D. CINEMÁTICA Y BANQUEO DEL CUERPO ---
      if (isDemo) {
        baseBodyRotY = THREE.MathUtils.lerp(baseBodyRotY, demoBodyRotY, 7.5 * delta);
        bodyGroup.rotation.y = baseBodyRotY + demoSpinY;
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, demoBodyRotX, 7.5 * delta);
        bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, demoBodyRotZ + tapShake * 0.6, 8.5 * delta);
      } else if (isMobile) {
        baseBodyRotY = THREE.MathUtils.lerp(baseBodyRotY, 0, 6.0 * delta);
        bodyGroup.rotation.y = baseBodyRotY;
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, 0, 6.0 * delta);
        bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, tapShake * 0.6, 6.0 * delta);
      } else {
        const relativeX = currentPointerX - (robotRoot.position.x / 1.6);
        const bodyTargetRotY = relativeX * 0.32;
        const bodyTargetRotX = currentPointerY * 0.14;
        const bodyTargetRotZ = -relativeX * 0.08 + idleSwayZ + tapShake * 0.6;

        baseBodyRotY = THREE.MathUtils.lerp(baseBodyRotY, bodyTargetRotY, 4.5 * delta);
        bodyGroup.rotation.y = baseBodyRotY;
        bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, bodyTargetRotX, 4.5 * delta);
        bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, bodyTargetRotZ, 4.5 * delta);
      }

      // --- E. ORIENTACIÓN DE LA CABEZA, ANTENAS Y MIRADA ---
      if (isDemo) {
        headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, demoHeadRotY, 8.5 * delta);
        headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, demoHeadRotX, 8.5 * delta);
        headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, demoHeadRotZ - tapShake, 9.5 * delta);

        eyeLeft.eyeRoot.position.x = -0.07 + demoGazeX;
        eyeRight.eyeRoot.position.x = 0.07 + demoGazeX;
        eyeLeft.eyeRoot.position.y = -0.015 + demoGazeY;
        eyeRight.eyeRoot.position.y = -0.015 + demoGazeY;
      } else if (isMobile) {
        headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, 0, 7.0 * delta);
        headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, 0, 7.0 * delta);
        headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, -tapShake, 7.0 * delta);
        eyeLeft.eyeRoot.position.set(-0.07, -0.015, 0.282);
        eyeRight.eyeRoot.position.set(0.07, -0.015, 0.282);
      } else {
        const relativeX = currentPointerX - (robotRoot.position.x / 1.6);
        const headTargetRotY = relativeX * 0.72;
        const headTargetRotX = currentPointerY * 0.38;
        headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headTargetRotY, 8.0 * delta);
        headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headTargetRotX, 8.0 * delta);
        headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, -tapShake, 8.0 * delta);

        const eyeGazeX = relativeX * 0.024;
        const eyeGazeY = -currentPointerY * 0.022;
        eyeLeft.eyeRoot.position.x = -0.07 + eyeGazeX;
        eyeRight.eyeRoot.position.x = 0.07 + eyeGazeX;
        eyeLeft.eyeRoot.position.y = -0.015 + eyeGazeY;
        eyeRight.eyeRoot.position.y = -0.015 + eyeGazeY;
      }

      // Movimiento dinámico de las antenas
      const targetAntL = isDemo ? antWiggleL : tapEnv * Math.sin(time * 18.0) * 0.22;
      const targetAntR = isDemo ? antWiggleR : -tapEnv * Math.sin(time * 18.0) * 0.22;
      earLeft.antGroup.rotation.z = THREE.MathUtils.lerp(earLeft.antGroup.rotation.z, targetAntL, 10.0 * delta);
      earRight.antGroup.rotation.z = THREE.MathUtils.lerp(earRight.antGroup.rotation.z, targetAntR, 10.0 * delta);

      // --- F. MOVIMIENTO SUAVE DE CÁMARA POR SCROLL ---
      if (isMobile) {
        camera.position.set(0, 0.22, 5.0);
        camera.lookAt(0, 0.08, 0);
      } else {
        camera.position.y = 0.22 - currentScrollFraction * 0.25;
        camera.position.z = 5.0 + currentScrollFraction * 0.35;
        camera.lookAt(robotRoot.position.x * 0.15, 0.08 + scrollOffsetY * 0.2, 0);
      }

      // --- G. SISTEMA DE OJOS, SONRISA DIGITAL Y PARTÍCULAS ---
      const cycle = time % blinkCycle;
      let eyeScaleY = 1.0;

      // Si el usuario hace clic/touch, prioriza reacción amorosa (+ sonrisa en modo mejorado)
      const effectiveEyeMode: 'normal' | 'happy' | 'heart' | 'wink' = isLoved ? 'heart' : eyeMode;
      const effectiveSmile = showSmile || (enhancedRef.current && isLoved);

      smileMesh.visible = effectiveSmile;
      if (effectiveSmile) {
        const smilePulse = 1.0 + Math.sin(time * 6.0) * 0.05;
        smileMesh.scale.set(smilePulse, smilePulse, 1.0);
      }

      if (effectiveEyeMode === 'heart') {
        eyeLeft.normalGroup.visible = false;
        eyeRight.normalGroup.visible = false;
        eyeLeft.happyMesh.visible = false;
        eyeRight.happyMesh.visible = false;
        eyeLeft.heartMesh.visible = true;
        eyeRight.heartMesh.visible = true;

        const heartBeat = 1.0 + Math.sin(time * 8.5) * 0.12;
        eyeLeft.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);
        eyeRight.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);
      } else if (effectiveEyeMode === 'happy') {
        eyeLeft.normalGroup.visible = false;
        eyeRight.normalGroup.visible = false;
        eyeLeft.heartMesh.visible = false;
        eyeRight.heartMesh.visible = false;
        eyeLeft.happyMesh.visible = true;
        eyeRight.happyMesh.visible = true;

        const bounceScale = 1.05 + Math.sin(time * 8.0) * 0.06;
        eyeLeft.eyeRoot.scale.set(bounceScale, bounceScale, 1.0);
        eyeRight.eyeRoot.scale.set(bounceScale, bounceScale, 1.0);
      } else if (effectiveEyeMode === 'wink') {
        eyeLeft.normalGroup.visible = true;
        eyeLeft.happyMesh.visible = false;
        eyeLeft.heartMesh.visible = false;

        eyeRight.normalGroup.visible = false;
        eyeRight.happyMesh.visible = true;
        eyeRight.heartMesh.visible = false;

        eyeLeft.eyeRoot.scale.set(1.0, 1.0, 1.0);
        eyeRight.eyeRoot.scale.set(1.08, 1.08, 1.0);
      } else {
        eyeLeft.normalGroup.visible = true;
        eyeRight.normalGroup.visible = true;
        eyeLeft.happyMesh.visible = false;
        eyeRight.happyMesh.visible = false;
        eyeLeft.heartMesh.visible = false;
        eyeRight.heartMesh.visible = false;

        if (demoBlinkForce) {
          eyeScaleY = 0.08;
        } else if (cycle < blinkDuration) {
          const progress = cycle / blinkDuration;
          const blinkClose = Math.sin(progress * Math.PI);
          eyeScaleY = Math.max(0.05, 1.0 - blinkClose);
        }

        eyeLeft.eyeRoot.scale.set(1.0, eyeScaleY, 1.0);
        eyeRight.eyeRoot.scale.set(1.0, eyeScaleY, 1.0);
      }

      // Chispas orbitales en Modo Demo o al tocar en modo mejorado
      const targetSparkIntensity = isDemo ? 1.0 : enhancedRef.current && (isLoved || tapBurst > 0.1) ? 0.9 : 0;
      sparkIntensity = THREE.MathUtils.lerp(sparkIntensity, targetSparkIntensity, 5.0 * delta);

      if (sparkIntensity > 0.02) {
        sparkGroup.visible = true;
        sparkGoldMat.opacity = sparkIntensity * 0.85;
        sparkCyanMat.opacity = sparkIntensity * 0.85;

        for (let i = 0; i < sparks.length; i++) {
          const sp = sparks[i];
          const angle = sp.phase + time * sp.speed;
          sp.mesh.position.set(
            Math.cos(angle) * sp.radius,
            sp.heightOffset + Math.sin(time * sp.bobSpeed + sp.phase) * 0.14,
            Math.sin(angle) * (sp.radius * 0.65)
          );
          const sScale = (0.7 + Math.sin(time * 5.0 + sp.phase) * 0.35) * sparkIntensity;
          sp.mesh.scale.setScalar(Math.max(0.1, sScale));
        }
      } else {
        sparkGroup.visible = false;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Limpieza al desmontar
    return () => {
      cancelAnimationFrame(animationFrameId);
      motionMediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('touchstart', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      observer.disconnect();

      if (loveTimer) clearTimeout(loveTimer);

      colorMap.dispose();
      bumpMap.dispose();
      shadowTex.dispose();
      happyEyeGeo.dispose();
      smileGeo.dispose();
      smileMat.dispose();
      sparkGeo.dispose();
      sparkGoldMat.dispose();
      sparkCyanMat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-3xl p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-2xl mb-3 shadow-inner">
          🤖
        </div>
        <h4 className="font-bold text-slate-800 text-sm">Laboratorio Digital PUMAKER</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          Activa la aceleración por hardware WebGL para interactuar con la mascota 3D.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full cursor-pointer select-none touch-pan-y"
      title="Toca al robot PUMAKER para interactuar"
    >
      {showHeartHint && (
        <div className="absolute top-2 sm:top-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full border border-amber-300 shadow-xl text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2 animate-bounce pointer-events-none z-30 whitespace-nowrap">
          <span className="text-base sm:text-lg">🤖</span>
          <span>¡El Robot PUMAKER te saluda!</span>
          <span className="text-base sm:text-lg">👋❤️</span>
        </div>
      )}
    </div>
  );
};
