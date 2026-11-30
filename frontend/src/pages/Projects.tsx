import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { Project, Category } from '../types';
import { ProjectCard } from '../components/ProjectCard';
import {
  FolderGit2,
  Search,
  SlidersHorizontal,
  X,
  Layers,
  Cpu,
  Scissors,
  Printer,
  Sparkles,
  BookOpen,
  Video
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'todos';
  const level = searchParams.get('level') || 'todos';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [projRes, catsRes] = await Promise.all([
          api.getProjects({
            q,
            category: category !== 'todos' ? category : '',
            level: level !== 'todos' ? level : '',
            limit: '50'
          }),
          api.getCategories()
        ]);
        if (projRes.success) setProjects(projRes.data);
        if (catsRes.success) setCategories(catsRes.data);
      } catch (err) {
        console.error('Error al cargar proyectos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [q, category, level]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'todos') {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  // Conteo por categoría
  const categoryChips = [
    { id: 'todos', label: 'Todos los proyectos', count: 15, icon: Layers },
    { id: 'impresion-3d', label: 'Impresión 3D', count: 5, icon: Printer },
    { id: 'corte-laser', label: 'Corte Láser', count: 4, icon: Scissors },
    { id: 'electronica', label: 'Electrónica y Robótica', count: 3, icon: Cpu },
    { id: 'vinil', label: 'Corte de Vinil', count: 2, icon: Scissors },
    { id: 'inteligencia-artificial', label: 'IA y Colaborativo', count: 1, icon: Sparkles }
  ];

  const hasActiveFilters = Boolean(q || (category && category !== 'todos') || (level && level !== 'todos'));

  return (
    <div className="bg-slate-50/60 min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">

        {/* Hero / Cabecera Minimalista */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-puma-gold/10 via-amber-100/20 to-transparent rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider border border-slate-200/70">
              <FolderGit2 className="w-3.5 h-3.5 text-puma-gold" />
              <span>Proyectos Maker · Cultura DIY & Fabricación Digital</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              De la idea al objeto.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Explora proyectos, experimenta con herramientas, aprende nuevas técnicas y convierte ideas en creaciones reales. Desde tu primer circuito hasta piezas fabricadas digitalmente en el laboratorio.
            </p>

            {/* Indicadores rápidos de laboratorio */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <span className="block text-xl font-black text-slate-900">15</span>
                <span className="text-[11px] font-medium text-slate-500">Proyectos guiados</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <span className="block text-xl font-black text-puma-gold">5</span>
                <span className="text-[11px] font-medium text-slate-500">Áreas Maker</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <span className="block text-xl font-black text-slate-900">31</span>
                <span className="text-[11px] font-medium text-slate-500">Videos y tutoriales</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <span className="block text-xl font-black text-emerald-600">100%</span>
                <span className="text-[11px] font-medium text-slate-500">Acceso libre y abierto</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Filtros y Chips */}
        <div className="space-y-4">
          {/* Category Chips Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoryChips.map((chip) => {
              const Icon = chip.icon;
              const isActive = (chip.id === 'todos' && (!category || category === 'todos')) || category === chip.id;
              return (
                <button
                  key={chip.id}
                  onClick={() => updateParam('category', chip.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-puma-dark text-white shadow-sm ring-1 ring-puma-gold/50'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80 shadow-xs'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-puma-gold' : 'text-slate-400'}`} />
                  <span>{chip.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-puma-gold text-puma-dark' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {chip.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Barra de Búsqueda y Selector de Nivel */}
          <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por nombre, tecnología, software o material (ej. Fusion 360, MDF, Arduino)..."
                value={q}
                onChange={(e) => updateParam('q', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-puma-gold/40 focus:border-puma-gold transition-all"
              />
              {q && (
                <button
                  onClick={() => updateParam('q', '')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium whitespace-nowrap hidden sm:flex">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span>Nivel:</span>
              </div>
              <select
                value={level}
                onChange={(e) => updateParam('level', e.target.value)}
                className="text-xs py-2.5 px-3 rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-puma-gold/40 w-full sm:w-auto"
              >
                <option value="todos">Todos los niveles</option>
                <option value="inicial">Inicial</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
              </select>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-slate-500 hover:text-red-600 font-semibold px-3 py-2 rounded-xl hover:bg-red-50 transition-colors whitespace-nowrap flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Estado y Cuadrícula de Proyectos */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Mostrando <strong className="text-slate-800">{projects.length}</strong> {projects.length === 1 ? 'proyecto' : 'proyectos'}
              {hasActiveFilters && ' con los filtros seleccionados'}
            </span>
            <span className="hidden sm:inline">Haz clic en cualquier proyecto para abrir su guía completa con videos</span>
          </div>

          {loading ? (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-200/80 shadow-sm">
              <div className="w-10 h-10 border-4 border-puma-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm font-semibold text-slate-700">Cargando catálogo Maker...</p>
              <p className="text-xs text-slate-400 mt-1">Preparando modelos, materiales y guías paso a paso</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-puma-gold mx-auto flex items-center justify-center">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No se encontraron proyectos</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No hay resultados para tu búsqueda. Prueba buscando con otros términos como "3D", "Láser", "Arduino" o "Caja".
              </p>
              <button
                onClick={clearFilters}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-puma-dark bg-puma-gold hover:bg-amber-400 rounded-xl transition-colors shadow-sm"
              >
                <span>Restablecer filtros</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {projects.map((proj) => (
                <ProjectCard key={proj.id} project={proj} />
              ))}
            </div>
          )}
        </div>

        {/* Banner Inferior: Cultura Maker UNAM */}
        <div className="bg-gradient-to-r from-slate-900 to-puma-dark rounded-3xl p-8 sm:p-10 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-puma-gold text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Aprende · Experimenta · Comparte</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              ¿Listo para fabricar en el laboratorio PUMAKER?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Cada ficha técnica incluye listas de insumos, parámetros de corte o impresión, código fuente y advertencias de seguridad para que construyas con confianza.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-mono bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              PC PUMA · UNAM
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
