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

// Textura de sombra de contacto suave para el suelo (Gaussian Falloff)
function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, 'rgba(15, 23, 42, 0.45)');
    gradient.addColorStop(0.3, 'rgba(15, 23, 42, 0.28)');
    gradient.addColorStop(0.65, 'rgba(30, 41, 59, 0.10)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const MakerLabHeroCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [showHeartHint, setShowHeartHint] = useState<boolean>(false);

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

    // Preferencias de accesibilidad (prefers-reduced-motion)
    let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionMediaQuery.addEventListener('change', handleMotionChange);

    // 1. Escena, Cámara y Renderizador
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf8fafc, 9, 28);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 650;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.6);
    camera.lookAt(0, 0.12, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15; // Suave, controlado, sin sobreexposición
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Iluminación Premium y Refinada (Controlada, sin resplandores excesivos)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    // Luz principal suave cenital-frontal
    const mainLight = new THREE.DirectionalLight(0xfffaea, 2.0);
    mainLight.position.set(3.2, 5.0, 4.2);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.bias = -0.0004;
    scene.add(mainLight);

    // Luz de relleno fría suave
    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 1.1);
    fillLight.position.set(-4.0, 2.5, 3.0);
    scene.add(fillLight);

    // Luz de borde trasera para destacar la silueta del robot
    const rimLight = new THREE.DirectionalLight(0xfff7e6, 1.2);
    rimLight.position.set(0, 2.8, -4.0);
    scene.add(rimLight);

    // 3. Entorno Espacial: Cuadrícula Fina y Curvas Orbitales Doradas Sutiles (SIN PEDESTAL)
    // Cuadrícula de suelo técnica y discreta
    const floorY = -1.22;
    const gridHelper = new THREE.GridHelper(36, 40, 0xd4dbe6, 0xedf2f7);
    gridHelper.position.set(0, floorY, 0);
    scene.add(gridHelper);

    // Curvas orbitales doradas ultrafinas y elegantes en el fondo
    const orbitalGroup = new THREE.Group();
    scene.add(orbitalGroup);

    const goldCurveMat = new THREE.MeshStandardMaterial({
      color: 0xd6a63b,
      roughness: 0.25,
      metalness: 0.85,
    });

    const createOrbitalRing = (radiusX: number, radiusY: number, tiltX: number, tiltY: number, zPos: number) => {
      const points: THREE.Vector3[] = [];
      const segs = 64;
      for (let i = 0; i <= segs; i++) {
        const theta = (i / segs) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radiusX, Math.sin(theta) * radiusY, 0));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      // Grosor ultra fino (0.007) para máxima elegancia arquitectónica
      const geo = new THREE.TubeGeometry(curve, 64, 0.007, 8, true);
      const mesh = new THREE.Mesh(geo, goldCurveMat);
      mesh.rotation.set(tiltX, tiltY, 0);
      mesh.position.set(0, 0.2, zPos);
      return mesh;
    };

    const ring1 = createOrbitalRing(3.2, 1.9, 0.35, -0.2, -1.2);
    const ring2 = createOrbitalRing(3.9, 2.4, -0.25, 0.3, -2.1);
    orbitalGroup.add(ring1);
    orbitalGroup.add(ring2);

    // 4. Sombra de Contacto Suave Flotante en el Suelo
    const shadowTex = createSoftShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.4, 2.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.32,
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

      return { eyeRoot, normalGroup, heartMesh };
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
      return earGroup;
    };

    headGroup.add(createEar(true));
    headGroup.add(createEar(false));

    // 6. CONTROLADORES DE EVENTOS: MOUSE TRACKING GLOBAL & SCROLL DRIVEN
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    let targetScrollFraction = 0;
    let currentScrollFraction = 0;

    let isLoved = false;
    let loveTimer: ReturnType<typeof setTimeout> | null = null;

    // Escucha del puntero global en window para que el robot responda en todo el ancho de la pantalla
    const handleGlobalPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1; // -1 a +1
      const ny = (e.clientY / window.innerHeight) * 2 - 1; // -1 a +1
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

    // Escucha de scroll para movimiento guiado entre secciones
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const heroHeight = container.clientHeight || 700;
      // Fracción de scroll en el Hero (0 arriba, 1 al salir del Hero)
      targetScrollFraction = Math.min(Math.max(scrollY / heroHeight, 0), 2.0);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown);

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

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const time = clock.getElapsedTime();

      // Suavizado del puntero y scroll con inercia física (Lerp)
      currentPointerX = THREE.MathUtils.lerp(currentPointerX, targetPointerX, 3.5 * delta);
      currentPointerY = THREE.MathUtils.lerp(currentPointerY, targetPointerY, 3.5 * delta);
      currentScrollFraction = THREE.MathUtils.lerp(currentScrollFraction, targetScrollFraction, 4.0 * delta);

      // --- A. DESPLAZAMIENTO LATERAL (LATERAL MOVEMENT) ---
      // El robot se desplaza físicamente hacia la izquierda o derecha siguiendo el ratón,
      // acotado a un rango seguro de +/- 1.35 unidades para no tapar los botones CTA.
      const maxLateralMove = Math.min(1.35, (width / 750));
      const targetPosX = currentPointerX * maxLateralMove;

      // Desplazamiento por scroll: Al hacer scroll hacia abajo, el robot se desplaza
      // lateralmente hacia la derecha (+0.85 unidades) y baja suavemente, abriendo espacio
      // cinematográfico para los textos de la siguiente sección.
      const scrollOffsetX = currentScrollFraction * 0.95;
      const scrollOffsetY = -currentScrollFraction * 0.55;

      robotRoot.position.x = THREE.MathUtils.lerp(
        robotRoot.position.x,
        targetPosX + scrollOffsetX,
        2.8 * delta
      );

      // --- B. FLOTACIÓN LIBRE CONTINUA (IDLE ELEVATION) ---
      let floatY = 0;
      let idleSwayZ = 0;
      if (!prefersReducedMotion) {
        floatY = Math.sin(time * 2.2) * 0.075; // Flotación armónica de 7.5cm
        idleSwayZ = Math.sin(time * 1.6) * 0.018; // Leve balanceo en Z
      }

      const baseElevation = 0.15;
      robotRoot.position.y = baseElevation + floatY + scrollOffsetY;

      // --- C. SOMBRA DE CONTACTO DINÁMICA BAJO EL ROBOT ---
      // La sombra sigue al robot en X y Z por el suelo, y se expande/suaviza según la altura
      floatingShadowMesh.position.x = robotRoot.position.x;
      floatingShadowMesh.position.z = robotRoot.position.z;
      const shadowScale = 1.0 + (robotRoot.position.y - baseElevation) * 0.6;
      floatingShadowMesh.scale.set(shadowScale, shadowScale, shadowScale);
      shadowMat.opacity = Math.max(0.12, 0.32 - (robotRoot.position.y - baseElevation) * 0.4);

      // --- D. CINEMÁTICA Y BANQUEO DEL CUERPO ---
      // Inclinación corporal (banking) en la dirección del movimiento lateral
      const relativeX = currentPointerX - (robotRoot.position.x / 1.6);
      const bodyTargetRotY = relativeX * 0.42;
      const bodyTargetRotX = -currentPointerY * 0.20;
      const bodyTargetRotZ = -relativeX * 0.14 + idleSwayZ; // Inclinación física de vuelo

      bodyGroup.rotation.y = THREE.MathUtils.lerp(bodyGroup.rotation.y, bodyTargetRotY, 5.0 * delta);
      bodyGroup.rotation.x = THREE.MathUtils.lerp(bodyGroup.rotation.x, bodyTargetRotX, 5.0 * delta);
      bodyGroup.rotation.z = THREE.MathUtils.lerp(bodyGroup.rotation.z, bodyTargetRotZ, 5.0 * delta);

      // --- E. ORIENTACIÓN DE LA CABEZA Y MIRADA ACTIVA ---
      // La cabeza gira con mayor velocidad y amplitud hacia el cursor
      const headTargetRotY = relativeX * 0.82;
      const headTargetRotX = -currentPointerY * 0.45;
      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headTargetRotY, 10.0 * delta);
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headTargetRotX, 10.0 * delta);

      // --- F. MOVIMIENTO SUAVE DE CÁMARA POR SCROLL ---
      // La cámara reencuadra la escena sutilmente durante el scroll
      camera.position.y = 0.35 - currentScrollFraction * 0.45;
      camera.position.z = 6.6 + currentScrollFraction * 0.55;
      camera.lookAt(robotRoot.position.x * 0.25, 0.12 + scrollOffsetY * 0.3, 0);

      // Paralaje sutil en los anillos orbitales
      orbitalGroup.position.x = -robotRoot.position.x * 0.15;
      orbitalGroup.rotation.z = time * 0.04;

      // --- G. SISTEMA DE OJOS: PARPADEO Y REACCIÓN DE CORAZÓN ---
      const cycle = time % blinkCycle;
      let eyeScaleY = 1.0;

      if (isLoved) {
        eyeLeft.normalGroup.visible = false;
        eyeRight.normalGroup.visible = false;
        eyeLeft.heartMesh.visible = true;
        eyeRight.heartMesh.visible = true;

        const heartBeat = 1.0 + Math.sin(time * 8.5) * 0.12;
        eyeLeft.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);
        eyeRight.eyeRoot.scale.set(heartBeat, heartBeat, heartBeat);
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
      observer.disconnect();

      if (loveTimer) clearTimeout(loveTimer);

      colorMap.dispose();
      bumpMap.dispose();
      shadowTex.dispose();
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
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
      title="Haz clic en el robot PUMAKER para interactuar"
    >
      {showHeartHint && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-pink-200 shadow-md text-[11px] font-bold text-pink-600 flex items-center gap-1.5 animate-bounce pointer-events-none z-20">
          <span>❤️</span>
          <span>¡Robot PUMAKER te saluda!</span>
        </div>
      )}
    </div>
  );
};
