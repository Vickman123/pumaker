// Datos y gestor de estado local para el prototipo de Portal Institucional PUMAKER (/test)
// Permite probar Control Maestro, Entidades UNAM, Agendamiento de Talleres/Espacios,
// Seguimiento de Proyectos, Publicación de Logros por Entidad y KPIs por las 4 Áreas UNAM.

export type UnamAreaId = 1 | 2 | 3 | 4;

export interface UnamAreaMeta {
  id: UnamAreaId;
  shortName: string;
  name: string;
  description: string;
  badgeColor: string;
  borderColor: string;
  bgSoft: string;
  accentHex: string;
}

export const UNAM_AREAS: UnamAreaMeta[] = [
  {
    id: 1,
    shortName: 'Área 1',
    name: 'Ciencias Físico-Matemáticas y de las Ingenierías',
    description:
      'Robótica, mecatrónica, CAD/CAM paramétrico, energías limpias, simulaciones FEM e inteligencia artificial aplicada.',
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
    borderColor: 'border-blue-200 hover:border-blue-400',
    bgSoft: 'bg-blue-50/40',
    accentHex: '#2563EB'
  },
  {
    id: 2,
    shortName: 'Área 2',
    name: 'Ciencias Biológicas, Químicas y de la Salud',
    description:
      'Dispositivos biomédicos y prótesis impresas en 3D, modelado molecular didáctico, biotecnología y sensores ambientales.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    borderColor: 'border-emerald-200 hover:border-emerald-400',
    bgSoft: 'bg-emerald-50/40',
    accentHex: '#059669'
  },
  {
    id: 3,
    shortName: 'Área 3',
    name: 'Ciencias Sociales',
    description:
      'Movilidad urbana, señalética inteligente, emprendimiento social, economía creativa y soluciones comunitarias de alto impacto.',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    borderColor: 'border-amber-200 hover:border-amber-400',
    bgSoft: 'bg-amber-50/40',
    accentHex: '#D97706'
  },
  {
    id: 4,
    shortName: 'Área 4',
    name: 'Humanidades y de las Artes',
    description:
      'Diseño industrial y gráfico, escenografía luminosa interactiva, joyería digital, gráfica en vinil y preservación cultural.',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
    borderColor: 'border-purple-200 hover:border-purple-400',
    bgSoft: 'bg-purple-50/40',
    accentHex: '#7C3AED'
  }
];

// Mapeo oficial de los 15 proyectos base a las 4 Áreas del Conocimiento UNAM
export const PROJECT_UNAM_AREA_MAP: Record<string, UnamAreaId> = {
  p2: 1,  // La mejor aspa para un parque eólico
  p4: 1,  // Sujetalibros por optimización topológica (Fusion + IA)
  p9: 1,  // Máquina caminante cortada a láser
  p12: 1, // Robot laberinto con Arduino
  p15: 1, // IA para todos: Teachable Machine + micro:bit

  p5: 2,  // Brazo protésico Unlimbited (e-NABLE)
  p8: 2,  // Modelos moleculares (MDF cortado a láser)
  p11: 2, // Estación meteorológica con DHT11 y LCD

  p7: 3,  // Caja con uniones de dedos
  p10: 3, // Semáforo Arduino con botón peatonal
  p14: 3, // Playera con vinil termotransferible (HTV)

  p1: 4,  // Sello de cera impreso en 3D
  p3: 4,  // Sable de luz LED impreso en 3D
  p6: 4,  // Llavero colgante cortado a láser
  p13: 4  // Calcomanía de pared en vinil
};

export function getUnamAreaForProject(projectIdOrSlug: string): UnamAreaId {
  if (PROJECT_UNAM_AREA_MAP[projectIdOrSlug]) {
    return PROJECT_UNAM_AREA_MAP[projectIdOrSlug];
  }
  const prefix = projectIdOrSlug.split('-')[0];
  return PROJECT_UNAM_AREA_MAP[prefix] || 1;
}

export type PortalRole = 'MASTER_ADMIN' | 'ENTITY_ADMIN';

export interface PortalEntity {
  id: string;
  name: string;
  acronym: string;
  unamArea: UnamAreaId;
  campus: string;
  adminEmail: string;
  coordinator: string;
  active: boolean;
  annualProjectGoal: number;
  annualWorkshopGoal: number;
  createdAt: string;
}

export interface PortalSpaceOrWorkshop {
  id: string;
  entityId: string;
  kind: 'espacio' | 'taller';
  title: string;
  equipment: string;
  capacity: number;
  schedule: string;
  modality: 'Presencial' | 'Híbrido' | 'Virtual';
  status: 'Disponible' | 'Cupo lleno' | 'Mantenimiento';
}

export interface PortalBooking {
  id: string;
  spaceId: string;
  entityId: string;
  requesterName: string;
  requesterEmail: string;
  date: string;
  timeSlot: string;
  attendees: number;
  purpose: string;
  status: 'Confirmada' | 'En curso' | 'Completada' | 'Cancelada';
}

export type TrackingStage = 'Idea' | 'Prototipado' | 'Validación' | 'Completado';

export interface PortalManagedProject {
  id: string;
  slug?: string;
  title: string;
  entityId: string;
  unamArea: UnamAreaId;
  makerCategory: string;
  summary: string;
  authorTeam: string;
  stage: TrackingStage;
  progressPct: number;
  isAchievementPublished: boolean;
  achievementTitle?: string;
  achievementDescription?: string;
  impactMetric?: string;
  imageUrl: string;
  updatedAt: string;
}

export interface PortalState {
  entities: PortalEntity[];
  spaces: PortalSpaceOrWorkshop[];
  bookings: PortalBooking[];
  projects: PortalManagedProject[];
}

export const INITIAL_PORTAL_STATE: PortalState = {
  entities: [
    {
      id: 'ent-fad',
      name: 'Facultad de Artes y Diseño (FAD)',
      acronym: 'FAD',
      unamArea: 4,
      campus: 'Xochimilco / Taxco',
      adminEmail: 'maker@fad.unam.mx',
      coordinator: 'Mtra. Valeria Mendoza',
      active: true,
      annualProjectGoal: 12,
      annualWorkshopGoal: 18,
      createdAt: '2026-08-15'
    },
    {
      id: 'ent-fi',
      name: 'Facultad de Ingeniería (FI)',
      acronym: 'FI',
      unamArea: 1,
      campus: 'Ciudad Universitaria',
      adminEmail: 'lab@ingenieria.unam.mx',
      coordinator: 'Ing. Diego Castellanos',
      active: true,
      annualProjectGoal: 20,
      annualWorkshopGoal: 24,
      createdAt: '2026-08-15'
    },
    {
      id: 'ent-fq',
      name: 'Facultad de Química (FQ)',
      acronym: 'FQ',
      unamArea: 2,
      campus: 'Ciudad Universitaria',
      adminEmail: 'prototipos@quimica.unam.mx',
      coordinator: 'Dra. Sofía Alarcón',
      active: true,
      annualProjectGoal: 10,
      annualWorkshopGoal: 14,
      createdAt: '2026-09-02'
    },
    {
      id: 'ent-fcpys',
      name: 'Facultad de Ciencias Políticas y Sociales',
      acronym: 'FCPyS',
      unamArea: 3,
      campus: 'Ciudad Universitaria',
      adminEmail: 'innovacion@politicas.unam.mx',
      coordinator: 'Lic. Emiliano Torres',
      active: true,
      annualProjectGoal: 10,
      annualWorkshopGoal: 12,
      createdAt: '2026-09-10'
    }
  ],
  spaces: [
    {
      id: 'spc-1',
      entityId: 'ent-fad',
      kind: 'espacio',
      title: 'Taller PC PUMA FAD · Impresión 3D y Láser',
      equipment: 'Bambu Lab A1, Prusa MK4, Cortadora Láser CO2 80W, Silhouette Cameo 5',
      capacity: 14,
      schedule: 'Lun–Vie · 09:00 a 18:00 h',
      modality: 'Presencial',
      status: 'Disponible'
    },
    {
      id: 'spc-2',
      entityId: 'ent-fi',
      kind: 'taller',
      title: 'Taller Intensivo: Robótica Móvil y Telemetría ESP32',
      equipment: 'Estaciones de soldadura, osciloscopios, kits rover 4WD',
      capacity: 20,
      schedule: 'Mar y Jue · 11:00 a 13:30 h',
      modality: 'Presencial',
      status: 'Disponible'
    },
    {
      id: 'spc-3',
      entityId: 'ent-fq',
      kind: 'taller',
      title: 'Fabricación de Modelos Moleculares y Sensores Ambientales',
      equipment: 'Cortadora Láser, sensores DHT22/CO2, Arduino Uno',
      capacity: 16,
      schedule: 'Mié · 15:00 a 17:00 h',
      modality: 'Híbrido',
      status: 'Disponible'
    },
    {
      id: 'spc-4',
      entityId: 'ent-fcpys',
      kind: 'espacio',
      title: 'Laboratorio de Medios, Podcast & Gráfica Comunitaria',
      equipment: 'Cámaras mirrorless, micrófonos Shure, plancha térmica HTV',
      capacity: 12,
      schedule: 'Lun–Vie · 10:00 a 17:00 h',
      modality: 'Presencial',
      status: 'Disponible'
    }
  ],
  bookings: [
    {
      id: 'bkg-1',
      spaceId: 'spc-1',
      entityId: 'ent-fad',
      requesterName: 'Colectivo Gráfica Experimental',
      requesterEmail: 'grafica@fad.unam.mx',
      date: '2026-12-11',
      timeSlot: '10:00 - 12:00',
      attendees: 8,
      purpose: 'Corte láser de prototipos de señalética inclusiva Braille',
      status: 'Confirmada'
    },
    {
      id: 'bkg-2',
      spaceId: 'spc-2',
      entityId: 'ent-fi',
      requesterName: 'Equipo PUMA Robotics',
      requesterEmail: 'robotics@ingenieria.unam.mx',
      date: '2026-12-12',
      timeSlot: '11:00 - 13:30',
      attendees: 14,
      purpose: 'Calibración de sensores ultrasónicos y PID para rover escolar',
      status: 'En curso'
    },
    {
      id: 'bkg-3',
      spaceId: 'spc-3',
      entityId: 'ent-fq',
      requesterName: 'Laboratorio BioMaker',
      requesterEmail: 'biomaker@quimica.unam.mx',
      date: '2026-12-10',
      timeSlot: '15:00 - 17:00',
      attendees: 11,
      purpose: 'Corte por lotes de modelos moleculares de cafeína y aspirina',
      status: 'Completada'
    }
  ],
  projects: [
    {
      id: 'mp-1',
      slug: 'p5-brazo-protesico-unlimbited-e',
      title: 'Prótesis Pediátrica Modular 3D (Red e-NABLE UNAM)',
      entityId: 'ent-fq',
      unamArea: 2,
      makerCategory: 'Impresión 3D',
      summary: 'Fabricación paramétrica de mano y antebrazo funcional termomoldeado en PLA grado seguro.',
      authorTeam: 'Brigada BioMaker · FQ + Medicina',
      stage: 'Completado',
      progressPct: 100,
      isAchievementPublished: true,
      achievementTitle: 'Logro Destacado · 14 Prótesis Funcionales Entregadas',
      achievementDescription:
        'Proyecto colaborativo entre Química, Medicina y PC PUMA que redujo en 85% el costo de prótesis infantiles mediante manufactura aditiva abierta.',
      impactMetric: '14 beneficiarios directos',
      imageUrl: 'images/projects/p5-brazo-protesico-unlimbited-e.jpg',
      updatedAt: '2026-12-05'
    },
    {
      id: 'mp-2',
      slug: 'p1-sello-de-cera-impreso-en-3d-f',
      title: 'Sistema de Señalética Táctil y Sellos Editoriales 3D',
      entityId: 'ent-fad',
      unamArea: 4,
      makerCategory: 'Impresión 3D',
      summary: 'Sellos de grabado editorial y placas Braille para galerías universitarias de la FAD.',
      authorTeam: 'Taller de Diseño Digital FAD',
      stage: 'Completado',
      progressPct: 100,
      isAchievementPublished: true,
      achievementTitle: 'Logro Cultural · Galería Accesible FAD',
      achievementDescription:
        'Implementación completa de cédulas táctiles y sellos institucionales producidos con filamento reciclado en el laboratorio PC PUMA FAD.',
      impactMetric: '32 piezas instaladas en exposición',
      imageUrl: 'images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg',
      updatedAt: '2026-12-04'
    },
    {
      id: 'mp-3',
      slug: 'p12-robot-laberinto-con-arduino-',
      title: 'Plataforma Educativa Robótica 4-DOF y Laberinto Activo',
      entityId: 'ent-fi',
      unamArea: 1,
      makerCategory: 'Electrónica y Robótica',
      summary: 'Módulo de entrenamiento en cinemática inversa y control con servomotores para alumnos de primer ingreso.',
      authorTeam: 'Semillero Mecatrónica FI',
      stage: 'Validación',
      progressPct: 82,
      isAchievementPublished: false,
      achievementTitle: '',
      achievementDescription: '',
      impactMetric: '6 kits piloto en aula',
      imageUrl: 'images/projects/p12-robot-laberinto-con-arduino-.jpg',
      updatedAt: '2026-12-07'
    },
    {
      id: 'mp-4',
      slug: 'p10-semaforo-arduino-con-boton-p',
      title: 'Maqueta Participativa de Cruce Seguro Peatonal',
      entityId: 'ent-fcpys',
      unamArea: 3,
      makerCategory: 'Electrónica',
      summary: 'Prototipo interactivo con Arduino y sensores para talleres de movilidad urbana en escuelas públicas.',
      authorTeam: 'Laboratorio Ciudadano FCPyS',
      stage: 'Completado',
      progressPct: 100,
      isAchievementPublished: true,
      achievementTitle: 'Logro Social · 5 Talleres Escolares de Movilidad',
      achievementDescription:
        'Permitió a más de 180 estudiantes de secundaria experimentar el diseño de cruces peatonales inteligentes con tecnología abierta.',
      impactMetric: '180+ participantes en alcaldías',
      imageUrl: 'images/projects/p10-semaforo-arduino-con-boton-p.jpg',
      updatedAt: '2026-12-02'
    },
    {
      id: 'mp-5',
      title: 'Estación de Monitoreo de Calidad del Aire en Aulas',
      entityId: 'ent-fi',
      unamArea: 1,
      makerCategory: 'IoT y Electrónica',
      summary: 'Nodos ESP32 con sensores de CO2, temperatura y panel web de alertas tempranas.',
      authorTeam: 'Red PC PUMA · Ingeniería',
      stage: 'Prototipado',
      progressPct: 55,
      isAchievementPublished: false,
      imageUrl: 'images/projects/p11-estacion-meteorologica-con-d.jpg',
      updatedAt: '2026-12-08'
    }
  ]
};

const PORTAL_STORAGE_KEY = 'pumaker_portal_test_state_v1';

export function loadPortalState(): PortalState {
  try {
    const raw = localStorage.getItem(PORTAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.entities) && Array.isArray(parsed.projects)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Error loading portal test state:', err);
  }
  return INITIAL_PORTAL_STATE;
}

export function savePortalState(state: PortalState): void {
  try {
    localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Error saving portal test state:', err);
  }
}

export function resetPortalState(): PortalState {
  savePortalState(INITIAL_PORTAL_STATE);
  return INITIAL_PORTAL_STATE;
}
