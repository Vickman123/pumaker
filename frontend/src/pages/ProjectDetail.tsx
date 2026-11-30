import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Project, ProjectDetailedStep, ProjectMaterialItem, ProjectVideoItem } from '../types';
import { getAssetUrl } from '../utils/assetUrl';
import {
  ArrowLeft,
  Clock,
  Wrench,
  Cpu,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  Sparkles,
  BookOpen,
  Award,
  ListChecks,
  ShieldAlert,
  Play,
  Video,
  ChevronRight,
  RotateCcw,
  CheckSquare,
  Square,
  Flame,
  Info
} from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [related, setRelated] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados interactivos
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [checkedMaterials, setCheckedMaterials] = useState<string[]>([]);
  const [checkedValidation, setCheckedValidation] = useState<number[]>([]);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0);
  const [activeMediaTab, setActiveMediaTab] = useState<'video' | 'gallery'>('video');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      try {
        if (!slug) return;
        const res = await api.getProjectBySlug(slug);
        if (res.success && res.data) {
          const p = res.data;
          setProject(p);
          setRelated(res.related || []);
          setSelectedImage(p.imageUrl);

          // Cargar progreso persistente de LocalStorage
          try {
            const savedSteps = localStorage.getItem(`pumaker_proj_steps_${p.id}`);
            if (savedSteps) setCompletedSteps(JSON.parse(savedSteps));

            const savedMats = localStorage.getItem(`pumaker_proj_mats_${p.id}`);
            if (savedMats) setCheckedMaterials(JSON.parse(savedMats));

            const savedValid = localStorage.getItem(`pumaker_proj_valid_${p.id}`);
            if (savedValid) setCheckedValidation(JSON.parse(savedValid));
          } catch (e) {
            console.error('Error al leer LocalStorage', e);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  const toggleStep = (stepNum: number) => {
    if (!project) return;
    const updated = completedSteps.includes(stepNum)
      ? completedSteps.filter((s) => s !== stepNum)
      : [...completedSteps, stepNum];
    setCompletedSteps(updated);
    try {
      localStorage.setItem(`pumaker_proj_steps_${project.id}`, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const toggleMaterial = (matName: string) => {
    if (!project) return;
    const updated = checkedMaterials.includes(matName)
      ? checkedMaterials.filter((m) => m !== matName)
      : [...checkedMaterials, matName];
    setCheckedMaterials(updated);
    try {
      localStorage.setItem(`pumaker_proj_mats_${project.id}`, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const toggleValidation = (index: number) => {
    if (!project) return;
    const updated = checkedValidation.includes(index)
      ? checkedValidation.filter((i) => i !== index)
      : [...checkedValidation, index];
    setCheckedValidation(updated);
    try {
      localStorage.setItem(`pumaker_proj_valid_${project.id}`, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const resetProgress = () => {
    if (!project) return;
    if (window.confirm('¿Deseas reiniciar tu progreso en este proyecto?')) {
      setCompletedSteps([]);
      setCheckedMaterials([]);
      setCheckedValidation([]);
      localStorage.removeItem(`pumaker_proj_steps_${project.id}`);
      localStorage.removeItem(`pumaker_proj_mats_${project.id}`);
      localStorage.removeItem(`pumaker_proj_valid_${project.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-puma-gold border-t-transparent rounded-full animate-spin mx-auto"></div>
          <span className="text-sm font-semibold text-slate-600">Cargando guía técnica del proyecto...</span>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 text-center shadow-sm space-y-4">
          <div className="w-12 h-12 bg-amber-50 text-puma-gold rounded-full flex items-center justify-center mx-auto">
            <Info className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-800">Proyecto no encontrado</h2>
          <p className="text-xs text-slate-500">
            No se pudo localizar el proyecto solicitado. Puede haber sido renombrado o movido.
          </p>
          <Link
            to="/proyectos"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-puma-dark text-puma-gold font-bold text-xs rounded-xl hover:bg-slate-800 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al catálogo</span>
          </Link>
        </div>
      </div>
    );
  }

  // Normalizar pasos
  let steps: ProjectDetailedStep[] = [];
  if (project.steps && Array.isArray(project.steps) && project.steps.length > 0) {
    steps = project.steps;
  } else {
    try {
      const parsed = JSON.parse(project.stepsJson || '[]');
      steps = Array.isArray(parsed)
        ? parsed.map((s: any, idx: number) => ({
            step: s.step || idx + 1,
            title: s.title || `Paso ${idx + 1}`,
            detail: s.detail || s.description || '',
            tip: s.tip || s.professionalTip
          }))
        : [];
    } catch {
      steps = [];
    }
  }

  // Normalizar materiales
  const materialsList: ProjectMaterialItem[] = project.materialsList || [];
  const videosList: ProjectVideoItem[] = project.videos || [];
  const currentVideo = videosList[selectedVideoIndex] || videosList[0];

  // Cálculos de progreso
  const progressPercent = steps.length > 0 ? Math.round((completedSteps.length / steps.length) * 100) : 0;
  const materialsPercent =
    materialsList.length > 0 ? Math.round((checkedMaterials.length / materialsList.length) * 100) : 100;

  const difficulty = project.difficulty || project.level || 'Inicial';
  const duration = project.duration || project.estimatedTime || '2-4 horas';
  const projectNumber = project.num ? `PROYECTO ${project.num}` : 'PROYECTO MAKER';

  return (
    <div className="bg-slate-50/60 min-h-screen py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Barra superior de navegación */}
        <div className="flex items-center justify-between">
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-puma-dark bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-2xs transition-all hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4 text-puma-gold" />
            <span>Volver a Proyectos</span>
          </Link>

          {project.source && (
            <a
              href={project.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-puma-navy bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-2xs transition-all"
            >
              <span>Fuente: {project.source.text}</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          )}
        </div>

        {/* Hero Card del Proyecto */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-black text-puma-navy bg-slate-100 px-3 py-1 rounded-full border border-slate-200/60">
              {projectNumber}
            </span>
            <span className="bg-puma-gold text-puma-dark font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {project.category?.name}
            </span>
            <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-full">
              Dificultad: {difficulty}
            </span>
            <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-puma-gold" />
              {duration}
            </span>
            {project.license && (
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-medium px-2.5 py-1 rounded-full text-[11px]">
                {project.license}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            {project.extendedDescription || project.summary}
          </p>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Multimedia Hub: Video Player Integrado & Galería */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  Laboratorio Multimedia & Tutoriales Guiados
                </h2>
                <p className="text-xs text-slate-500">
                  {videosList.length} {videosList.length === 1 ? 'video tutorial' : 'videos tutoriales'} en alta definición seleccionados para este proyecto
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
              <button
                onClick={() => setActiveMediaTab('video')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeMediaTab === 'video'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Videos ({videosList.length})
              </button>
              <button
                onClick={() => setActiveMediaTab('gallery')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeMediaTab === 'gallery'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Fotografía & Prototipo
              </button>
            </div>
          </div>

          {activeMediaTab === 'video' && currentVideo && (
            <div className="space-y-5">
              {/* Selector de Videos si hay más de 1 */}
              {videosList.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {videosList.map((vid, idx) => (
                    <button
                      key={vid.youtubeId || idx}
                      onClick={() => setSelectedVideoIndex(idx)}
                      className={`text-left p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                        selectedVideoIndex === idx
                          ? 'border-puma-gold bg-amber-50/40 shadow-xs ring-1 ring-puma-gold/40'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="relative w-16 h-12 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <img
                          src={vid.thumbnailUrl}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback thumbnail
                            (e.target as HTMLImageElement).src = getAssetUrl(project.imageUrl);
                          }}
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 text-white fill-white" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold text-puma-gold uppercase block">
                          Video 0{idx + 1} · {vid.channelTitle}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                          {vid.title}
                        </h4>
                        {vid.note && (
                          <p className="text-[10px] text-slate-500 truncate mt-0.5">
                            {vid.note}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Reproductor de Video Embebido */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video shadow-md border border-slate-200">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${currentVideo.youtubeId}?rel=0&modestbranding=1`}
                  title={currentVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Info del video activo */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    {currentVideo.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700">Canal: {currentVideo.channelTitle}</span>
                    {currentVideo.note && <span>• {currentVideo.note}</span>}
                  </div>
                </div>
                <a
                  href={currentVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200/80 self-start sm:self-auto shadow-2xs whitespace-nowrap"
                >
                  <Play className="w-3 h-3 fill-red-600" />
                  <span>Ver en YouTube</span>
                </a>
              </div>
            </div>
          )}

          {activeMediaTab === 'gallery' && (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 max-h-[500px] flex items-center justify-center border border-slate-200 shadow-md">
                <img
                  src={getAssetUrl(selectedImage || project.imageUrl)}
                  alt={project.title}
                  className="max-h-[500px] w-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = getAssetUrl('images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg');
                  }}
                />
              </div>

              {project.gallery && project.gallery.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  <button
                    onClick={() => setSelectedImage(project.imageUrl)}
                    className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      selectedImage === project.imageUrl ? 'border-puma-gold ring-2 ring-puma-gold/50' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={getAssetUrl(project.imageUrl)} alt="Principal" className="w-full h-full object-cover" />
                  </button>
                  {project.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        selectedImage === img ? 'border-puma-gold ring-2 ring-puma-gold/50' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={getAssetUrl(img)} alt={`Fase ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Ficha Técnica: Insumos, Herramientas y Máquinas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Materiales Interactivos (Lista con Checkboxes) */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-puma-gold flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    Materiales e Insumos ({materialsList.length})
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Marca cada elemento conforme lo tengas listo en tu mesa de trabajo
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                {checkedMaterials.length} / {materialsList.length} listos
              </span>
            </div>

            {materialsList.length > 0 ? (
              <div className="space-y-2.5">
                {materialsList.map((mat, idx) => {
                  const isChecked = checkedMaterials.includes(mat.name);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleMaterial(mat.name)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/50 border-emerald-300 text-emerald-950'
                          : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/70 text-slate-800'
                      }`}
                    >
                      <div className="mt-0.5">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex-1 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-bold ${isChecked ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                            {mat.name}
                          </span>
                          <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded-md border border-slate-200 text-slate-600 font-semibold">
                            {mat.quantity}
                          </span>
                        </div>
                        {mat.specs && (
                          <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                            {mat.specs}
                          </p>
                        )}
                        {mat.alternative && (
                          <p className="text-[10px] text-amber-700 mt-0.5 italic">
                            Alternativa: {mat.alternative}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
                {project.materials}
              </p>
            )}
          </div>

          {/* Herramientas y Entorno de Software */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Herramientas y Máquinas</h3>
                  <p className="text-[11px] text-slate-500">Equipamiento requerido en taller</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                {project.tools}
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Software & Diseño</h3>
                  <p className="text-[11px] text-slate-500">Programas y entornos digitales</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                {project.software}
              </p>
            </div>
          </div>
        </div>

        {/* Procedimiento Paso a Paso con Barra de Progreso */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="flex items-center gap-2 text-puma-gold text-xs font-bold uppercase tracking-wider mb-1">
                <ListChecks className="w-4 h-4" />
                <span>Instrucciones de Fabricación</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Procedimiento Paso a Paso ({steps.length} etapas)
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-xs font-bold text-slate-900 block">
                  {completedSteps.length} de {steps.length} pasos ({progressPercent}%)
                </span>
                <span className="text-[10px] text-slate-400">Progreso guardado automáticamente</span>
              </div>
              {completedSteps.length > 0 && (
                <button
                  onClick={resetProgress}
                  title="Reiniciar progreso"
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Barra visual de avance */}
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-puma-gold via-amber-400 to-emerald-500 h-3 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Lista de Pasos */}
          <div className="space-y-4">
            {steps.map((st) => {
              const stepNum = st.step;
              const isDone = completedSteps.includes(stepNum);

              return (
                <div
                  key={stepNum}
                  className={`rounded-2xl border transition-all p-5 sm:p-6 ${
                    isDone
                      ? 'bg-emerald-50/40 border-emerald-300'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleStep(stepNum)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-puma-gold hover:text-puma-dark text-slate-700 border border-slate-200'
                      }`}
                      title={isDone ? 'Marcar como pendiente' : 'Marcar como completado'}
                    >
                      {isDone ? <CheckCircle2 className="w-5 h-5" /> : stepNum}
                    </button>

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className={`text-sm sm:text-base font-bold ${isDone ? 'text-emerald-950' : 'text-slate-900'}`}>
                          {st.title}
                        </h3>
                        {isDone && (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md self-start sm:self-auto">
                            Completado
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {st.detail}
                      </p>

                      {st.tip && (
                        <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/70 text-xs text-amber-950 flex items-start gap-2 mt-2">
                          <Lightbulb className="w-4 h-4 text-puma-gold flex-shrink-0 mt-0.5" />
                          <div className="flex-1 leading-snug">
                            <strong className="font-bold">Tip de taller: </strong>
                            {st.tip}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {progressPercent === 100 && (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-2 shadow-xs">
              <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-emerald-950">
                ¡Felicidades! Has completado todas las etapas de fabricación
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Verifica el resultado esperado a continuación y realiza el checklist de pruebas antes de documentar tu prototipo.
              </p>
            </div>
          )}
        </div>

        {/* Sección Pedagógica & STEAM Enriquecida */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* ¿Qué aprenderás? */}
          {project.whatWillLearn && project.whatWillLearn.length > 0 && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">¿Qué aprenderás?</h3>
                  <p className="text-[11px] text-slate-500">Competencias STEAM y técnicas desarrolladas</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {project.whatWillLearn.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-puma-gold flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Aplicación en el Mundo Real */}
          {project.realWorldApplication && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-puma-gold flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">Aplicación en el Mundo Real</h3>
                  <p className="text-[11px] text-slate-500">Impacto en la industria y el diseño contemporáneo</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                {project.realWorldApplication}
              </p>
            </div>
          )}

          {/* Tips Clave para Principiantes */}
          {project.beginnerTips && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">Tips para Principiantes</h3>
                  <p className="text-[11px] text-slate-500">Evita los tropiezos más comunes de primera vez</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                {project.beginnerTips}
              </p>
            </div>
          )}

          {/* Retos Avanzados y Variantes */}
          {(project.variantsAndCustomization || project.advancedChallenges) && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">Personalización y Retos</h3>
                  <p className="text-[11px] text-slate-500">Lleva el proyecto al siguiente nivel</p>
                </div>
              </div>
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                {project.variantsAndCustomization && (
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                    <strong className="text-slate-900 block mb-1">Variantes de diseño:</strong>
                    <span>{project.variantsAndCustomization}</span>
                  </div>
                )}
                {project.advancedChallenges && (
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                    <strong className="text-slate-900 block mb-1">Reto avanzado:</strong>
                    <span>{project.advancedChallenges}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Checklist de Pruebas y Validación */}
        {project.testingChecklist && project.testingChecklist.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">Checklist de Validación Técnica</h3>
                  <p className="text-[11px] text-slate-500">Verifica que tu pieza cumpla los estándares de calidad esperados</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                {checkedValidation.length} / {project.testingChecklist.length} superadas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.testingChecklist.map((check, idx) => {
                const isPassed = checkedValidation.includes(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleValidation(idx)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isPassed
                        ? 'bg-teal-50/50 border-teal-300 text-teal-950'
                        : 'bg-slate-50/60 border-slate-200 hover:bg-slate-100/60 text-slate-800'
                    }`}
                  >
                    <div className="mt-0.5">
                      {isPassed ? (
                        <CheckSquare className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      )}
                    </div>
                    <span className={`text-xs ${isPassed ? 'font-bold text-teal-900' : 'text-slate-700'}`}>
                      {check}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Resultado Esperado y Advertencias de Seguridad */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Resultado Esperado */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
            <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-puma-gold" />
              <span>Resultado Esperado</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
              {project.expectedResult}
            </p>
          </div>

          {/* Protocolo de Seguridad en Taller */}
          <div className="bg-amber-50/70 rounded-3xl border border-amber-200/80 shadow-sm p-6 sm:p-8 space-y-3">
            <h3 className="text-sm sm:text-base font-black text-amber-950 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Seguridad en Taller y Cuidados</span>
            </h3>
            {project.warnings && project.warnings.length > 0 ? (
              <ul className="space-y-2">
                {project.warnings.map((warn, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-amber-900/90">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{warn}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-amber-900 leading-relaxed">
                Utiliza siempre equipo de protección personal (lentes de seguridad y ventilación adecuada). Nunca desatiendas máquinas en funcionamiento y mantén tu área despejada.
              </p>
            )}
          </div>
        </div>

        {/* Proyectos Relacionados */}
        {related.length > 0 && (
          <div className="space-y-5 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Continúa tu Ruta Maker
                </h3>
                <p className="text-xs text-slate-500">Otros proyectos en esta área o disciplinas complementarias</p>
              </div>
              <Link to="/proyectos" className="text-xs text-puma-gold font-bold hover:underline">
                Ver todos los proyectos →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/proyectos/${r.slug}`}
                  className="bg-white p-4 rounded-2xl border border-slate-200/90 hover:border-puma-gold/80 transition-all flex items-center gap-3.5 shadow-2xs hover:shadow-xs group"
                >
                  <img
                    src={getAssetUrl(r.imageUrl)}
                    alt={r.title}
                    className="w-16 h-16 object-cover rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = getAssetUrl('images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg');
                    }}
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-puma-gold uppercase block">
                      {r.category?.name || 'Maker'}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 group-hover:text-puma-navy truncate mt-0.5">
                      {r.title}
                    </h4>
                    <span className="text-[10px] text-slate-500 capitalize block mt-0.5">
                      {r.difficulty || r.level} · {r.duration || r.estimatedTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
