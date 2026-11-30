import React, { useEffect } from 'react';
import { LearningRoute } from '../../data/learningRoutesData';
import { getAssetUrl } from '../../utils/assetUrl';
import {
  X,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Award,
  Sparkles,
  BookOpen,
  Wrench,
  Target,
  ArrowRight,
  Share2
} from 'lucide-react';

interface RouteDetailModalProps {
  route: LearningRoute | null;
  isOpen: boolean;
  onClose: () => void;
  completedModules: string[];
  onToggleModule: (moduleId: string) => void;
}

export const RouteDetailModal: React.FC<RouteDetailModalProps> = ({
  route,
  isOpen,
  onClose,
  completedModules,
  onToggleModule
}) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !route) return null;

  const totalMods = route.modules.length;
  const finishedMods = route.modules.filter((m) =>
    completedModules.includes(m.id)
  ).length;
  const progressPercent = totalMods > 0 ? Math.round((finishedMods / totalMods) * 100) : 0;
  const isAllDone = totalMods > 0 && finishedMods === totalMods;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80 sticky top-0 z-20">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#D9A027] uppercase">
            <Layers className="w-4 h-4 text-[#E2A626]" />
            <span>
              {route.numLabel} · {route.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-sm"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-grow">
          {/* Hero Banner inside Modal */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-gradient-to-br from-slate-50 via-white to-amber-50/30 rounded-2xl p-6 border border-slate-200/80">
            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E2A626]/15 text-[#9E6E00] border border-[#E2A626]/30">
                  {route.level}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 flex items-center gap-1 border border-slate-200/80">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {route.duration}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 flex items-center gap-1 border border-slate-200/80">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  {route.modulesCount}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2530] tracking-tight">
                {route.title}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                {route.description}
              </p>

              {/* Prerequisites & Order */}
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono text-slate-500">
                <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                  <span className="font-bold text-slate-700">Prerrequisitos:</span> {route.prerequisites}
                </div>
                <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                  <span className="font-bold text-slate-700">Secuencia:</span> {route.order}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 relative overflow-hidden rounded-xl aspect-[16/10] bg-slate-100 border border-slate-200/80 shadow-sm">
              <img
                src={getAssetUrl(route.image)}
                alt={route.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Progress Tracker Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:w-auto flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm ${
                  isAllDone
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                    : progressPercent > 0
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}
              >
                {progressPercent}%
              </div>
              <div>
                <span className="block font-bold text-sm text-[#1E2530]">
                  {isAllDone
                    ? '¡Ruta completada con éxito!'
                    : progressPercent > 0
                    ? 'Ruta en progreso'
                    : 'Ruta no iniciada'}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {finishedMods} de {totalMods} módulos completados
                </span>
              </div>
            </div>

            <div className="w-full sm:flex-1 sm:max-w-xs">
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isAllDone ? 'bg-emerald-500' : 'bg-[#E2A626]'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Section: ¿Qué aprenderás? + Al terminar sabrás */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9E6E00] font-mono">
                <Target className="w-4 h-4 text-[#E2A626]" />
                <span>¿Qué aprenderás?</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {route.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#E2A626] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e7c6b] font-mono">
                <Sparkles className="w-4 h-4 text-[#0e7c6b]" />
                <span>Al terminar sabrás…</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {route.skillsAcquired.map((skill, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#0e7c6b] shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section: Herramientas y materiales */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
              <Wrench className="w-4 h-4 text-[#E2A626]" />
              <span>Herramientas, software y materiales recomendados</span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {route.skills.map((tool, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700 shadow-2xs hover:border-[#E2A626] transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Section: Módulos de Aprendizaje */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#1E2530] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#E2A626]" />
                <span>Plan de Módulos Prácticos</span>
              </h3>
              <span className="text-xs text-slate-500 font-mono">
                Haz clic en cada módulo para marcar tu avance
              </span>
            </div>

            <div className="space-y-4">
              {route.modules.map((mod) => {
                const isModDone = completedModules.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    className={`p-5 rounded-2xl border transition-all duration-300 ${
                      isModDone
                        ? 'bg-emerald-50/40 border-emerald-300 shadow-sm'
                        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#D9A027]">
                          Paso 0{mod.index}
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-[#1E2530] mt-0.5">
                          {mod.title}
                        </h4>
                      </div>

                      <button
                        onClick={() => onToggleModule(mod.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
                          isModDone
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 hover:border-[#E2A626]'
                        }`}
                      >
                        {isModDone ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-white" />
                            <span>Módulo completado</span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4 text-slate-400" />
                            <span>Marcar como completado</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      <p>
                        <strong className="text-[#1E2530] font-semibold">Objetivo:</strong>{' '}
                        {mod.objective}
                      </p>
                      {mod.concepts && (
                        <p>
                          <strong className="text-[#1E2530] font-semibold">Conceptos clave:</strong>{' '}
                          {mod.concepts}
                        </p>
                      )}
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 space-y-1 my-2">
                        <p>
                          <strong className="text-[#9E6E00] font-semibold">Reto práctico:</strong>{' '}
                          {mod.challenge}
                        </p>
                        {mod.criterion && (
                          <p>
                            <strong className="text-[#0e7c6b] font-semibold">Criterio de logro:</strong>{' '}
                            {mod.criterion}
                          </p>
                        )}
                      </div>

                      {mod.tools && mod.tools.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {mod.tools.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600 border border-slate-200/70"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Proyecto Final & Rúbrica */}
          {route.finalProject && (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#FFFDF8] via-white to-amber-50/40 border border-amber-300/80 shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#E2A626]/20 flex items-center justify-center text-[#9E6E00]">
                  <Award className="w-5 h-5 text-[#9E6E00]" />
                </span>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9E6E00]">
                    Hito Culminante
                  </span>
                  <h4 className="text-lg font-black text-[#1E2530]">
                    Proyecto Integrador Final
                  </h4>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {route.finalProject.description}
              </p>

              {route.finalProject.rubric && route.finalProject.rubric.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-amber-200/60">
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase block">
                    Criterios de Evaluación y Calidad:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {route.finalProject.rubric.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white/90 p-3 rounded-xl border border-amber-200/80 text-xs text-slate-700 flex items-start gap-2 shadow-2xs"
                        dangerouslySetInnerHTML={{ __html: item }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section: Lecturas y Recursos */}
          {route.readings && route.readings.length > 0 && (
            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                <BookOpen className="w-4 h-4 text-[#E2A626]" />
                <span>Lecturas y Recursos del Portal PUMAKER</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                {route.readings.map((r, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ArrowRight className="w-3.5 h-3.5 text-[#E2A626] shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50/90 border-t border-slate-200/80 flex items-center justify-between sticky bottom-0 z-20">
          <div className="text-xs text-slate-500 font-mono">
            PUMAKER · Plataforma Educativa Maker UNAM
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs transition-all shadow-sm"
          >
            Listo, volver a las rutas
          </button>
        </div>
      </div>
    </div>
  );
};
