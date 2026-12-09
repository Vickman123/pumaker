import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects15Data } from '../../data/projectsData';
import { api } from '../../services/api';
import {
  UNAM_AREAS,
  UnamAreaId,
  getUnamAreaForProject,
  loadPortalState,
  PortalState
} from '../../data/portalTestData';
import { getAssetUrl } from '../../utils/assetUrl';
import {
  FolderGit2,
  ArrowRight,
  Award,
  Building2,
  Sparkles,
  Atom,
  Dna,
  Users,
  Palette,
  Upload,
  LayoutDashboard
} from 'lucide-react';

const AREA_ICONS: Record<UnamAreaId, React.ReactNode> = {
  1: <Atom className="w-4 h-4 text-blue-600" />,
  2: <Dna className="w-4 h-4 text-emerald-600" />,
  3: <Users className="w-4 h-4 text-amber-600" />,
  4: <Palette className="w-4 h-4 text-purple-600" />
};

export const UnamAreasProjectsSection: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<'all' | UnamAreaId>('all');
  const [portalState, setPortalState] = useState<PortalState>(() => loadPortalState());
  const [liveProjects, setLiveProjects] = useState<any[] | null>(null);

  useEffect(() => {
    setPortalState(loadPortalState());
    api.getPortalPublicProjects().then((res) => {
      if (res && res.success && Array.isArray(res.data?.projects)) {
        setLiveProjects(res.data.projects);
      }
    });
  }, []);

  // Agrupar proyectos base + logros publicados por entidad en cada Área UNAM
  const getProjectsForArea = (areaId: UnamAreaId) => {
    if (liveProjects && liveProjects.length > 0) {
      const areaItems = liveProjects.filter((p) => Number(p.unamArea || 1) === areaId);
      const achievements = areaItems
        .filter((p) => p.isAchievementPublished)
        .map((p) => ({
          key: `live-ach-${p.id}`,
          title: p.title,
          summary: p.achievementDescription || p.summary,
          imageUrl: p.imageUrl,
          categoryLabel: p.category?.name || 'Taller Maker',
          levelOrTeam: p.authorTeam || p.level,
          timeOrImpact: p.impactMetric || p.estimatedTime,
          software: p.trackingStage || 'Completado',
          href: `/proyectos/${p.slug}`,
          isAchievement: true,
          entityAcronym: p.entity?.acronym || 'UNAM',
          achievementTitle: p.achievementTitle || 'Logro Institucional',
          achievementDescription: p.achievementDescription || p.summary
        }));

      const regular = areaItems
        .filter((p) => !p.isAchievementPublished)
        .map((p) => ({
          key: `live-proj-${p.id}`,
          title: p.title,
          summary: p.summary,
          imageUrl: p.imageUrl,
          categoryLabel: p.category?.name || 'Taller Maker',
          levelOrTeam: p.level,
          timeOrImpact: p.estimatedTime,
          software: p.software || 'Open Source',
          href: `/proyectos/${p.slug}`,
          isAchievement: false,
          entityAcronym: p.entity?.acronym || null,
          achievementTitle: '',
          achievementDescription: ''
        }));

      return [...achievements, ...regular];
    }

    const baseProjects = projects15Data
      .filter((p) => getUnamAreaForProject(p.id) === areaId)
      .map((p) => ({
        key: `base-${p.id}`,
        title: p.title,
        summary: p.summary,
        imageUrl: p.imageUrl,
        categoryLabel: p.category?.name || 'Taller Maker',
        levelOrTeam: p.level,
        timeOrImpact: p.estimatedTime,
        software: p.software || 'Open Source',
        href: `/proyectos/${p.slug}`,
        isAchievement: false,
        entityAcronym: null as string | null,
        achievementTitle: '',
        achievementDescription: ''
      }));

    // Proyectos publicados como Logro por alguna Entidad UNAM en esta Área (fallback local)
    const publishedAchievements = portalState.projects
      .filter((mp) => mp.unamArea === areaId && mp.isAchievementPublished)
      .map((mp) => {
        const entity = portalState.entities.find((e) => e.id === mp.entityId);
        return {
          key: `ach-${mp.id}`,
          title: mp.title,
          summary: mp.achievementDescription || mp.summary,
          imageUrl: mp.imageUrl,
          categoryLabel: mp.makerCategory,
          levelOrTeam: mp.authorTeam,
          timeOrImpact: mp.impactMetric || '100% Completado',
          software: mp.stage,
          href: mp.slug ? `/proyectos/${mp.slug}` : '/test/portal?tab=logros',
          isAchievement: true,
          entityAcronym: entity?.acronym || 'UNAM',
          achievementTitle: mp.achievementTitle || 'Logro Institucional',
          achievementDescription: mp.achievementDescription || mp.summary
        };
      });

    return [...publishedAchievements, ...baseProjects];
  };

  const areasToShow =
    selectedArea === 'all'
      ? UNAM_AREAS
      : UNAM_AREAS.filter((a) => a.id === selectedArea);

  const totalAchievements = liveProjects
    ? liveProjects.filter((p) => p.isAchievementPublished).length
    : portalState.projects.filter((p) => p.isAchievementPublished).length;
  const totalBaseCount = liveProjects ? liveProjects.length : projects15Data.length + totalAchievements;

  return (
    <section
      id="proyectos-unam"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 bg-white"
    >
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5 mb-1">
            <FolderGit2 className="w-3.5 h-3.5 text-puma-gold" />
            <span>03. Proyectos y Logros por Áreas del Conocimiento UNAM</span>
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-puma-dark uppercase lab-reveal-title">
            Proyectos por las 4 Áreas UNAM
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 max-w-2xl">
            Explora fichas prácticas y logros publicados por entidades académicas organizados según las cuatro áreas del conocimiento de la UNAM.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/test/portal?tab=subir"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs transition-all shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Subir Proyecto / Logro</span>
          </Link>
          <Link
            to="/test/portal"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all shadow-sm"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#E2A626]" />
            <span>Abrir Portal Entidades</span>
          </Link>
        </div>
      </div>

      {/* Selector de las 4 Áreas UNAM */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          type="button"
          onClick={() => setSelectedArea('all')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
            selectedArea === 'all'
              ? 'bg-[#1E2530] text-white border-[#1E2530] shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E2A626]" />
          <span>Todas las Áreas UNAM (4)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E2A626] text-[#1E2530] font-black">
            {totalBaseCount}
          </span>
        </button>

        {UNAM_AREAS.map((area) => {
          const itemsCount = getProjectsForArea(area.id).length;
          const isSelected = selectedArea === area.id;
          return (
            <button
              key={area.id}
              type="button"
              onClick={() => setSelectedArea(area.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 border ${
                isSelected
                  ? 'bg-[#1E2530] text-white border-[#1E2530] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#E2A626]'
              }`}
            >
              {AREA_ICONS[area.id]}
              <span>{area.shortName}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                  isSelected
                    ? 'bg-[#E2A626] text-[#1E2530]'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {itemsCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bloques por Área del Conocimiento UNAM */}
      <div className="space-y-12">
        {areasToShow.map((area) => {
          const areaProjects = getProjectsForArea(area.id);
          const displayItems =
            selectedArea === 'all' ? areaProjects.slice(0, 3) : areaProjects;

          return (
            <div
              key={area.id}
              className={`rounded-3xl border p-6 sm:p-8 space-y-6 transition-all ${area.bgSoft} border-slate-200/90`}
            >
              {/* Cabecera de Área */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/70 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold border ${area.badgeColor}`}
                    >
                      {AREA_ICONS[area.id]}
                      <span>{area.shortName} · UNAM</span>
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {areaProjects.length} proyectos & logros
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1E2530]">
                    {area.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                    {area.description}
                  </p>
                </div>

                {selectedArea === 'all' && areaProjects.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setSelectedArea(area.id)}
                    className="text-xs font-bold text-[#1E2530] hover:text-[#D9A027] flex items-center gap-1 shrink-0 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
                  >
                    <span>Ver todos ({areaProjects.length})</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E2A626]" />
                  </button>
                )}
              </div>

              {/* Grid de Tarjetas */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {displayItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.href}
                    className={`group rounded-2xl border bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 ${
                      item.isAchievement
                        ? 'border-amber-300 ring-1 ring-amber-200/60'
                        : 'border-slate-200 hover:border-puma-gold'
                    }`}
                  >
                    <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                      <img
                        src={getAssetUrl(item.imageUrl)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = getAssetUrl(
                            'images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg'
                          );
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-white/95 text-puma-dark border border-slate-200 shadow-xs backdrop-blur-xs">
                          {item.categoryLabel}
                        </span>

                        {item.isAchievement && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#E2A626] text-[#1E2530] shadow-sm">
                            <Award className="w-3 h-3" />
                            <span>Logro {item.entityAcronym}</span>
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white font-medium">
                        <span className="capitalize truncate max-w-[55%]">{item.levelOrTeam}</span>
                        <span>{item.timeOrImpact}</span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2.5 flex-grow flex flex-col justify-between">
                      <div>
                        {item.isAchievement && (
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#9E6E00] mb-1">
                            <Building2 className="w-3.5 h-3.5 text-[#E2A626]" />
                            <span className="truncate">{item.achievementTitle}</span>
                          </div>
                        )}
                        <h4 className="font-bold text-base text-puma-dark group-hover:text-amber-600 transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-mono text-[11px] line-clamp-1">
                          {item.software}
                        </span>
                        <span className="font-bold text-puma-dark group-hover:text-amber-600 flex items-center gap-1 group-hover:translate-x-1 transition-all">
                          {item.isAchievement ? 'Ver Logro' : 'Abrir Guía'}
                          <ArrowRight className="w-3.5 h-3.5 text-puma-gold" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
