import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { Clock, Wrench, ArrowRight, Video, Sparkles } from 'lucide-react';
import { getAssetUrl } from '../utils/assetUrl';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  let stepsCount = 0;
  if (project.steps && Array.isArray(project.steps)) {
    stepsCount = project.steps.length;
  } else {
    try {
      const parsed = JSON.parse(project.stepsJson || '[]');
      stepsCount = Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      stepsCount = 0;
    }
  }

  const videoCount = project.videos?.length || 0;
  const difficultyLabel = project.difficulty || project.level || 'Inicial';
  const durationLabel = project.duration || project.estimatedTime || '2-4 horas';
  const numLabel = project.num ? `P${project.num}` : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 hover:border-puma-gold/80 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Imagen del proyecto */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={getAssetUrl(project.imageUrl)}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = getAssetUrl('images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg');
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>

        {/* Badges superiores */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            {numLabel && (
              <span className="bg-puma-dark/90 backdrop-blur-sm text-puma-gold font-mono font-bold text-[10px] px-2 py-0.5 rounded shadow">
                {numLabel}
              </span>
            )}
            <span className="bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow border border-slate-200/50">
              {project.category?.name || 'Maker'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {videoCount > 0 && (
              <span className="bg-red-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                <Video className="w-3 h-3" />
                {videoCount} {videoCount === 1 ? 'video' : 'videos'}
              </span>
            )}
            {project.featured && (
              <span className="bg-puma-gold text-puma-dark p-1 rounded-full shadow" title="Proyecto Destacado">
                <Sparkles className="w-3 h-3 fill-puma-dark" />
              </span>
            )}
          </div>
        </div>

        {/* Info inferior sobre la imagen */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="flex items-center gap-1 font-medium drop-shadow bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded">
            <Clock className="w-3 h-3 text-puma-gold" />
            {durationLabel}
          </span>
          <span className="flex items-center gap-1 font-medium drop-shadow bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded">
            <Wrench className="w-3 h-3 text-puma-gold" />
            {stepsCount > 0 ? `${stepsCount} pasos` : 'Guía práctica'}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
              {difficultyLabel}
            </span>
            {project.software && (
              <span className="text-[11px] text-slate-500 font-mono truncate">
                {project.software.split(',')[0]}
              </span>
            )}
          </div>

          <h3 className="font-bold text-base text-slate-900 group-hover:text-puma-navy transition-colors line-clamp-2 leading-snug">
            {project.title}
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3">
            {project.summary}
          </p>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {project.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded hover:bg-slate-200 transition-colors"
                >
                  #{tag}
                </span>
              ))}
              {project.tags.length > 3 && (
                <span className="text-[10px] text-slate-400 self-center">
                  +{project.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer de la tarjeta */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-medium">
            {project.materialsList?.length ? `${project.materialsList.length} materiales` : 'Materiales incluidos'}
          </span>
          <Link
            to={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-puma-navy hover:text-puma-gold group-hover:translate-x-0.5 transition-all"
          >
            <span>Ver proyecto</span>
            <ArrowRight className="w-3.5 h-3.5 text-puma-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
};
