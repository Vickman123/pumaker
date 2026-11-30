import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Curva matemática del corazón para los ojos de reacción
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

// Generador de caminos Bezier para los ojos digitales normales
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

// Genera texturas PBR procedimentales de alta fidelidad con el emblema Puma UNAM en el pecho
function generateRobotTextures(): { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const canvasC = document.createElement('canvas');
  const canvasB = document.createElement('canvas');
  canvasC.width = canvasB.width = size;
  canvasC.height = canvasB.height = size;
  const ctxC = canvasC.getContext('2d');
  const ctxB = canvasB.getContext('2d');

  if (ctxC && ctxB) {
    // Fondo blanco cerámico / satinado microporoso
    ctxC.fillStyle = '#f3f4f6';
    ctxC.fillRect(0, 0, size, size);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, size, size);

    // Microporos estocásticos estilo arcilla/plástico técnico
    for (let i = 0; i < 9000; i++) {
      const rx = Math.random() * size;
      const ry = Math.random() * size;
      const rad = 0.5 + Math.random() * 1.4;
      const isDark = Math.random() > 0.18;

      ctxC.beginPath();
      ctxC.arc(rx, ry, rad, 0, Math.PI * 2);
      ctxC.fillStyle = isDark ? '#e2e8f0' : '#ffffff';
      ctxC.fill();

      ctxB.beginPath();
      ctxB.arc(rx, ry, rad, 0, Math.PI * 2);
      ctxB.fillStyle = isDark ? '#707070' : '#909090';
      ctxB.fill();
    }

    // Dibujo del emblema Puma UNAM en el pecho (frente del torso, coordenadas UV centrales)
    const drawPumaLogo = (ctx: CanvasRenderingContext2D, isBump: boolean) => {
      ctx.save();
      ctx.translate(size * 0.5, size * 0.58);
      const scale = 0.55;
      ctx.scale(scale, scale);

      // Silueta exterior del puma UNAM
      ctx.beginPath();
      // Mentón y base
      ctx.moveTo(0, 48);
      ctx.lineTo(-24, 40);
      ctx.lineTo(-42, 10);
      ctx.lineTo(-48, -14);
      // Oreja izquierda
      ctx.lineTo(-34, -48);
      ctx.lineTo(-14, -36);
      // Parte superior central entre orejas
      ctx.lineTo(0, -32);
      // Oreja derecha
      ctx.lineTo(14, -36);
      ctx.lineTo(34, -48);
      ctx.lineTo(48, -14);
      ctx.lineTo(42, 10);
      ctx.lineTo(24, 40);
      ctx.closePath();

      if (isBump) {
        ctx.fillStyle = '#505050'; // Relieve grabado
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#222222';
        ctx.stroke();
      } else {
        // Tono plateado / gris titanio suave en el color
        ctx.fillStyle = '#b0b7c3';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#8c95a5';
        ctx.stroke();
      }

      // Detalle del triángulo nasal/frente característico
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.lineTo(-14, -6);
      ctx.lineTo(14, -6);
      ctx.closePath();
      if (isBump) {
        ctx.fillStyle = '#808080';
        ctx.fill();
      } else {
        ctx.fillStyle = '#e2e8f0';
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

export const MakerLabHeroCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [showHeartHint, setShowHeartHint] = useState<boolean>(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Verificación de soporte WebGL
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

    // Preferencias de accesibilidad (prefers-reduced-motion)
    let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionMediaQuery.addEventListener('change', handleMotionChange);

    // 1. Escena, Cámara y Renderizador
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf8fafc, 8, 22);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 650;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 6.2);
    camera.lookAt(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Sistema de Iluminación de Estudio Premium
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.4);
    scene.add(ambientLight);

    // Luz principal dorada con sombra suave
    const goldKeyLight = new THREE.DirectionalLight(0xf5b82e, 3.5);
    goldKeyLight.position.set(4, 5.5, 5);
    goldKeyLight.castShadow = true;
    goldKeyLight.shadow.mapSize.width = 1024;
    goldKeyLight.shadow.mapSize.height = 1024;
    goldKeyLight.shadow.bias = -0.0005;
    scene.add(goldKeyLight);

    // Luz de relleno blanca
    const fillLight = new THREE.DirectionalLight(0xffffff, 2.0);
    fillLight.position.set(-4.5, 3.5, 3);
    scene.add(fillLight);

    // Luz superior fría cenital
    const topLight = new THREE.DirectionalLight(0xeef5ff, 1.8);
    topLight.position.set(0, 7, 1);
    scene.add(topLight);

    // Resplandor cálido en el podio (Halo interactivo)
    const podioGlow = new THREE.PointLight(0xf5b82e, 4.2, 5.0);
    podioGlow.position.set(0, -0.92, 0);
    scene.add(podioGlow);

    // 3. Plataforma Circular Minimalista (Podio de Estudio)
    const platformGroup = new THREE.Group();
    scene.add(platformGroup);

    const platformGeo = new THREE.CylinderGeometry(2.35, 2.42, 0.22, 64);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.08,
    });
    const platformMesh = new THREE.Mesh(platformGeo, platformMat);
    platformMesh.position.set(0, -0.95, 0);
    platformMesh.receiveShadow = true;
    platformGroup.add(platformMesh);

    // Aro dorado luminoso en el borde del podio
    const ringGeo = new THREE.CylinderGeometry(2.38, 2.44, 0.06, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf5b82e });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, -1.04, 0);
    platformGroup.add(ringMesh);

    // Halo radial en el suelo
    const floorHaloGeo = new THREE.RingGeometry(2.44, 2.9, 64);
    const floorHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffd15c,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide
    });
    const floorHaloMesh = new THREE.Mesh(floorHaloGeo, floorHaloMat);
    floorHaloMesh.rotation.x = -Math.PI / 2;
    floorHaloMesh.position.set(0, -1.06, 0);
    platformGroup.add(floorHaloMesh);

    // Sombra de contacto circular suave en la superficie del podio
    const contactShadowGeo = new THREE.RingGeometry(0, 0.95, 48);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const contactShadowMesh = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.set(0, -0.835, 0);
    platformGroup.add(contactShadowMesh);

    // 4. Arcos Ambientales Dorados de Fondo
    const archPoints: THREE.Vector3[] = [];
    const archSegments = 50;
    const archRadiusX = 4.4;
    const archRadiusY = 2.8;
    for (let i = 0; i <= archSegments; i++) {
      const theta = (i / archSegments) * Math.PI;
      const x = Math.cos(theta) * archRadiusX;
      const y = -0.85 + Math.sin(theta) * archRadiusY;
      const z = -1.3 - Math.sin(theta) * 0.6;
      archPoints.push(new THREE.Vector3(x, y, z));
    }
    const archCurve = new THREE.CatmullRomCurve3(archPoints);
    const archGeo = new THREE.TubeGeometry(archCurve, 50, 0.024, 12, false);
    const archMat = new THREE.MeshBasicMaterial({ color: 0xfcd34d });
    const archMesh = new THREE.Mesh(archGeo, archMat);
    scene.add(archMesh);

    const outerArchPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= archSegments; i++) {
      const theta = (i / archSegments) * Math.PI;
      const x = Math.cos(theta) * (archRadiusX * 1.25);
      const y = -0.85 + Math.sin(theta) * (archRadiusY * 1.22);
      const z = -2.2 - Math.sin(theta) * 0.8;
      outerArchPoints.push(new THREE.Vector3(x, y, z));
    }
    const outerArchCurve = new THREE.CatmullRomCurve3(outerArchPoints);
    const outerArchGeo = new THREE.TubeGeometry(outerArchCurve, 50, 0.016, 12, false);
    const outerArchMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.45 });
    const outerArchMesh = new THREE.Mesh(outerArchGeo, outerArchMat);
    scene.add(outerArchMesh);

    // 5. Cuadrícula de Perspectiva Discreta
    const gridHelper = new THREE.GridHelper(26, 32, 0xd0d7e2, 0xe4eaf2);
    gridHelper.position.set(0, -1.07, 0);
    scene.add(gridHelper);

    // 6. CONSTRUCCIÓN DEL ROBOT PROCEDURAL PUMAKER
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);
    robotRoot.position.set(0, 0.05, 0);

    // Texturas PBR generadas
    const { colorMap, bumpMap } = generateRobotTextures();

    // Material del chasis con el Puma UNAM
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: colorMap,
      bumpMap: bumpMap,
      bumpScale: 0.005,
      roughness: 0.45,
      metalness: 0.05,
    });

    // Material dorado metálico pulido para articulaciones
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xd6a63b,
      roughness: 0.22,
      metalness: 0.85,
    });

    // Grupo Torso (controla balanceo e inclinación física)
    const bodyGroup = new THREE.Group();
    robotRoot.add(bodyGroup);
    bodyGroup.position.set(0, -0.15, 0);

    // Torso esférico
    const torsoGeo = new THREE.SphereGeometry(0.43, 64, 64, 0, Math.PI * 2, Math.PI * 0.15, Math.PI * 0.85);
    const torsoMesh = new THREE.Mesh(torsoGeo, chassisMat);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    // Rotar 180° para que el pecho con el Puma UNAM apunte al frente (eje Z positivo)
    torsoMesh.rotation.y = Math.PI;
    bodyGroup.add(torsoMesh);

    // Bisel toroidal del torso
    const bevelGeo = new THREE.TorusGeometry(0.235, 0.025, 32, 64);
    const bevelMesh = new THREE.Mesh(bevelGeo, goldAccentMat);
    bevelMesh.position.set(0, 0.34, 0);
    bevelMesh.rotation.x = Math.PI / 2;
    bevelMesh.castShadow = true;
    bodyGroup.add(bevelMesh);

    // Cuello torneado con perfil paramétrico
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

    // Grupo Cabeza (gira con mayor velocidad y sigue al cursor)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.6, 0);
    bodyGroup.add(headGroup);

    // Carcasa esférica negra obsidiana de la cabeza
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0b1320,
      roughness: 0.15,
      metalness: 0.75,
    });
    const headGeo = new THREE.SphereGeometry(0.28, 64, 64);
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Visor esférico con efecto Fresnel aditivo (GlassCapsule)
    const glassUniforms = {
      color: { value: new THREE.Color(0x35d5ff) }, // Cian tecnológico
      power: { value: 3.5 },
      intensity: { value: 0.9 },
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

    // 7. SISTEMA DE OJOS Y PARPADEO
    const eyeNormalMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x00f0ff),
      toneMapped: false,
    });

    const eyeHeartMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xff1e6d), // Rojo/magenta brillante
      toneMapped: false,
    });

    const { topPath, bottomPath } = createEyePaths();
    const topEyeGeo = new THREE.TubeGeometry(topPath, 20, 0.004, 8, false);
    const bottomEyeGeo = new THREE.TubeGeometry(bottomPath, 20, 0.004, 8, false);
    const heartEyeGeo = new THREE.TubeGeometry(sharedHeartCurve, 64, 0.0038, 8, true);

    // Fábrica de ojo (izquierdo / derecho)
    const createEye = (xPos: number, yRot: number) => {
      const eyeRoot = new THREE.Group();
      eyeRoot.position.set(xPos, -0.015, 0.282);
      eyeRoot.rotation.set(0, yRot, 0);

      const normalGroup = new THREE.Group();
      const topMesh = new THREE.Mesh(topEyeGeo, eyeNormalMat);
      const bottomMesh = new THREE.Mesh(bottomEyeGeo, eyeNormalMat);
      normalGroup.add(topMesh);
      normalGroup.add(bottomMesh);
      eyeRoot.add(normalGroup);

      const heartMesh = new THREE.Mesh(heartEyeGeo, eyeHeartMat);
      heartMesh.visible = false;
      eyeRoot.add(heartMesh);

      return { eyeRoot, normalGroup, heartMesh };
    };

    const eyeLeft = createEye(-0.07, -0.2);
    const eyeRight = createEye(0.07, 0.2);
    headGroup.add(eyeLeft.eyeRoot);
    headGroup.add(eyeRight.eyeRoot);

    // 8. OREJAS Y ANTENAS
    const earBaseMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 });
    const earRingMat = new THREE.MeshStandardMaterial({ color: 0x35d5ff, roughness: 0.2, metalness: 0.5 });
    const earCenterMat = new THREE.MeshStandardMaterial({ color: 0xd6a63b, roughness: 0.3, metalness: 0.8 });
    const antennaTipMat = new THREE.MeshBasicMaterial({ color: 0xf5b82e });

    const createEar = (isLeft: boolean) => {
      const earGroup = new THREE.Group();
      const dir = isLeft ? -1 : 1;
      earGroup.position.set(dir * 0.29, 0, 0);

      // Base
      const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.025, 32), earBaseMat);
      baseMesh.rotation.z = Math.PI / 2;
      earGroup.add(baseMesh);

      // Anillo cian
      const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 16, 32), earRingMat);
      ringM.position.x = dir * 0.014;
      ringM.rotation.y = Math.PI / 2;
      earGroup.add(ringM);

      // Centro dorado
      const centerM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 32), earCenterMat);
      centerM.position.x = dir * 0.014;
      centerM.rotation.z = Math.PI / 2;
      earGroup.add(centerM);

      // Antena inclinada
      const antGroup = new THREE.Group();
      antGroup.position.set(dir * 0.015, 0.038, 0);
      antGroup.rotation.x = -0.38;

      const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.11, 8), goldAccentMat);
      antStem.position.y = 0.055;
      antGroup.add(antStem);

      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 16), antennaTipMat);
      antTip.position.y = 0.115;
      antGroup.add(antTip);

      earGroup.add(antGroup);
      return earGroup;
    };

    headGroup.add(createEar(true));
    headGroup.add(createEar(false));

    // 9. INTERACCIÓN Y SEGUIMIENTO DEL MOUSE
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    let isLoved = false;
    let loveTimer: ReturnType<typeof setTimeout> | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 a 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 a 1
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    // Reacción de ojos de corazón al hacer clic sobre el robot
    const handlePointerDown = () => {
      isLoved = true;
      setShowHeartHint(true);
      if (loveTimer) clearTimeout(loveTimer);
      loveTimer = setTimeout(() => {
        isLoved = false;
        setShowHeartHint(false);
      }, 2200);
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('pointerdown', handlePointerDown);

    // 10. Observer de visibilidad
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // 11. Redimensionamiento
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 12. Bucle de Animación a 60 FPS
    const clock = new THREE.Clock();
    const blinkCycle = 3.2; // Parpadeo cada 3.2 segundos
    const blinkDuration = 0.22; // Cierre y apertura en 220 ms

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const time = clock.getElapsedTime();

      // Suavizado del cursor (Lerp)
      currentPointerX = THREE.MathUtils.lerp(currentPointerX, targetPointerX, 4.5 * delta);
      currentPointerY = THREE.MathUtils.lerp(currentPointerY, targetPointerY, 4.5 * delta);

      // A. Flotación suave idle sobre la plataforma
      if (!prefersReducedMotion) {
        const floatOffset = Math.sin(time * 2.2) * 0.055;
        robotRoot.position.y = 0.05 + floatOffset;

        // Balanceo sutil en Z y X
        const swayZ = Math.sin(time * 1.8) * 0.02;
        robotRoot.rotation.z = swayZ - currentPointerX * 0.08;
      }

      // B. Cinemática del Cuerpo (Inclinación y traslación)
      const bodyTargetRotY = currentPointerX * 0.45;
      const bodyTargetRotX = -currentPointerY * 0.18;
      bodyGroup.rotation.y = THREE.MathUtils.lerp(bodyGroup.rotation.y, bodyTargetRotY, 6.0 * delta);
      bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, bodyTargetRotX, 6.0 * delta);

      // C. Mirada de la Cabeza (Seguimiento activo más amplio y ágil)
      const headTargetRotY = currentPointerX * 0.75;
      const headTargetRotX = -currentPointerY * 0.42;
      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headTargetRotY, 12.0 * delta);
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headTargetRotX, 12.0 * delta);

      // D. Parpadeo y Reacción de Corazón
      const cycle = time % blinkCycle;
      let eyeScaleY = 1.0;

      if (isLoved) {
        // Modo enamorado / corazones activos
        eyeLeft.normalGroup.visible = false;
        eyeRight.normalGroup.visible = false;
        eyeLeft.heartMesh.visible = true;
        eyeRight.heartMesh.visible = true;

        // Pequeño latido en los ojos
        const heartBeat = 1.0 + Math.sin(time * 8.0) * 0.12;
        eyeLeft.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);
        eyeRight.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);

        // Pulso luminoso dorado en la base
        podioGlow.intensity = 5.5 + Math.sin(time * 8.0) * 1.5;
      } else {
        eyeLeft.normalGroup.visible = true;
        eyeRight.normalGroup.visible = true;
        eyeLeft.heartMesh.visible = false;
        eyeRight.heartMesh.visible = false;

        if (cycle < blinkDuration) {
          const progress = cycle / blinkDuration;
          const blinkClose = Math.sin(progress * Math.PI);
          eyeScaleY = Math.max(0.05, 1.0 - blinkClose);
        }

        eyeLeft.eyeRoot.scale.set(1.0, eyeScaleY, 1.0);
        eyeRight.eyeRoot.scale.set(1.0, eyeScaleY, 1.0);
        podioGlow.intensity = 4.2;
      }

      // Sombra reactiva a la altura del robot
      contactShadowMesh.scale.setScalar(1.0 - (robotRoot.position.y - 0.05) * 0.8);

      renderer.render(scene, camera);
    };

    animate();

    // 13. Limpieza de memoria WebGL
    return () => {
      cancelAnimationFrame(animationFrameId);
      motionMediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointerdown', handlePointerDown);
      observer.disconnect();

      if (loveTimer) clearTimeout(loveTimer);

      colorMap.dispose();
      bumpMap.dispose();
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
        <h4 className="font-bold text-slate-800 text-sm">Visualizador 3D PUMAKER</h4>
        <p className="text-xs text-slate-500 mt-1 max-w-xs">
          Tu navegador o tarjeta gráfica no soportan aceleración WebGL. Activa la aceleración por hardware para explorar la mascota 3D.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
      title="Haz clic en el robot PUMAKER para interactuar"
    >
      {/* Pista interactiva discreta flotante */}
      {showHeartHint && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-pink-200 shadow-md text-[11px] font-bold text-pink-600 flex items-center gap-1.5 animate-bounce pointer-events-none z-20">
          <span>❤️</span>
          <span>¡Robot PUMAKER te saluda!</span>
        </div>
      )}
    </div>
  );
};
