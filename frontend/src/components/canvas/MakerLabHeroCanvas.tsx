import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const MakerLabHeroCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [isLoadingModel, setIsLoadingModel] = useState<boolean>(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Verificación de soporte WebGL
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

    // Detección de preferencia de movimiento reducido (a11y)
    let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionMediaQuery.addEventListener('change', handleMotionChange);

    // 2. Escena, Cámara y Renderizador
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf9fafb, 7, 22);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 650;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.65, 7.6);
    camera.lookAt(0, -0.15, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 3. Iluminación de estudio
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.DirectionalLight(0xf5b82e, 3.8);
    goldKeyLight.position.set(4.5, 6.5, 5.5);
    goldKeyLight.castShadow = true;
    goldKeyLight.shadow.mapSize.width = 1024;
    goldKeyLight.shadow.mapSize.height = 1024;
    scene.add(goldKeyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 2.0);
    fillLight.position.set(-5, 4, 3);
    scene.add(fillLight);

    const topLight = new THREE.DirectionalLight(0xfffaed, 2.0);
    topLight.position.set(0, 8, 1);
    scene.add(topLight);

    // Resplandor dorado debajo de la plataforma (Halo reactivo)
    const podioGlow = new THREE.PointLight(0xf5b82e, 4.5, 5.5);
    podioGlow.position.set(0, -1.05, 0);
    scene.add(podioGlow);

    // 4. Plataforma circular (Podio de estudio)
    const platformGroup = new THREE.Group();
    scene.add(platformGroup);

    const platformGeo = new THREE.CylinderGeometry(2.35, 2.4, 0.22, 64);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.1,
    });
    const platformMesh = new THREE.Mesh(platformGeo, platformMat);
    platformMesh.position.set(0, -0.95, 0);
    platformMesh.receiveShadow = true;
    platformGroup.add(platformMesh);

    // Aro dorado reactivo en la base del podio
    const ringGeo = new THREE.CylinderGeometry(2.38, 2.42, 0.05, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5b82e,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, -1.06, 0);
    platformGroup.add(ringMesh);

    // Anillo exterior de luz en el suelo
    const floorHaloGeo = new THREE.RingGeometry(2.42, 2.85, 64);
    const floorHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffd15c,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide
    });
    const floorHaloMesh = new THREE.Mesh(floorHaloGeo, floorHaloMat);
    floorHaloMesh.rotation.x = -Math.PI / 2;
    floorHaloMesh.position.set(0, -1.08, 0);
    platformGroup.add(floorHaloMesh);

    // 5. Arcos ambientales dorados
    const archPoints: THREE.Vector3[] = [];
    const archSegments = 50;
    const archRadiusX = 4.3;
    const archRadiusY = 2.7;
    for (let i = 0; i <= archSegments; i++) {
      const theta = (i / archSegments) * Math.PI;
      const x = Math.cos(theta) * archRadiusX;
      const y = -0.9 + Math.sin(theta) * archRadiusY;
      const z = -1.2 - Math.sin(theta) * 0.6;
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
      const y = -0.9 + Math.sin(theta) * (archRadiusY * 1.2);
      const z = -2.2 - Math.sin(theta) * 0.8;
      outerArchPoints.push(new THREE.Vector3(x, y, z));
    }
    const outerArchCurve = new THREE.CatmullRomCurve3(outerArchPoints);
    const outerArchGeo = new THREE.TubeGeometry(outerArchCurve, 50, 0.016, 12, false);
    const outerArchMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.5 });
    const outerArchMesh = new THREE.Mesh(outerArchGeo, outerArchMat);
    scene.add(outerArchMesh);

    // 6. Cuadrícula de suelo con perspectiva integrada
    const gridHelper = new THREE.GridHelper(26, 32, 0xd2d7e0, 0xe7ebf1);
    gridHelper.position.set(0, -1.09, 0);
    scene.add(gridHelper);

    // 7. Jerarquía de Nodos para Animación Limpia
    // modelParentGroup: Maneja la orientación global y el arrastre/paralaje del mouse
    const modelParentGroup = new THREE.Group();
    scene.add(modelParentGroup);

    // modelAnimationGroup: Maneja la flotación idle, rebotes espontáneos y squash & stretch
    const modelAnimationGroup = new THREE.Group();
    modelParentGroup.add(modelAnimationGroup);

    // 8. Carga del modelo 3D (PUMAKER Emblem)
    const loader = new GLTFLoader();
    const baseUrl = (import.meta as any).env?.BASE_URL || '/';
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const modelUrl = `${cleanBaseUrl}models/maker_hero_model.glb`;

    loader.load(
      modelUrl,
      (gltf) => {
        const root = gltf.scene;

        const bbox = new THREE.Box3().setFromObject(root);
        const center = new THREE.Vector3();
        bbox.getCenter(center);
        const size = new THREE.Vector3();
        bbox.getSize(size);
        const maxAxis = Math.max(size.x, size.y, size.z);
        const targetScale = 3.6 / (maxAxis || 1);

        root.scale.set(targetScale, targetScale, targetScale);
        root.position.x = -center.x * targetScale;
        // Suspendido elegantemente sobre la plataforma (~0.2 unidades por encima del podio)
        root.position.y = -center.y * targetScale + 0.18;
        root.position.z = -center.z * targetScale;

        root.traverse((node) => {
          if ((node as THREE.Mesh).isMesh) {
            const mesh = node as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = Math.max(0.18, mat.roughness ?? 0.25);
              mat.metalness = Math.min(0.85, mat.metalness ?? 0.75);
              mat.needsUpdate = true;
            }
          }
        });

        modelAnimationGroup.add(root);
        setIsLoadingModel(false);
      },
      undefined,
      (error) => {
        console.error('Error cargando modelo GLB en Hero:', error);
        setIsLoadingModel(false);
      }
    );

    // 9. Parámetros y Estados de la Animación Idle con Personalidad (Estilo plataformas 3D clásicas)
    type HopState = 'IDLE' | 'ANTICIPATION' | 'IMPULSE' | 'APEX' | 'FALL' | 'LANDING' | 'RECOVERY';

    let hopState: HopState = 'IDLE';
    let hopTimer = 0;
    // Intervalo semi-aleatorio más ágil: entre 4 y 7 segundos
    let timeUntilNextHop = 4.0 + Math.random() * 3.0;
    let jumpHeight = 0.52;
    let apexTiltZ = 0;
    let apexTiltX = 0;

    let hopOffsetY = 0;
    let hopScaleX = 1;
    let hopScaleY = 1;
    let hopScaleZ = 1;
    let hopRotX = 0;
    let hopRotZ = 0;

    // Pulso luminoso de la plataforma
    let platformPulseTimer = 0;
    const platformPulseDuration = 0.75; // 750 ms (dentro del rango 500-800 ms)

    // 10. Interactividad de Arrastre Manual y Reacción al Cursor
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;

    // Rotación acumulada por arrastre del usuario
    let userOrbitY = 0;
    let userOrbitX = 0;
    let targetUserOrbitY = 0;
    let targetUserOrbitX = 0;

    // Reacción sutil al cursor cuando no se arrastra
    let cursorTargetY = 0;
    let cursorTargetX = 0;
    let cursorCurrentY = 0;
    let cursorCurrentX = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - prevPointerX;
        const deltaY = e.clientY - prevPointerY;

        const sensitivity = 0.0075;
        targetUserOrbitY += deltaX * sensitivity;
        targetUserOrbitX += deltaY * sensitivity;

        const maxPitch = Math.PI * 0.42;
        targetUserOrbitX = Math.max(-maxPitch, Math.min(maxPitch, targetUserOrbitX));

        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      } else if (!prefersReducedMotion) {
        // Reacción sutil y orgánica hacia el cursor
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 a 1
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 a 1

        cursorTargetY = nx * 0.28; // ~16 grados hacia el cursor (más evidente y reactivo)
        cursorTargetX = -ny * 0.18; // ~10 grados inclinación
      }
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        cursorTargetY = 0;
        cursorTargetX = 0;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        try {
          container.releasePointerCapture?.(e.pointerId);
        } catch {
          // ignore
        }
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // 11. Visibility Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // 12. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 13. Bucle de Animación con Delta Time
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const time = clock.getElapsedTime();

      // --- A. FLOTACIÓN BASE Y BALANCEO (Idle con personalidad) ---
      let floatY = 0;
      let swayZ = 0;
      let swayX = 0;

      if (!prefersReducedMotion) {
        // Flotación continua claramente visible con ciclo de ~3.0 segundos y amplitud de ~12-14px (0.135 unidades)
        const floatFrequency = (2 * Math.PI) / 3.0;
        floatY = Math.sin(time * floatFrequency) * 0.135;

        // Balanceo orgánico en Z y cabeceo en X claramente perceptibles (~5.5 y 4 grados)
        swayZ = Math.sin(time * floatFrequency * 0.85 + 0.4) * 0.095;
        swayX = Math.cos(time * floatFrequency * 0.65) * 0.07;

        // --- B. MÁQUINA DE ESTADOS DE REBOTES ESPONTÁNEOS ---
        switch (hopState) {
          case 'IDLE': {
            timeUntilNextHop -= delta;
            hopOffsetY = 0;
            hopScaleX = 1;
            hopScaleY = 1;
            hopScaleZ = 1;
            hopRotX = 0;
            hopRotZ = 0;

            if (timeUntilNextHop <= 0) {
              hopState = 'ANTICIPATION';
              hopTimer = 0;
              // Salto visible y elástico con variación orgánica
              jumpHeight = 0.50 + Math.random() * 0.15;
              apexTiltZ = (Math.random() - 0.5) * 0.14;
              apexTiltX = (Math.random() - 0.5) * 0.09;
            }
            break;
          }

          case 'ANTICIPATION': {
            // Anticipación: se comprime hacia abajo con squash claro (duración ~0.20s)
            hopTimer += delta;
            const p = Math.min(1, hopTimer / 0.20);
            const ease = Math.sin(p * Math.PI * 0.5);

            hopOffsetY = -0.09 * ease;
            hopScaleY = 1.0 - 0.16 * ease;
            hopScaleX = 1.0 + 0.08 * ease;
            hopScaleZ = 1.0 + 0.08 * ease;

            if (p >= 1) {
              hopState = 'IMPULSE';
              hopTimer = 0;
            }
            break;
          }

          case 'IMPULSE': {
            // Impulso: sube con energía elástica y stretch vertical visible (duración ~0.30s)
            hopTimer += delta;
            const p = Math.min(1, hopTimer / 0.30);
            const ease = 1 - Math.pow(1 - p, 2.4);

            hopOffsetY = -0.09 + (jumpHeight + 0.09) * ease;

            const stretch = Math.sin(p * Math.PI);
            hopScaleY = 1.0 + 0.15 * stretch;
            hopScaleX = 1.0 - 0.075 * stretch;
            hopScaleZ = 1.0 - 0.075 * stretch;

            hopRotZ = apexTiltZ * p;
            hopRotX = apexTiltX * p;

            if (p >= 1) {
              hopState = 'APEX';
              hopTimer = 0;
            }
            break;
          }

          case 'APEX': {
            // Punto máximo: breve suspensión sutil con leve inclinación (duración ~0.08s)
            hopTimer += delta;
            hopOffsetY = jumpHeight;
            hopScaleY = 1.0;
            hopScaleX = 1.0;
            hopScaleZ = 1.0;
            hopRotZ = apexTiltZ;
            hopRotX = apexTiltX;

            if (hopTimer >= 0.08) {
              hopState = 'FALL';
              hopTimer = 0;
            }
            break;
          }

          case 'FALL': {
            // Descenso: aceleración natural hacia la plataforma (duración ~0.28s)
            hopTimer += delta;
            const p = Math.min(1, hopTimer / 0.28);
            const ease = p * p;

            hopOffsetY = jumpHeight * (1.0 - ease);

            hopScaleY = 1.0 + 0.07 * (1.0 - p);
            hopScaleX = 1.0 - 0.035 * (1.0 - p);
            hopScaleZ = 1.0 - 0.035 * (1.0 - p);

            hopRotZ = apexTiltZ * (1.0 - p);
            hopRotX = apexTiltX * (1.0 - p);

            if (p >= 1) {
              hopState = 'LANDING';
              hopTimer = 0;
              // Activar reacción luminosa del podio
              platformPulseTimer = platformPulseDuration;
            }
            break;
          }

          case 'LANDING': {
            // Aterrizaje: squash elástico bien visible al tocar la base (duración ~0.14s)
            hopTimer += delta;
            const p = Math.min(1, hopTimer / 0.14);
            const squash = Math.sin(p * Math.PI);

            hopOffsetY = -0.075 * squash;
            hopScaleY = 1.0 - 0.18 * squash;
            hopScaleX = 1.0 + 0.09 * squash;
            hopScaleZ = 1.0 + 0.09 * squash;

            if (p >= 1) {
              hopState = 'RECOVERY';
              hopTimer = 0;
            }
            break;
          }

          case 'RECOVERY': {
            // Recuperación: rebote secundario elástico y estabilización suave (duración ~0.30s)
            hopTimer += delta;
            const p = Math.min(1, hopTimer / 0.30);
            const secondaryBounce = Math.sin(p * Math.PI) * 0.10 * (1.0 - p);

            hopOffsetY = secondaryBounce;
            hopScaleY = 1.0 + secondaryBounce * 0.5;
            hopScaleX = 1.0 - secondaryBounce * 0.25;
            hopScaleZ = 1.0 - secondaryBounce * 0.25;
            hopRotZ = 0;
            hopRotX = 0;

            if (p >= 1) {
              hopState = 'IDLE';
              hopOffsetY = 0;
              hopScaleX = 1;
              hopScaleY = 1;
              hopScaleZ = 1;
              // Siguiente rebote en intervalo controlado de 4 a 7 segundos
              timeUntilNextHop = 4.0 + Math.random() * 3.0;
            }
            break;
          }
        }
      } else {
        // En modo movimiento reducido: estático con micro-respiración prácticamente imperceptible
        floatY = Math.sin(time * 0.8) * 0.008;
      }

      // --- C. APLICACIÓN DE FÍSICAS A LOS NODOS 3D ---
      // 1. Grupo interno de animación (Flotación, rebote y deformación elástica)
      modelAnimationGroup.position.y = floatY + hopOffsetY;
      modelAnimationGroup.scale.set(hopScaleX, hopScaleY, hopScaleZ);
      modelAnimationGroup.rotation.z = swayZ + hopRotZ;
      modelAnimationGroup.rotation.x = swayX + hopRotX;

      // 2. Interpolación del cursor y arrastre del usuario
      cursorCurrentY += (cursorTargetY - cursorCurrentY) * 0.09;
      cursorCurrentX += (cursorTargetX - cursorCurrentX) * 0.09;

      userOrbitY += (targetUserOrbitY - userOrbitY) * 0.12;
      userOrbitX += (targetUserOrbitX - userOrbitX) * 0.12;

      modelParentGroup.rotation.y = userOrbitY + cursorCurrentY;
      modelParentGroup.rotation.x = userOrbitX + cursorCurrentX;

      // --- D. PULSO LUMINOSO DORADO EN EL PODIO (750 ms) ---
      if (platformPulseTimer > 0) {
        platformPulseTimer = Math.max(0, platformPulseTimer - delta);
        const pulseProgress = 1.0 - (platformPulseTimer / platformPulseDuration); // 0 a 1
        const wave = Math.sin(pulseProgress * Math.PI);

        // Destello dorado brillante en el borde
        ringMat.color.setRGB(
          0.96 + 0.04 * wave,
          0.72 + 0.28 * wave,
          0.18 + 0.65 * wave
        );

        // Expansión radial de la luz en el suelo
        floorHaloMesh.scale.set(1.0 + wave * 0.16, 1.0 + wave * 0.16, 1.0);
        floorHaloMat.opacity = 0.45 + wave * 0.48;

        // Pulso de intensidad lumínica debajo del podio
        podioGlow.intensity = 4.5 + wave * 5.5;
      } else {
        ringMat.color.setHex(0xf5b82e);
        floorHaloMesh.scale.set(1.0, 1.0, 1.0);
        floorHaloMat.opacity = 0.45;
        podioGlow.intensity = 4.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Limpieza de eventos y recursos Three.js
    return () => {
      motionMediaQuery.removeEventListener('change', handleMotionChange);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);

      platformGeo.dispose();
      platformMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      floorHaloGeo.dispose();
      floorHaloMat.dispose();
      archGeo.dispose();
      archMat.dispose();
      outerArchGeo.dispose();
      outerArchMat.dispose();
      gridHelper.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8 bg-transparent relative overflow-hidden">
        <div className="w-64 h-64 rounded-full border border-puma-gold/40 border-dashed animate-spin [animation-duration:25s] flex items-center justify-center">
          <span className="font-mono text-xs text-slate-800 font-bold uppercase tracking-widest">
            PUMAKER 3D
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative select-none">
      {isLoadingModel && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="flex flex-col items-center gap-2 bg-white/80 px-4 py-2 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-sm">
            <div className="w-4 h-4 border-2 border-puma-gold border-t-transparent rounded-full animate-spin" />
            <span className="text-[11px] font-mono text-slate-700 tracking-wider font-semibold">
              Cargando 3D...
            </span>
          </div>
        </div>
      )}

      {/* Canvas 3D completamente integrado y limpio */}
      <div
        ref={mountRef}
        className="w-full h-full min-h-[460px] lg:min-h-[580px] relative pointer-events-auto cursor-grab active:cursor-grabbing touch-none"
        aria-label="Modelo 3D interactivo PUMAKER"
        role="img"
      />
    </div>
  );
};
