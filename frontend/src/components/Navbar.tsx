import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Search,
  Home as HomeIcon,
  Compass,
  GraduationCap,
  FolderGit2,
  Cpu,
  Layers,
  Users
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const baseUrl = (import.meta as any).env?.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  // Navegación minimalista requerida: Inicio, Explorar, Aprende, Proyectos, Simuladores, Recursos y Comunidad
  const navLinks = [
    { name: 'Inicio', path: '/', icon: HomeIcon },
    { name: 'Explorar', path: '/explorar', icon: Compass },
    { name: 'Aprende', path: '/aprende', icon: GraduationCap },
    { name: 'Proyectos', path: '/proyectos', icon: FolderGit2 },
    { name: 'Simuladores', path: '/simuladores', icon: Cpu },
    { name: 'Recursos', path: '/recursos', icon: Layers },
    { name: 'Comunidad', path: '/comunidad', icon: Users },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/' || location.pathname === '';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100/90 text-slate-800 transition-all">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Identidad Institucional: Escudo UNAM + Logo PUMAKER + PC PUMA */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3 group select-none">
              {/* Escudo oficial UNAM */}
              <img
                src={`${cleanBaseUrl}images/unam_escudo.png`}
                alt="Escudo Universidad Nacional Autónoma de México"
                className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />

              <div className="h-6 w-px bg-slate-200" />

              {/* Logo PUMAKER */}
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-black text-xl tracking-tight text-slate-900 font-sans">
                  PUMA<span className="text-puma-gold">KER</span>
                </span>
              </div>

              {/* Tag PC PUMA · UNAM */}
              <span className="hidden sm:inline-block text-xs font-semibold text-slate-500 tracking-wider">
                | PC PUMA · UNAM
              </span>
            </Link>
          </div>

          {/* Menú principal de escritorio (Centrado y minimalista) */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#0B1320] text-white shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {active && Icon && <Icon className="w-3.5 h-3.5 text-puma-gold" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Búsqueda discreta a la derecha (Sin botón de login ni usuario) */}
          <div className="flex items-center gap-2">
            <Link
              to="/explorar"
              className="p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Buscar en PUMAKER"
              aria-label="Buscar"
            >
              <Search className="w-4 h-4 text-slate-700" />
            </Link>

            {/* Botón menú móvil */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Abrir menú"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-100 py-3 px-2 space-y-1 bg-white/95 backdrop-blur-md">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0B1320] text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4 text-puma-gold" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
};
