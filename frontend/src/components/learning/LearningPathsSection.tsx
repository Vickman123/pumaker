import React, { useState, useEffect } from 'react';
import { LEARNING_ROUTES, LearningRoute } from '../../data/learningRoutesData';
import { RouteDetailModal } from './RouteDetailModal';
import { getAssetUrl } from '../../utils/assetUrl';
import {
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  CheckCircle2,
  Filter,
  Compass,
  Award
} from 'lucide-react';

const FILTER_CATEGORIES = [
  'Todas las rutas',
  'Fabricación e Impresión 3D',
  'Robótica & Electrónica',
  'Corte y Grabado Láser',
  'Medios & Contenido',
  'Diseño Digital & Web',
  'Inmersivo & IA'
] as const;

type FilterType = (typeof FILTER_CATEGORIES)[number];

const STORAGE_KEY = 'pumaker_completed_modules_v1';

interface LearningPathsSectionProps {
  id?: string;
  embedded?: boolean;
}

export const LearningPathsSection: React.FC<LearningPathsSectionProps> = ({
  id = 'rutas',
  embedded = false
}) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('Todas las rutas');
  const [activeRoute, setActiveRoute] = useState<LearningRoute | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Completed modules stored in localStorage: string array of module ids
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleToggleModule = (moduleId: string) => {
    setCompletedModules((prev) => {
      const updated = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Error saving progress to localStorage', err);
      }
      return updated;
    });
  };

  const handleOpenRoute = (route: LearningRoute) => {
    setActiveRoute(route);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Filter routes
  const filteredRoutes = LEARNING_ROUTES.filter((r) => {
    if (selectedFilter === 'Todas las rutas') return true;
    return r.category === selectedFilter;
  });

  return (
    <section
      id={id}
      className={
        embedded
          ? 'space-y-10 relative pt-2'
          : 'py-20 bg-slate-50/70 border-y border-slate-200/90 relative'
      }
    >
      <div
        className={
          embedded ? 'space-y-10' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10'
        }
      >
        {/* Encabezado Editorial Moderno */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200/80">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D9A027]">
              <Compass className="w-4 h-4 text-[#E2A626]" />
              <span>LEARNING LAB · PUMAKER</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#1E2530] tracking-tight uppercase lab-reveal-title">
              De cero a crear cosas reales.
            </h2>

            <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
              Aprende nuevas habilidades, experimenta con herramientas y desarrolla proyectos propios a través de rutas prácticas diseñadas para la comunidad maker.
            </p>
          </div>

          {/* Indicador visual distintivo */}
          <div className="flex items-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-[11px] font-mono font-bold text-[#1E2530] shadow-sm">
              <span className="text-[#E2A626]">APRENDE</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#E2A626]">EXPERIMENTA</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#E2A626]">CONSTRUYE</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#E2A626]">COMPARTE</span>
            </div>
          </div>
        </div>

        {/* Sistema de Filtros */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mr-2 shrink-0 hidden sm:flex">
            <Filter className="w-3.5 h-3.5" />
            <span>Filtrar:</span>
          </div>

          {FILTER_CATEGORIES.map((cat) => {
            const count =
              cat === 'Todas las rutas'
                ? LEARNING_ROUTES.length
                : LEARNING_ROUTES.filter((r) => r.category === cat).length;
            const isSelected = selectedFilter === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#1E2530] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-[#E2A626] text-[#1E2530] font-black'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid de Tarjetas de Rutas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRoutes.map((route) => {
            const total = route.modules.length;
            const done = route.modules.filter((m) =>
              completedModules.includes(m.id)
            ).length;
            const isCompleted = total > 0 && done === total;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <div
                key={route.id}
                onClick={() => handleOpenRoute(route)}
                className="group rounded-3xl border border-slate-200/90 bg-white hover:border-[#E2A626] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_30px_-5px_rgba(226,166,38,0.14)] flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <div>
                  {/* Imagen de la Ruta con Tags */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <img
                      src={getAssetUrl(route.image)}
                      alt={route.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Level Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/95 text-slate-800 shadow-sm backdrop-blur-xs">
                        {route.level}
                      </span>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-900/80 text-white shadow-sm backdrop-blur-xs flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#E2A626]" />
                        {route.duration}
                      </span>
                    </div>

                    {/* Number Badge at bottom-left of image */}
                    <div className="absolute bottom-2.5 left-3">
                      <span className="text-[11px] font-mono font-bold tracking-wider text-white drop-shadow-md">
                        {route.numLabel}
                      </span>
                    </div>
                  </div>

                  {/* Contenido de la Tarjeta */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="text-[10px] font-mono font-bold tracking-wider text-[#D9A027] uppercase">
                      {route.category}
                    </div>

                    <h3 className="font-black text-base sm:text-lg text-[#1E2530] group-hover:text-[#E2A626] transition-colors leading-snug line-clamp-2">
                      {route.title}
                    </h3>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {route.description}
                    </p>

                    {/* Skills Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {route.skills.slice(0, 3).map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-50 text-slate-600 border border-slate-200/80"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer de la Tarjeta con Progreso */}
                <div className="p-5 sm:p-6 pt-0 space-y-3">
                  {/* Progress Line */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>{route.modulesCount}</span>
                      {done > 0 ? (
                        <span className={isCompleted ? 'text-emerald-600 font-bold' : 'text-[#E2A626] font-bold'}>
                          {done}/{total} listos
                        </span>
                      ) : (
                        <span className="text-slate-400">Sin iniciar</span>
                      )}
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isCompleted ? 'bg-emerald-500' : 'bg-[#E2A626]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {/* Botón Acción */}
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-black text-[#1E2530] group-hover:text-[#E2A626] flex items-center gap-1.5 transition-colors">
                      {done > 0 ? 'Continuar Ruta' : 'Explorar Ruta'}
                      <ArrowRight className="w-3.5 h-3.5 text-[#E2A626] group-hover:translate-x-1 transition-transform" />
                    </span>

                    {isCompleted && (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Completada</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal de Detalle Completo de Ruta */}
      <RouteDetailModal
        route={activeRoute}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        completedModules={completedModules}
        onToggleModule={handleToggleModule}
      />
    </section>
  );
};
