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

    // Test WebGL availability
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

    // 1. Scene, Camera, Renderer (Luminoso, limpio, sin paneles ni bordes)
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

    // 2. Iluminación de estudio fotográfico premium
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    // Luz principal dorada cálida
    const goldKeyLight = new THREE.DirectionalLight(0xf5b82e, 3.8);
    goldKeyLight.position.set(4.5, 6.5, 5.5);
    goldKeyLight.castShadow = true;
    goldKeyLight.shadow.mapSize.width = 1024;
    goldKeyLight.shadow.mapSize.height = 1024;
    scene.add(goldKeyLight);

    // Luz de relleno blanca pura
    const fillLight = new THREE.DirectionalLight(0xffffff, 2.0);
    fillLight.position.set(-5, 4, 3);
    scene.add(fillLight);

    // Luz cenital suave
    const topLight = new THREE.DirectionalLight(0xfffaed, 2.0);
    topLight.position.set(0, 8, 1);
    scene.add(topLight);

    // Resplandor dorado debajo de la plataforma circular (Halo del podio)
    const podioGlow = new THREE.PointLight(0xf5b82e, 4.5, 5.5);
    podioGlow.position.set(0, -1.05, 0);
    scene.add(podioGlow);

    // 3. Plataforma circular (Podio Maker de estudio)
    const platformGroup = new THREE.Group();
    scene.add(platformGroup);

    // Cilindro del podio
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

    // Aro dorado perimetral brillante en la base del podio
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

    // 4. Arco ambiental curvo dorado en el fondo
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

    // Segundo arco sutil más amplio y difuso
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

    // 5. Cuadrícula de suelo con perspectiva integrada
    const gridHelper = new THREE.GridHelper(26, 32, 0xd2d7e0, 0xe7ebf1);
    gridHelper.position.set(0, -1.09, 0);
    scene.add(gridHelper);

    // 6. Grupo y Carga del modelo 3D (PUMAKER Emblem)
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const loader = new GLTFLoader();
    const baseUrl = (import.meta as any).env?.BASE_URL || '/';
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const modelUrl = `${cleanBaseUrl}models/maker_hero_model.glb`;

    loader.load(
      modelUrl,
      (gltf) => {
        const root = gltf.scene;

        // Auto calcular bounding box, escala y centrado para reposar perfectamente en el podio
        const bbox = new THREE.Box3().setFromObject(root);
        const center = new THREE.Vector3();
        bbox.getCenter(center);
        const size = new THREE.Vector3();
        bbox.getSize(size);
        const maxAxis = Math.max(size.x, size.y, size.z);
        const targetScale = 3.6 / (maxAxis || 1);

        root.scale.set(targetScale, targetScale, targetScale);
        root.position.x = -center.x * targetScale;
        // Ajustar altura para que descanse elegantemente sobre la plataforma
        root.position.y = -center.y * targetScale + 0.15;
        root.position.z = -center.z * targetScale;

        // Optimizar materiales con acabado metálico / brillo sutil de alta calidad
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

        modelGroup.add(root);
        setIsLoadingModel(false);
      },
      undefined,
      (error) => {
        console.error('Error cargando modelo GLB en Hero:', error);
        setIsLoadingModel(false);
      }
    );

    // 7. Control de arrastre táctil / mouse (Giro 360° en X e Y solo al dar clic)
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    const autoRotationSpeed = 0.18;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevPointerX;
      const deltaY = e.clientY - prevPointerY;

      const sensitivity = 0.0075;
      targetRotY += deltaX * sensitivity;
      targetRotX += deltaY * sensitivity;

      // Limitar inclinación vertical (arriba y abajo) para ergonomía de vista
      const maxPitch = Math.PI * 0.42;
      targetRotX = Math.max(-maxPitch, Math.min(maxPitch, targetRotX));

      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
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
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // 8. Visibility Observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // 9. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 10. Bucle de Animación continuo y suave
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.1);

      // Rotación continua lenta cuando no se está arrastrando
      if (!isDragging) {
        targetRotY += autoRotationSpeed * delta;
      }

      // Amortiguación fluida (damping)
      currentRotX += (targetRotX - currentRotX) * 0.12;
      currentRotY += (targetRotY - currentRotY) * 0.12;

      modelGroup.rotation.x = currentRotX;
      modelGroup.rotation.y = currentRotY;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      container.removeEventListener('pointerdown', onPointerDown);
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

      {/* Canvas 3D completamente integrado, limpio, sin bordes ni paneles superfluos */}
      <div
        ref={mountRef}
        className="w-full h-full min-h-[460px] lg:min-h-[580px] relative pointer-events-auto cursor-grab active:cursor-grabbing touch-none"
        aria-label="Modelo 3D interactivo PUMAKER"
        role="img"
      />
    </div>
  );
};
