import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { PlatformStats, Category, Resource, Project, LearningPath, Video } from '../types';
import { getAssetUrl } from '../utils/assetUrl';
import { VideoModal } from '../components/VideoModal';
import { MakerLabHeroCanvas } from '../components/canvas/MakerLabHeroCanvas';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Compass,
  FolderGit2,
  Sparkles,
  ArrowRight,
  Cpu,
  Box,
  Flame,
  Bot,
  Video as VideoIcon,
  Palette,
  Glasses,
  Code2,
  Recycle,
  FlaskConical,
  Play,
  Layers,
  Wrench,
  Calculator,
  Terminal,
  Activity,
  CheckCircle2,
  ChevronRight,
  Sliders,
  Award,
  GraduationCap,
  Users
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [, setCategories] = useState<Category[]>([]);
  const [, setFeaturedResources] = useState<Resource[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [featuredVideos, setFeaturedVideos] = useState<Video[]>([]);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const tagHeaderRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const btnLeftRef = useRef<HTMLDivElement>(null);
  const btnRightRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, catsRes, resRes, projRes, pathsRes, vidsRes] = await Promise.all([
          api.getStats(),
          api.getCategories(),
          api.getResources({ featured: 'true', limit: '6' }),
          api.getProjects({ featured: 'true', limit: '6' }),
          api.getLearningPaths(),
          api.getVideos({ featured: 'true', limit: '4' })
        ]);

        if (statsRes.success) setStats(statsRes.data);
        if (catsRes.success) setCategories(catsRes.data);
        if (resRes.success) setFeaturedResources(resRes.data);
        if (projRes.success) setFeaturedProjects(projRes.data);
        if (pathsRes.success) setLearningPaths(pathsRes.data);
        if (vidsRes.success) setFeaturedVideos(vidsRes.data);
      } catch (err) {
        console.error('Error cargando datos de inicio:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // GSAP Intro & Reveal Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (tagHeaderRef.current && bgTextRef.current) {
        tl.fromTo(
          tagHeaderRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.1 }
        )
          .fromTo(
            bgTextRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 1.0 },
            '-=0.6'
          );

        if (btnLeftRef.current && btnRightRef.current) {
          tl.fromTo(
            btnLeftRef.current,
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.8 },
            '-=0.5'
          ).fromTo(
            btnRightRef.current,
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 0.8 },
            '-=0.7'
          );
        }

        if (hudRef.current) {
          tl.fromTo(
            hudRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7 },
            '-=0.4'
          );
        }
      }

      const revealTitles = document.querySelectorAll('.lab-reveal-title');
      revealTitles.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }, heroRef);

    return () => ctx.revert();
  }, [loading]);

  return (
    <div className="bg-white text-slate-800 selection:bg-puma-gold selection:text-puma-dark min-h-screen">
      {/* 1. HERO — REDISEÑO PUMAKER (ROBOT FLOTANTE INTERACTIVO + ARCOS ORBITALES + BACKDROP EDITORIAL COHESIONADO) */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-between items-center overflow-hidden bg-gradient-to-b from-[#F7F8FA] via-[#F4F6F9] to-white border-b border-slate-200/60 pt-3 sm:pt-4 pb-5 sm:pb-6 select-none"
      >
        {/* Atmósfera sutil de profundidad neutra */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[380px] bg-slate-200/25 rounded-full blur-3xl pointer-events-none" />

        {/* Ciclorama sutil de estudio fotográfico infinito */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none" />
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-28 text-white/60 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
          fill="none"
        >
          <path d="M0,35 Q720,105 1440,35 L1440,120 L0,120 Z" fill="currentColor" />
        </svg>

        {/* GRUPO PRINCIPAL UNIFICADO: HEADER COHESIONADO + ESCENARIO HERO */}
        <div className="relative w-full max-w-[96vw] 2xl:max-w-[1520px] mx-auto px-2 sm:px-6 flex flex-col items-center justify-center flex-grow pt-2 sm:pt-3">

          {/* 1.A TEXTO SUPERIOR CENTRADO: DIGITAL CREATIVE LAB · UNAM (Cercano y cohesionado al Hero) */}
          <div
            ref={tagHeaderRef}
            className="w-full mx-auto px-4 z-20 flex items-center justify-center pointer-events-none mb-1 sm:mb-2"
          >
            <div className="inline-flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-mono font-bold tracking-[0.24em] text-[#28303D] uppercase">
              <span className="w-8 sm:w-16 h-[2px] bg-gradient-to-r from-transparent via-[#E2A626] to-[#E2A626] inline-block rounded-full" />
              <span className="tracking-[0.26em]">DIGITAL CREATIVE LAB · UNAM</span>
              <span className="w-8 sm:w-16 h-[2px] bg-gradient-to-l from-transparent via-[#E2A626] to-[#E2A626] inline-block rounded-full" />
            </div>
          </div>

          {/* 1.B ESCENARIO CENTRAL CON ARCOS ORBITALES, PALABRA "PUMAKER", ROBOT Y BOTONES */}
          <div className="relative w-full flex items-center justify-center min-h-[480px] sm:min-h-[560px] lg:min-h-[660px] xl:min-h-[720px]">

          {/* ARCOS ORBITALES DORADOS DE FONDO (Concéntricos, majestuosos, ocupan todo el escenario) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[1] overflow-hidden">
            <svg
              viewBox="0 0 1600 700"
              className="w-full max-w-[96vw] 2xl:max-w-[1550px] h-auto opacity-80 sm:opacity-95 translate-y-[-10%] sm:translate-y-[-5%] transition-opacity duration-700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="orbitGradOuter" x1="0%" y1="100%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D9A027" stopOpacity="0" />
                  <stop offset="12%" stopColor="#E2A626" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#F5C448" stopOpacity="0.90" />
                  <stop offset="88%" stopColor="#E2A626" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#D9A027" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="orbitGradInner" x1="0%" y1="100%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D9A027" stopOpacity="0" />
                  <stop offset="18%" stopColor="#EAA728" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#FFD25E" stopOpacity="1.0" />
                  <stop offset="82%" stopColor="#EAA728" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#D9A027" stopOpacity="0" />
                </linearGradient>

                <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Arco exterior (sutil, radio amplio) */}
              <ellipse
                cx="800"
                cy="445"
                rx="670"
                ry="265"
                stroke="url(#orbitGradOuter)"
                strokeWidth="2.2"
              />

              {/* Arco interior (luminoso, concéntrico) */}
              <ellipse
                cx="800"
                cy="455"
                rx="600"
                ry="235"
                stroke="url(#orbitGradInner)"
                strokeWidth="3.2"
                filter="url(#goldGlow)"
              />
            </svg>
          </div>

          {/* LOGO OFICIAL PUMAKER DE FONDO (z-[2]) - Fiel a la referencia institucional */}
          <div
            ref={bgTextRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[2] px-4 sm:px-8 w-full max-w-5xl lg:max-w-6xl xl:max-w-[1240px] mx-auto overflow-hidden -translate-y-16 sm:-translate-y-7 lg:-translate-y-9"
          >
            <img
              src={getAssetUrl('images/pumaker-logo-official.png')}
              alt="PUMAKER - Logo Oficial"
              className="w-full h-auto max-h-[280px] sm:max-h-[340px] lg:max-h-[400px] object-contain drop-shadow-2xs select-none pointer-events-none"
            />
          </div>

          {/* ESCENARIO 3D THREE.JS FULL-ARENA (z-10) */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-auto z-10">
            <MakerLabHeroCanvas />
          </div>

          {/* BOTONES DESKTOP FLANQUEANDO AL ROBOT CON EQUILIBRIO PERFECTO (z-20) */}
          <div className="hidden lg:flex items-center justify-between w-full max-w-5xl xl:max-w-6xl 2xl:max-w-[1400px] mx-auto px-6 xl:px-10 absolute top-[70%] -translate-y-1/2 z-20 pointer-events-none">
            {/* BOTÓN IZQUIERDO: EXPLORAR LABORATORIO */}
            <div ref={btnLeftRef} className="pointer-events-auto">
              <Link
                to="/explorar"
                className="group inline-flex items-center gap-2.5 px-7 xl:px-8 py-3.5 xl:py-4 rounded-full bg-gradient-to-r from-[#F6B738] via-[#ECA627] to-[#DF971B] hover:brightness-105 text-[#1E2530] font-black text-xs xl:text-sm uppercase tracking-wider transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-95 whitespace-nowrap border border-amber-300/60"
              >
                <span className="text-base group-hover:scale-110 transition-transform duration-200">🚀</span>
                <span className="tracking-wide">EXPLORAR LABORATORIO</span>
                <ArrowRight className="w-4 h-4 text-[#1E2530] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* BOTÓN DERECHO: INICIAR PROYECTO */}
            <div ref={btnRightRef} className="pointer-events-auto">
              <Link
                to="/proyectos"
                className="group inline-flex items-center gap-2.5 px-7 xl:px-8 py-3.5 xl:py-4 rounded-full bg-white hover:bg-slate-50 text-[#252E3B] border border-slate-200/90 font-black text-xs xl:text-sm uppercase tracking-wider transition-all duration-300 shadow-md shadow-slate-200/50 hover:shadow-lg hover:border-[#E2A024]/70 hover:scale-[1.02] active:scale-95 whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-[#E2A024] group-hover:scale-110 transition-transform duration-200" />
                <span className="tracking-wide">INICIAR PROYECTO</span>
                <ArrowRight className="w-4 h-4 text-[#252E3B] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>

        {/* 1.C BOTONES MÓVILES Y TABLETA */}
        <div className="flex lg:hidden flex-wrap items-center justify-center gap-3.5 w-full px-4 pt-1 pb-4 z-20 pointer-events-auto">
          <Link
            to="/explorar"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F6B738] via-[#ECA627] to-[#DF971B] text-[#1E2530] font-black text-xs uppercase tracking-wider shadow-md shadow-amber-500/20 active:scale-95 transition-all"
          >
            <span>🚀</span>
            <span>EXPLORAR LABORATORIO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/proyectos"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#252E3B] border border-slate-200/90 font-black text-xs uppercase tracking-wider shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-[#E2A024]" />
            <span>INICIAR PROYECTO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 1.D MÉTRICAS INFERIORES — PÍLDORA FLOTANTE MINIMALISTA */}
        <div
          ref={hudRef}
          className="w-full max-w-4xl xl:max-w-5xl mx-auto px-4 pt-3 pb-3 z-20 pointer-events-auto"
        >
          <div className="bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/40 rounded-full px-8 sm:px-12 py-4 flex items-center justify-around gap-4 sm:gap-8 text-center">
            {/* 46 Recursos */}
            <div className="flex items-center gap-3">
              <FlaskConical className="w-5 h-5 text-[#E2A024]" />
              <div className="text-left">
                <span className="block font-black text-[#1E2530] text-base sm:text-lg leading-none">
                  {stats?.totalResources || 46}
                </span>
                <span className="text-[11px] font-medium text-slate-500">Recursos</span>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200/80" />

            {/* 15 Proyectos */}
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#E2A024]" />
              <div className="text-left">
                <span className="block font-black text-[#1E2530] text-base sm:text-lg leading-none">
                  {stats?.totalProjects || 15}
                </span>
                <span className="text-[11px] font-medium text-slate-500">Proyectos</span>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200/80" />

            {/* 11 Áreas */}
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-[#E2A024]" />
              <div className="text-left">
                <span className="block font-black text-[#1E2530] text-base sm:text-lg leading-none">
                  {stats?.categoriesCount || 11}
                </span>
                <span className="text-[11px] font-medium text-slate-500">Áreas</span>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200/80" />

            {/* +1,200 Miembros */}
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#E2A024]" />
              <div className="text-left">
                <span className="block font-black text-[#1E2530] text-base sm:text-lg leading-none">
                  +1,200
                </span>
                <span className="text-[11px] font-medium text-slate-500">Miembros</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ÁREAS MAKER — ECOSISTEMA DE FABRICACIÓN & CREACIÓN */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 bg-white">
        {/* Encabezado Editorial con indicador dorado y descripción */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200/80">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D9A027] flex items-center gap-1.5 mb-1.5">
              <Layers className="w-4 h-4 text-[#D9A027]" />
              <span>01. Nodos de Conocimiento Maker</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#1E2530] tracking-tight uppercase lab-reveal-title">
              Áreas de Fabricación & Creación
            </h2>
            <div className="w-14 h-1.5 bg-[#E2A626] rounded-full mt-2.5" />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:block w-px h-12 bg-slate-200" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
              Espacios especializados de diseño, fabricación, tecnología, medios y experimentación para convertir ideas en proyectos reales.
            </p>
          </div>
        </div>

        {/* Fila 1: 2 Tarjetas Grandes (Fabricación 3D + Corte Láser) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Fabricación e Impresión 3D */}
          <Link
            to="/aprende/impresion-3d"
            className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-[#E2A626] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-5px_rgba(226,166,38,0.12)] min-h-[340px] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
              <div className="sm:col-span-7 space-y-3 z-10">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                    <Box className="w-5 h-5 text-[#E2A626]" />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase font-semibold">
                    [AREA_01 // FDM · SLA · PARAMÉTRICO]
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#1E2530] group-hover:text-[#E2A626] transition-colors leading-snug">
                  Fabricación e Impresión 3D
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
                  Modelado 3D, diseño CAD, prototipado, impresión 3D y fabricación de piezas.
                </p>
              </div>

              <div className="sm:col-span-5 flex items-center justify-center py-2 sm:py-0 relative">
                <img
                  src={getAssetUrl('images/areas/maker-3d-printing.webp')}
                  alt="Fabricación e Impresión 3D"
                  className="w-full max-h-[190px] sm:max-h-[220px] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pt-5 mt-4 flex items-center justify-between border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-500 font-medium font-mono text-[11px] sm:text-xs">
                <Layers className="w-4 h-4 text-[#E2A626]" />
                <span>6 Proyectos · OpenSCAD · Cura</span>
              </div>
              <span className="bg-[#E2A626] group-hover:bg-[#d5981d] text-[#1E2530] font-black text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm group-hover:shadow transition-all">
                <span>Entrar al Taller</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          {/* Card 2: Corte y Grabado Láser */}
          <Link
            to="/aprende/corte-laser"
            className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 flex flex-col justify-between hover:border-[#E2A626] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-5px_rgba(226,166,38,0.12)] min-h-[340px] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
              <div className="sm:col-span-7 space-y-3 z-10">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                    <Flame className="w-5 h-5 text-[#E2A626]" />
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase font-semibold">
                    [AREA_02 // CNC · LÁSER · KERF]
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#1E2530] group-hover:text-[#E2A626] transition-colors leading-snug">
                  Corte y Grabado Láser
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
                  Diseño vectorial, corte de materiales, grabado y fabricación de piezas personalizadas.
                </p>
              </div>

              <div className="sm:col-span-5 flex items-center justify-center py-2 sm:py-0 relative">
                <img
                  src={getAssetUrl('images/areas/maker-laser-cutting.webp')}
                  alt="Corte y Grabado Láser"
                  className="w-full max-h-[190px] sm:max-h-[220px] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pt-5 mt-4 flex items-center justify-between border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-500 font-medium font-mono text-[11px] sm:text-xs">
                <Layers className="w-4 h-4 text-[#E2A626]" />
                <span>6 Proyectos · SVG · Boxes.py</span>
              </div>
              <span className="bg-white hover:bg-slate-50 text-[#1E2530] border border-slate-200 group-hover:border-[#E2A626] font-black text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm transition-all">
                <span>Explorar</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E2A626]" />
              </span>
            </div>
          </Link>
        </div>

        {/* Fila 2: 2 Tarjetas Medianas (Robótica & Electrónica + Medios & Creación) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 3: Robótica & Electrónica */}
          <Link
            to="/aprende/robotica"
            className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-[#E2A626] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-5px_rgba(226,166,38,0.12)] min-h-[260px] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
              <div className="sm:col-span-7 space-y-2.5 z-10">
                <span className="w-9 h-9 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                  <Cpu className="w-4 h-4 text-[#E2A626]" />
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#1E2530] group-hover:text-[#E2A626] transition-colors leading-snug">
                  Robótica & Electrónica
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
                  Circuitos, microcontroladores, sensores, IoT, automatización, robótica y mecatrónica.
                </p>
              </div>

              <div className="sm:col-span-5 flex items-center justify-center py-2 sm:py-0 relative">
                <img
                  src={getAssetUrl('images/areas/maker-robotics-electronics.webp')}
                  alt="Robótica & Electrónica"
                  className="w-full max-h-[140px] sm:max-h-[160px] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pt-4 mt-3 flex items-center justify-between border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-500 font-medium font-mono text-[11px] sm:text-xs">
                <Layers className="w-4 h-4 text-[#E2A626]" />
                <span>10 Proyectos</span>
              </div>
              <span className="w-8 h-8 rounded-full border border-slate-200 group-hover:border-[#E2A626] text-slate-400 group-hover:text-[#E2A626] flex items-center justify-center group-hover:translate-x-0.5 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Card 4: Medios & Creación de Contenido */}
          <Link
            to="/aprende/audiovisual"
            className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-[#E2A626] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-5px_rgba(226,166,38,0.12)] min-h-[260px] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-grow">
              <div className="sm:col-span-7 space-y-2.5 z-10">
                <span className="w-9 h-9 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                  <VideoIcon className="w-4 h-4 text-[#E2A626]" />
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#1E2530] group-hover:text-[#E2A626] transition-colors leading-snug">
                  Medios & Creación de Contenido
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
                  Fotografía, video, edición, audio, podcast, streaming y producción digital.
                </p>
              </div>

              <div className="sm:col-span-5 flex items-center justify-center py-2 sm:py-0 relative">
                <img
                  src={getAssetUrl('images/areas/maker-media-creation.webp')}
                  alt="Medios & Creación de Contenido"
                  className="w-full max-h-[140px] sm:max-h-[160px] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="pt-4 mt-3 flex items-center justify-between border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-500 font-medium font-mono text-[11px] sm:text-xs">
                <Layers className="w-4 h-4 text-[#E2A626]" />
                <span>8 Proyectos</span>
              </div>
              <span className="w-8 h-8 rounded-full border border-slate-200 group-hover:border-[#E2A626] text-slate-400 group-hover:text-[#E2A626] flex items-center justify-center group-hover:translate-x-0.5 transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Fila 3: 3 Botones Compactos Horizontales (Diseño Digital + Cultura DIY + Ciencia Ciudadana) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <Link
            to="/aprende/diseno-digital"
            className="group p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#E2A626] flex items-center justify-between transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                <Palette className="w-5 h-5 text-[#E2A626]" />
              </span>
              <span className="font-bold text-sm sm:text-base text-[#1E2530] group-hover:text-[#E2A626] transition-colors">
                Diseño Digital
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#E2A626] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/aprende/sustentabilidad-diy"
            className="group p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#E2A626] flex items-center justify-between transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                <Wrench className="w-5 h-5 text-[#E2A626]" />
              </span>
              <span className="font-bold text-sm sm:text-base text-[#1E2530] group-hover:text-[#E2A626] transition-colors">
                Cultura DIY & Reparación
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#E2A626] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/aprende/ciencia-experimentacion"
            className="group p-4 sm:p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#E2A626] flex items-center justify-between transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#E2A626] shadow-sm">
                <FlaskConical className="w-5 h-5 text-[#E2A626]" />
              </span>
              <span className="font-bold text-sm sm:text-base text-[#1E2530] group-hover:text-[#E2A626] transition-colors">
                Ciencia Ciudadana
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#E2A626] group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </section>

      {/* 3. RUTAS DE APRENDIZAJE GUIADAS (BLANCO CON CONTRASTE SUAVE) */}
      <section className="py-20 bg-slate-50/80 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-puma-navy flex items-center gap-1.5 mb-1">
                <Sliders className="w-3.5 h-3.5 text-puma-gold" />
                <span>02. Progresión Continua</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-puma-dark uppercase lab-reveal-title">
                Rutas de Aprendizaje Guiadas
              </h2>
            </div>
            <span className="font-mono text-xs text-puma-navy font-semibold bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              ZERO → DISCOVER → DESIGN → BUILD → CREATE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPaths.slice(0, 4).map((lp, idx) => (
              <div
                key={lp.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-puma-gold transition-all duration-300 relative group shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 uppercase">
                      Ruta 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 capitalize">{lp.level}</span>
                  </div>

                  <div>
                    <h3 className="font-bold text-base text-puma-dark group-hover:text-amber-600 transition-colors line-clamp-1">
                      {lp.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {lp.description}
                    </p>
                  </div>

                  {/* Pasos / Hitos */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Hito de la ruta:</span>
                    <div className="flex items-center gap-1.5 text-xs text-puma-dark font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[11px] font-mono line-clamp-1">
                        {lp.steps?.[0]?.finalProject || lp.steps?.[0]?.title || 'Proyecto Integrador'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">{lp.estimatedHours ? `${lp.estimatedHours} horas` : '4 semanas'}</span>
                  <Link
                    to="/aprende"
                    className="font-bold text-puma-navy hover:text-amber-600 flex items-center gap-1 transition-colors"
                  >
                    Ver Ruta <ArrowRight className="w-3.5 h-3.5 text-puma-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GALERÍA DE PROYECTOS (15 PROYECTOS MAKER) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5 mb-1">
              <FolderGit2 className="w-3.5 h-3.5 text-puma-gold" />
              <span>03. Fichas Técnicas Reales</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-puma-dark uppercase lab-reveal-title">
              Proyectos de Creación Paso a Paso
            </h2>
          </div>
          <Link
            to="/proyectos"
            className="text-xs font-mono font-bold text-puma-navy hover:text-amber-600 hover:underline flex items-center gap-1"
          >
            Ver catálogo completo (15 Proyectos) →
          </Link>
        </div>

        {/* Galería de Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.slice(0, 6).map((proj) => (
            <Link
              key={proj.id}
              to={`/proyectos/${proj.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-puma-gold transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                <img
                  src={getAssetUrl(proj.imageUrl)}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = getAssetUrl('images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg');
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white/95 text-puma-dark border border-slate-200 shadow-sm backdrop-blur-sm">
                    {proj.category?.name || 'Taller Maker'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white font-medium">
                  <span className="capitalize">{proj.level}</span>
                  <span>{proj.estimatedTime}</span>
                </div>
              </div>

              <div className="p-5 space-y-2 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-puma-dark group-hover:text-amber-600 transition-colors line-clamp-1">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono text-[11px] line-clamp-1">
                    {proj.software || 'Open Source'}
                  </span>
                  <span className="font-bold text-puma-dark group-hover:text-amber-600 flex items-center gap-1 group-hover:translate-x-1 transition-all">
                    Abrir Guía <ArrowRight className="w-3.5 h-3.5 text-puma-gold" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. MAKER TOOLBOX — HERRAMIENTAS INTERACTIVAS Y CALCULADORAS */}
      <section className="py-20 bg-slate-50/80 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-puma-navy flex items-center gap-1.5 mb-1">
                <Calculator className="w-3.5 h-3.5 text-puma-gold" />
                <span>04. Instrumentación & Cálculo de Taller</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-puma-dark uppercase lab-reveal-title">
                Maker Toolbox & Simuladores
              </h2>
            </div>
            <Link
              to="/simuladores"
              className="text-xs font-mono font-bold text-puma-navy hover:text-amber-600 hover:underline flex items-center gap-1"
            >
              Abrir los 8 calculadores en vivo →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Calculadora de Kerf Láser',
                slug: 'simuladores',
                desc: 'Compensa la sangría del rayo láser para que tus ensambles dentados encajen a presión sin pegamento.',
                tag: 'Corte Láser'
              },
              {
                title: 'Cálculo de Volumen y Peso 3D',
                slug: 'simuladores',
                desc: 'Determina los gramos exactos de filamento PLA/PETG y el tiempo de laminación para tu pieza.',
                tag: 'Impresión 3D'
              },
              {
                title: 'Generador de Cajas Paramétricas',
                slug: 'simuladores',
                desc: 'Calcula dimensiones de caras machihembradas según el grosor del triplay o MDF.',
                tag: 'Madera & CNC'
              },
              {
                title: 'Estimador de Costos de Taller',
                slug: 'simuladores',
                desc: 'Calcula el costo real por consumo eléctrico, desgaste de boquilla y amortización de máquina.',
                tag: 'Gestión Maker'
              }
            ].map((tool, tIdx) => (
              <Link
                key={tIdx}
                to={`/${tool.slug}`}
                className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-puma-gold transition-all duration-200 flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-puma-navy font-semibold bg-blue-50 border border-blue-200 px-2 py-0.5 rounded uppercase">
                    {tool.tag}
                  </span>
                  <h3 className="font-bold text-base text-puma-dark group-hover:text-amber-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{tool.desc}</p>
                </div>
                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-puma-navy font-bold group-hover:text-amber-600">
                  <span>Usar Herramienta</span>
                  <ArrowRight className="w-3.5 h-3.5 text-puma-gold group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VIDEOTECA — VIDEOS EN ESPAÑOL VERIFICADOS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-puma-navy flex items-center gap-1.5 mb-1">
              <VideoIcon className="w-3.5 h-3.5 text-puma-gold" />
              <span>05. Formación Audiovisual</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-puma-dark uppercase lab-reveal-title">
              Videoteca Tecnológica
            </h2>
          </div>
          <Link
            to="/videoteca"
            className="text-xs font-mono font-bold text-puma-navy hover:text-amber-600 hover:underline flex items-center gap-1"
          >
            Ver videoteca completa →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredVideos.map((v) => (
            <div
              key={v.id}
              onClick={() => setActiveVideo(v)}
              className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-puma-gold transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden flex items-center justify-center">
                <img
                  src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`}
                  alt={v.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-puma-gold text-puma-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 text-[10px] font-mono bg-black/80 text-white px-2 py-0.5 rounded">
                  {v.duration || 'Video'}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="font-bold text-xs sm:text-sm text-puma-dark group-hover:text-amber-600 transition-colors line-clamp-2">
                  {v.title}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-1">{v.channelTitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal de Video */}
      {activeVideo && (
        <VideoModal
          youtubeId={activeVideo.youtubeId}
          title={activeVideo.title}
          channelTitle={activeVideo.channelTitle}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
};
