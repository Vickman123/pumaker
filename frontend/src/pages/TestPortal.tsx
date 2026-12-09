import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import {
  UNAM_AREAS,
  UnamAreaId,
  PortalState,
  PortalEntity,
  PortalSpaceOrWorkshop,
  PortalBooking,
  PortalManagedProject,
  TrackingStage,
  loadPortalState,
  savePortalState,
  resetPortalState
} from '../data/portalTestData';
import { getAssetUrl } from '../utils/assetUrl';
import {
  ShieldCheck,
  Building2,
  CalendarClock,
  Kanban,
  Upload,
  Award,
  BarChart3,
  LogOut,
  Plus,
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Download,
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  UserPlus,
  Users,
  Database,
  WifiOff,
  CheckCircle2
} from 'lucide-react';

type PortalTab = 'kpis' | 'entidades' | 'usuarios' | 'espacios' | 'seguimiento' | 'subir';

interface PortalSession {
  id: string;
  role: string; // 'superadmin' | 'admin' | 'entity_admin' | 'collaborator'
  entityId: string | null;
  userName: string;
  email: string;
  token: string;
  isLiveBackend: boolean;
}

interface PortalUserRecord {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
  entityId?: string | null;
  entity?: { id: string; acronym: string; name: string } | null;
}

const SESSION_STORAGE_KEY = 'pumaker_portal_test_session_v2';

const TEST_ACCOUNTS = [
  {
    label: 'Super Admin · Control Maestro',
    badge: 'SUPER ADMIN',
    email: 'superadmin@pumaker.unam.mx',
    pass: 'SuperAdmin2026!',
    desc: 'Control total: crear entidades, usuarios, KPIs globales, logros',
    isMaster: true
  },
  {
    label: 'Admin General PUMAKER',
    badge: 'ADMIN GLOBAL',
    email: 'admin@pumaker.unam.mx',
    pass: 'Pumaker2026!AdminSecure',
    desc: 'Acceso maestro global al portal y administración general',
    isMaster: true
  },
  {
    label: 'Admin Entidad · FAD (Área 4)',
    badge: 'ENTITY ADMIN',
    email: 'admin.fad@pumaker.unam.mx',
    pass: 'AdminFad2026!',
    desc: 'Talleres, proyectos y logros de Artes y Diseño',
    isMaster: false
  },
  {
    label: 'Admin Entidad · FI (Área 1)',
    badge: 'ENTITY ADMIN',
    email: 'admin.fi@pumaker.unam.mx',
    pass: 'AdminFi2026!',
    desc: 'Robótica, Ingeniería, seguimiento y agenda',
    isMaster: false
  },
  {
    label: 'Admin Entidad · FQ (Área 2)',
    badge: 'ENTITY ADMIN',
    email: 'admin.fq@pumaker.unam.mx',
    pass: 'AdminFq2026!',
    desc: 'BioMaker, química y salud',
    isMaster: false
  },
  {
    label: 'Admin Entidad · FCPyS (Área 3)',
    badge: 'ENTITY ADMIN',
    email: 'admin.fcpys@pumaker.unam.mx',
    pass: 'AdminFcpys2026!',
    desc: 'Innovación social y laboratorios ciudadanos',
    isMaster: false
  },
  {
    label: 'Colaborador Maker (FI)',
    badge: 'COLABORADOR',
    email: 'colaborador@pumaker.unam.mx',
    pass: 'MakerColab2026!',
    desc: 'Subir proyectos y registrar avances de seguimiento',
    isMaster: false
  }
];

const PRESET_PROJECT_IMAGES = [
  { label: 'Impresión 3D · Brazo Protésico', url: 'images/projects/p5-brazo-protesico-unlimbited-e.jpg' },
  { label: 'Impresión 3D · Sello Editorial', url: 'images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg' },
  { label: 'Robótica · Laberinto Arduino', url: 'images/projects/p12-robot-laberinto-con-arduino-.jpg' },
  { label: 'Electrónica · Estación Meteorológica', url: 'images/projects/p11-estacion-meteorologica-con-d.jpg' },
  { label: 'Social · Semáforo Peatonal', url: 'images/projects/p10-semaforo-arduino-con-boton-p.jpg' },
  { label: 'Corte Láser · Modelos Moleculares', url: 'images/projects/p8-modelos-moleculares-mdf-corta.jpg' },
  { label: 'Corte Láser · Caja Paramétrica', url: 'images/projects/p7-caja-con-uniones-de-dedos-120.jpg' }
];

const STAGES: TrackingStage[] = ['Idea', 'Prototipado', 'Validación', 'Completado'];

const isMasterRole = (role?: string) => role === 'superadmin' || role === 'admin';

export const TestPortal: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useState<PortalState>(() => loadPortalState());
  const [portalUsers, setPortalUsers] = useState<PortalUserRecord[]>([]);
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [session, setSession] = useState<PortalSession | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const rawTab = searchParams.get('tab');
  const resolvedTab: PortalTab =
    rawTab === 'entidades' ||
    rawTab === 'usuarios' ||
    rawTab === 'espacios' ||
    rawTab === 'seguimiento' ||
    rawTab === 'subir' ||
    rawTab === 'kpis'
      ? rawTab
      : rawTab === 'logros'
      ? 'subir'
      : 'kpis';

  const [activeTab, setActiveTab] = useState<PortalTab>(resolvedTab);

  useEffect(() => {
    setActiveTab(resolvedTab);
  }, [resolvedTab]);

  const switchTab = (tab: PortalTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const notify = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(null), 3500);
  };

  // Cargar datos en vivo desde localhost backend cuando existe token válido
  const syncFromBackend = useCallback(async (token: string) => {
    const res = await api.getPortalOverview(token);
    if (res && res.success && res.data) {
      setBackendOnline(true);
      const d = res.data;
      const mappedProjects: PortalManagedProject[] = (d.projects || []).map((p: any) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        entityId: p.entityId || '',
        unamArea: (Number(p.unamArea) || 1) as UnamAreaId,
        makerCategory: p.category?.name || 'Taller Maker',
        summary: p.summary,
        authorTeam: p.authorTeam || 'Equipo UNAM',
        stage: (p.trackingStage as TrackingStage) || 'Completado',
        progressPct: Number(p.progressPct ?? 100),
        isAchievementPublished: Boolean(p.isAchievementPublished),
        achievementTitle: p.achievementTitle || '',
        achievementDescription: p.achievementDescription || '',
        impactMetric: p.impactMetric || '',
        imageUrl: p.imageUrl,
        updatedAt: (p.updatedAt || '').slice(0, 10)
      }));

      const mappedEntities: PortalEntity[] = (d.entities || []).map((e: any) => ({
        id: e.id,
        name: e.name,
        acronym: e.acronym,
        unamArea: (Number(e.unamArea) || 1) as UnamAreaId,
        campus: e.campus,
        adminEmail: e.adminEmail,
        coordinator: e.coordinatorName || 'Coordinación Maker',
        active: Boolean(e.active),
        annualProjectGoal: Number(e.annualProjectGoal || 12),
        annualWorkshopGoal: Number(e.annualWorkshopGoal || 16),
        createdAt: (e.createdAt || '').slice(0, 10)
      }));

      const mappedSpaces: PortalSpaceOrWorkshop[] = (d.spaces || []).map((s: any) => ({
        id: s.id,
        entityId: s.entityId,
        kind: s.kind === 'espacio' ? 'espacio' : 'taller',
        title: s.title,
        equipment: s.equipment,
        capacity: Number(s.capacity || 15),
        schedule: s.schedule,
        modality: s.modality || 'Presencial',
        status: s.status || 'Disponible'
      }));

      const mappedBookings: PortalBooking[] = (d.bookings || []).map((b: any) => ({
        id: b.id,
        spaceId: b.spaceId,
        entityId: b.entityId,
        requesterName: b.requesterName,
        requesterEmail: b.requesterEmail,
        date: b.date,
        timeSlot: b.timeSlot,
        attendees: Number(b.attendees || 1),
        purpose: b.purpose,
        status: b.status || 'Confirmada'
      }));

      setState({
        entities: mappedEntities,
        spaces: mappedSpaces,
        bookings: mappedBookings,
        projects: mappedProjects
      });
      if (Array.isArray(d.users)) {
        setPortalUsers(d.users);
      }
      return true;
    }
    setBackendOnline(false);
    return false;
  }, []);

  useEffect(() => {
    if (session?.token && session.token !== 'local_demo_token') {
      syncFromBackend(session.token);
    }
  }, [session?.token, syncFromBackend]);

  const updateLocalState = (updater: (prev: PortalState) => PortalState) => {
    setState((prev) => {
      const next = updater(prev);
      savePortalState(next);
      return next;
    });
  };

  // === LOGIN HANDLERS ===
  const [loginEmail, setLoginEmail] = useState('superadmin@pumaker.unam.mx');
  const [loginPass, setLoginPass] = useState('SuperAdmin2026!');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const performLogin = async (email: string, password: string) => {
    setIsLoggingIn(true);
    setLoginError(null);
    const cleanEmail = email.trim().toLowerCase();

    // 1. Intentar autenticar contra el Backend Real en Localhost (/api/portal/login)
    const apiRes = await api.portalLogin({ email: cleanEmail, password });

    if (apiRes && apiRes.isLiveBackend) {
      if (apiRes.success && apiRes.token && apiRes.user) {
        const u = apiRes.user;
        const newSession: PortalSession = {
          id: u.id,
          role: u.role,
          entityId: u.entityId || null,
          userName: u.fullName || u.username,
          email: u.email,
          token: apiRes.token,
          isLiveBackend: true
        };
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
        setSession(newSession);
        setBackendOnline(true);
        await syncFromBackend(apiRes.token);
        setIsLoggingIn(false);
        return;
      } else {
        setLoginError(apiRes.message || 'Credenciales inválidas en el servidor.');
        setIsLoggingIn(false);
        return;
      }
    }

    // 2. Fallback si se está probando en GitHub Pages sin servidor backend
    const matchedTest = TEST_ACCOUNTS.find((a) => a.email.toLowerCase() === cleanEmail);
    const matchedEntity = state.entities.find((e) => e.adminEmail.toLowerCase() === cleanEmail);

    if (matchedTest) {
      const entityMapByEmail: Record<string, string> = {
        'admin.fad@pumaker.unam.mx': 'ent-fad',
        'admin.fi@pumaker.unam.mx': 'ent-fi',
        'admin.fq@pumaker.unam.mx': 'ent-fq',
        'admin.fcpys@pumaker.unam.mx': 'ent-fcpys',
        'colaborador@pumaker.unam.mx': 'ent-fi'
      };
      const newSession: PortalSession = {
        id: 'local-' + cleanEmail,
        role: matchedTest.isMaster
          ? 'superadmin'
          : cleanEmail.startsWith('colaborador')
          ? 'collaborator'
          : 'entity_admin',
        entityId: entityMapByEmail[cleanEmail] || null,
        userName: matchedTest.label,
        email: cleanEmail,
        token: 'local_demo_token',
        isLiveBackend: false
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
      setSession(newSession);
      setBackendOnline(false);
      setIsLoggingIn(false);
      return;
    }

    if (matchedEntity) {
      const newSession: PortalSession = {
        id: 'local-' + matchedEntity.id,
        role: 'entity_admin',
        entityId: matchedEntity.id,
        userName: matchedEntity.coordinator,
        email: matchedEntity.adminEmail,
        token: 'local_demo_token',
        isLiveBackend: false
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
      setSession(newSession);
      setBackendOnline(false);
      setIsLoggingIn(false);
      return;
    }

    setLoginError('Usuario no encontrado. Utiliza las cuentas de prueba disponibles.');
    setIsLoggingIn(false);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(loginEmail, loginPass);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(null);
  };

  // === FORM STATES ===
  const [newEnt, setNewEnt] = useState({
    name: '',
    acronym: '',
    unamArea: 1 as UnamAreaId,
    campus: 'Ciudad Universitaria',
    coordinatorName: '',
    adminEmail: '',
    adminPassword: 'PumakerEntity2026!',
    annualProjectGoal: 12,
    annualWorkshopGoal: 16
  });

  const [newUserForm, setNewUserForm] = useState({
    fullName: '',
    email: '',
    password: 'PumakerUser2026!',
    role: 'entity_admin',
    entityId: state.entities[0]?.id || ''
  });

  const [newSpace, setNewSpace] = useState({
    entityId: state.entities[0]?.id || 'ent-fad',
    kind: 'taller' as 'espacio' | 'taller',
    title: '',
    equipment: '',
    capacity: 15,
    schedule: 'Mié y Vie · 11:00 a 13:00 h',
    modality: 'Presencial' as 'Presencial' | 'Híbrido' | 'Virtual'
  });

  const [newBooking, setNewBooking] = useState({
    spaceId: state.spaces[0]?.id || '',
    requesterName: '',
    requesterEmail: '',
    date: '2026-12-15',
    timeSlot: '11:00 - 13:00',
    attendees: 6,
    purpose: ''
  });

  useEffect(() => {
    if (state.spaces.length > 0 && !state.spaces.some((s) => s.id === newBooking.spaceId)) {
      setNewBooking((b) => ({ ...b, spaceId: state.spaces[0].id }));
    }
    if (state.entities.length > 0 && !state.entities.some((e) => e.id === newSpace.entityId)) {
      setNewSpace((s) => ({ ...s, entityId: state.entities[0].id }));
    }
    if (state.entities.length > 0 && !newUserForm.entityId) {
      setNewUserForm((u) => ({ ...u, entityId: state.entities[0].id }));
    }
  }, [state.spaces, state.entities, newBooking.spaceId, newSpace.entityId, newUserForm.entityId]);

  const [newProj, setNewProj] = useState({
    title: '',
    entityId: session?.entityId || state.entities[0]?.id || '',
    unamArea: 1 as UnamAreaId,
    categorySlug: 'impresion-3d',
    makerCategory: 'Impresión 3D',
    authorTeam: '',
    summary: '',
    stage: 'Prototipado' as TrackingStage,
    progressPct: 60,
    imageUrl: PRESET_PROJECT_IMAGES[0].url,
    publishAsAchievement: false,
    achievementTitle: '',
    achievementDescription: '',
    impactMetric: ''
  });

  useEffect(() => {
    if (session && !isMasterRole(session.role) && session.entityId) {
      const ent = state.entities.find((e) => e.id === session.entityId);
      setNewProj((p) => ({
        ...p,
        entityId: session.entityId!,
        unamArea: ent?.unamArea || p.unamArea
      }));
    } else if (state.entities.length > 0 && !newProj.entityId) {
      setNewProj((p) => ({ ...p, entityId: state.entities[0].id }));
    }
  }, [session, state.entities, newProj.entityId]);

  // === MUTATIONS ===
  const handleCreateEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEnt.name.trim() || !newEnt.acronym.trim()) return;

    if (backendOnline && session?.token) {
      const res = await api.createPortalEntity(newEnt, session.token);
      if (res && res.success) {
        await syncFromBackend(session.token);
        notify(`Entidad ${newEnt.acronym.toUpperCase()} creada en base de datos + usuario admin generado.`);
        setNewEnt({
          name: '',
          acronym: '',
          unamArea: 1,
          campus: 'Ciudad Universitaria',
          coordinatorName: '',
          adminEmail: '',
          adminPassword: 'PumakerEntity2026!',
          annualProjectGoal: 12,
          annualWorkshopGoal: 16
        });
        return;
      }
    }

    const created: PortalEntity = {
      id: `ent-${Date.now()}`,
      name: newEnt.name.trim(),
      acronym: newEnt.acronym.trim().toUpperCase(),
      unamArea: newEnt.unamArea,
      campus: newEnt.campus.trim() || 'UNAM',
      coordinator: newEnt.coordinatorName.trim() || 'Coordinación Maker',
      adminEmail:
        newEnt.adminEmail.trim() ||
        `admin.${newEnt.acronym.trim().toLowerCase()}@pumaker.unam.mx`,
      active: true,
      annualProjectGoal: Number(newEnt.annualProjectGoal) || 10,
      annualWorkshopGoal: Number(newEnt.annualWorkshopGoal) || 12,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    updateLocalState((prev) => ({ ...prev, entities: [created, ...prev.entities] }));
    notify(`Entidad ${created.acronym} agregada (modo local).`);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserForm.email.trim() || !newUserForm.password.trim()) return;
    if (backendOnline && session?.token) {
      const res = await api.createPortalUser(newUserForm, session.token);
      if (res && res.success) {
        await syncFromBackend(session.token);
        notify(`Usuario ${newUserForm.email} (${newUserForm.role}) creado en base de datos.`);
        setNewUserForm({
          fullName: '',
          email: '',
          password: 'PumakerUser2026!',
          role: 'entity_admin',
          entityId: state.entities[0]?.id || ''
        });
        return;
      } else if (res && res.message) {
        notify(`Error: ${res.message}`);
      }
    }
  };

  const handleCreateSpace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpace.title.trim()) return;
    const targetEnt =
      session && !isMasterRole(session.role) && session.entityId
        ? session.entityId
        : newSpace.entityId;

    if (backendOnline && session?.token) {
      const res = await api.createPortalSpace({ ...newSpace, entityId: targetEnt }, session.token);
      if (res && res.success) {
        await syncFromBackend(session.token);
        notify('Nuevo espacio/taller registrado en SQLite.');
        setNewSpace({ ...newSpace, title: '', equipment: '' });
        return;
      }
    }

    const sp: PortalSpaceOrWorkshop = {
      id: `spc-${Date.now()}`,
      entityId: targetEnt,
      kind: newSpace.kind,
      title: newSpace.title.trim(),
      equipment: newSpace.equipment.trim() || 'Equipamiento Maker PC PUMA',
      capacity: Number(newSpace.capacity) || 15,
      schedule: newSpace.schedule,
      modality: newSpace.modality,
      status: 'Disponible'
    };
    updateLocalState((prev) => ({ ...prev, spaces: [sp, ...prev.spaces] }));
    setNewSpace({ ...newSpace, title: '', equipment: '' });
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBooking.requesterName.trim() || !newBooking.purpose.trim()) return;

    if (backendOnline && session?.token) {
      const res = await api.createPortalBooking(newBooking);
      if (res && res.success) {
        await syncFromBackend(session.token);
        notify('Reservación guardada en agenda.');
        setNewBooking({ ...newBooking, requesterName: '', requesterEmail: '', purpose: '' });
        return;
      }
    }

    const spaceObj = state.spaces.find((s) => s.id === newBooking.spaceId);
    const bkg: PortalBooking = {
      id: `bkg-${Date.now()}`,
      spaceId: newBooking.spaceId,
      entityId: spaceObj?.entityId || session?.entityId || state.entities[0]?.id || '',
      requesterName: newBooking.requesterName.trim(),
      requesterEmail: newBooking.requesterEmail.trim() || 'comunidad@unam.mx',
      date: newBooking.date,
      timeSlot: newBooking.timeSlot,
      attendees: Number(newBooking.attendees) || 1,
      purpose: newBooking.purpose.trim(),
      status: 'Confirmada'
    };
    updateLocalState((prev) => ({ ...prev, bookings: [bkg, ...prev.bookings] }));
    setNewBooking({ ...newBooking, requesterName: '', requesterEmail: '', purpose: '' });
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title.trim() || !newProj.summary.trim()) return;
    const entityId =
      session && !isMasterRole(session.role) && session.entityId
        ? session.entityId
        : newProj.entityId;

    if (backendOnline && session?.token) {
      const res = await api.createPortalProject(
        {
          ...newProj,
          entityId,
          isAchievementPublished: newProj.publishAsAchievement
        },
        session.token
      );
      if (res && res.success) {
        await syncFromBackend(session.token);
        notify('Proyecto guardado en la base de datos.');
        setNewProj({
          ...newProj,
          title: '',
          authorTeam: '',
          summary: '',
          achievementTitle: '',
          achievementDescription: '',
          impactMetric: '',
          publishAsAchievement: false
        });
        return;
      }
    }

    const created: PortalManagedProject = {
      id: `mp-${Date.now()}`,
      title: newProj.title.trim(),
      entityId,
      unamArea: newProj.unamArea,
      makerCategory: newProj.makerCategory,
      summary: newProj.summary.trim(),
      authorTeam: newProj.authorTeam.trim() || 'Equipo Maker UNAM',
      stage: newProj.publishAsAchievement ? 'Completado' : newProj.stage,
      progressPct: newProj.publishAsAchievement ? 100 : Number(newProj.progressPct),
      isAchievementPublished: newProj.publishAsAchievement,
      achievementTitle: newProj.publishAsAchievement
        ? newProj.achievementTitle.trim() || `Logro · ${newProj.title.trim()}`
        : '',
      achievementDescription: newProj.publishAsAchievement
        ? newProj.achievementDescription.trim() || newProj.summary.trim()
        : '',
      impactMetric: newProj.impactMetric.trim() || 'Proyecto registrado',
      imageUrl: newProj.imageUrl,
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    updateLocalState((prev) => ({ ...prev, projects: [created, ...prev.projects] }));
  };

  const handleTrackingChange = async (
    projId: string,
    trackingStage: TrackingStage,
    progressPct: number
  ) => {
    updateLocalState((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === projId ? { ...item, stage: trackingStage, progressPct } : item
      )
    }));

    if (backendOnline && session?.token) {
      await api.updatePortalProjectTracking(
        projId,
        { trackingStage, progressPct },
        session.token
      );
    }
  };

  const handleAchievementPatch = async (
    projId: string,
    patch: Partial<PortalManagedProject>
  ) => {
    updateLocalState((prev) => ({
      ...prev,
      projects: prev.projects.map((item) =>
        item.id === projId ? { ...item, ...patch } : item
      )
    }));

    if (backendOnline && session?.token) {
      await api.updatePortalProjectAchievement(
        projId,
        {
          ...(patch.isAchievementPublished !== undefined
            ? { isAchievementPublished: patch.isAchievementPublished }
            : {}),
          ...(patch.achievementTitle !== undefined
            ? { achievementTitle: patch.achievementTitle }
            : {}),
          ...(patch.achievementDescription !== undefined
            ? { achievementDescription: patch.achievementDescription }
            : {}),
          ...(patch.impactMetric !== undefined ? { impactMetric: patch.impactMetric } : {})
        },
        session.token
      );
    }
  };

  const currentEntity = session?.entityId
    ? state.entities.find((e) => e.id === session.entityId) || null
    : null;

  const isMaster = isMasterRole(session?.role);

  const scopedProjects = useMemo(() => {
    if (!session || isMaster) return state.projects;
    return state.projects.filter((p) => p.entityId === session.entityId);
  }, [state.projects, session, isMaster]);

  const scopedSpaces = useMemo(() => {
    if (!session || isMaster) return state.spaces;
    return state.spaces.filter((s) => s.entityId === session.entityId);
  }, [state.spaces, session, isMaster]);

  const scopedBookings = useMemo(() => {
    if (!session || isMaster) return state.bookings;
    return state.bookings.filter((b) => b.entityId === session.entityId);
  }, [state.bookings, session, isMaster]);

  const kpiStats = useMemo(() => {
    const activeEntities = state.entities.filter((e) => e.active).length;
    const totalProjs = scopedProjects.length;
    const completedProjs = scopedProjects.filter((p) => p.stage === 'Completado').length;
    const publishedAchievements = scopedProjects.filter(
      (p) => p.isAchievementPublished
    ).length;
    const totalBookings = scopedBookings.filter((b) => b.status !== 'Cancelada').length;
    const totalAttendees = scopedBookings
      .filter((b) => b.status !== 'Cancelada')
      .reduce((acc, b) => acc + b.attendees, 0);
    const completionRate =
      totalProjs > 0 ? Math.round((completedProjs / totalProjs) * 100) : 0;

    return {
      activeEntities,
      totalProjs,
      completedProjs,
      publishedAchievements,
      totalBookings,
      totalAttendees,
      completionRate
    };
  }, [state.entities, scopedProjects, scopedBookings]);

  const exportKpisJson = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      source: backendOnline ? 'Localhost API (SQLite + Prisma)' : 'Modo Demo Local',
      scope: isMaster ? 'UNAM Global (Control Maestro)' : currentEntity?.name,
      kpis: kpiStats,
      entities: state.entities,
      projects: scopedProjects,
      bookings: scopedBookings
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pumaker-kpis-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // === PANTALLA DE LOGIN ===
  if (!session) {
    return (
      <div className="min-h-[82vh] bg-gradient-to-b from-[#F7F8FA] via-white to-slate-50 py-12 px-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-5xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/test"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#1E2530] bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#E2A626]" />
              <span>Volver a /test</span>
            </Link>
            <span className="text-[11px] font-mono font-bold uppercase px-3 py-1 rounded-full bg-amber-100 text-[#9E6E00] border border-amber-300">
              PORTAL INSTITUCIONAL · CONTROL MAESTRO & ENTIDADES UNAM
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Formulario de Acceso */}
            <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-lg space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#D9A027]">
                  <ShieldCheck className="w-4 h-4 text-[#E2A626]" />
                  <span>Autenticación RBAC · UNAM</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-[#1E2530]">
                  Portal Control Maestro & Entidades
                </h1>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Ingresa con cualquiera de los usuarios de prueba (Super Admin, Admin General, Coordinador de Entidad o Colaborador) para gestionar espacios, seguimiento, logros y KPIs.
                </p>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Correo Institucional
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#E2A626]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contraseña
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#E2A626]/40"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-3 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isLoggingIn ? 'Autenticando...' : 'Ingresar al Portal'}</span>
                </button>
              </form>
            </div>

            {/* Cuentas de Prueba Sembradas en Base de Datos */}
            <div className="lg:col-span-7 bg-[#1E2530] text-white p-7 sm:p-8 rounded-3xl shadow-xl space-y-5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E2A626] font-bold">
                  Usuarios de Prueba Sembrados (Acceso en 1 Clic)
                </span>
                <h2 className="text-xl font-black">Roles disponibles en el Portal</h2>
                <p className="text-xs text-slate-300">
                  En <strong>localhost</strong> se autentican vía JWT real contra SQLite + Prisma. Haz clic en cualquier perfil para entrar directamente:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[370px] overflow-y-auto pr-1">
                {TEST_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => performLogin(acc.email, acc.pass)}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      acc.isMaster
                        ? 'bg-gradient-to-br from-[#E2A626]/20 to-amber-500/10 border-[#E2A626]/60 hover:border-[#E2A626]'
                        : 'bg-white/5 hover:bg-white/10 border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-full ${
                          acc.isMaster
                            ? 'bg-[#E2A626] text-[#1E2530]'
                            : 'bg-white/15 text-slate-200'
                        }`}
                      >
                        {acc.badge}
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-[#E2A626] shrink-0" />
                    </div>
                    <div className="font-bold text-xs text-white mt-1.5">{acc.label}</div>
                    <div className="text-[10px] text-slate-300 mt-0.5 line-clamp-1">{acc.desc}</div>
                    <div className="text-[10px] font-mono text-amber-200/90 mt-1.5 truncate">
                      {acc.email} · {acc.pass}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // === PORTAL AUTENTICADO ===
  return (
    <div className="bg-slate-50/70 min-h-screen pb-20">
      {/* Top Bar Institucional */}
      <div className="bg-[#1E2530] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/test"
                className="text-[11px] font-mono text-slate-300 hover:text-white flex items-center gap-1 mr-2"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#E2A626]" />
                <span>Volver a /test</span>
              </Link>
              <span
                className={`text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full ${
                  isMaster
                    ? 'bg-[#E2A626] text-[#1E2530]'
                    : 'bg-blue-500/20 text-blue-200 border border-blue-400/30'
                }`}
              >
                {isMaster
                  ? 'SUPER ADMIN · CONTROL MAESTRO'
                  : `${session.role.toUpperCase()} · ${currentEntity?.acronym || 'UNAM'}`}
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full ${
                  backendOnline
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-slate-700 text-slate-300'
                }`}
              >
                {backendOnline ? (
                  <>
                    <Database className="w-3 h-3" />
                    <span>Localhost SQLite Conectado</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3 h-3" />
                    <span>Modo Demo Estático</span>
                  </>
                )}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              {isMaster
                ? 'Centro de Control Maestro PUMAKER'
                : currentEntity?.name || 'Portal Institucional PUMAKER'}
            </h1>
            <p className="text-xs text-slate-300">
              Sesión: <strong className="text-white">{session.userName}</strong> ({session.email})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!backendOnline && (
              <button
                type="button"
                onClick={() => setState(resetPortalState())}
                className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 border border-white/15 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restaurar Demo</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold flex items-center gap-1.5 border border-rose-400/30 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cambiar Usuario / Salir</span>
            </button>
          </div>
        </div>

        {/* Navegación por Módulos */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none">
          <button
            type="button"
            onClick={() => switchTab('kpis')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
              activeTab === 'kpis'
                ? 'bg-[#E2A626] text-[#1E2530]'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>4. KPIs e Impacto</span>
          </button>

          {isMaster && (
            <>
              <button
                type="button"
                onClick={() => switchTab('entidades')}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                  activeTab === 'entidades'
                    ? 'bg-[#E2A626] text-[#1E2530]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Entidades ({state.entities.length})</span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('usuarios')}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                  activeTab === 'usuarios'
                    ? 'bg-[#E2A626] text-[#1E2530]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Usuarios y Roles ({portalUsers.length || TEST_ACCOUNTS.length})</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => switchTab('espacios')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
              activeTab === 'espacios'
                ? 'bg-[#E2A626] text-[#1E2530]'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" />
            <span>1. Talleres y Agenda ({scopedBookings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('seguimiento')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
              activeTab === 'seguimiento'
                ? 'bg-[#E2A626] text-[#1E2530]'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>2. Seguimiento ({scopedProjects.length})</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('subir')}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
              activeTab === 'subir'
                ? 'bg-[#E2A626] text-[#1E2530]'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>3. Subir Proyectos y Logros</span>
          </button>
        </div>
      </div>

      {statusNotice && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        </div>
      )}

      {/* CONTENIDO DE MÓDULOS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* ==================== TAB: KPIs ==================== */}
        {activeTab === 'kpis' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#1E2530]">
                  Tablero de KPIs e Indicadores de Desempeño
                </h2>
                <p className="text-xs text-slate-500">
                  Métricas calculadas en tiempo real desde talleres agendados, seguimiento de proyectos y logros publicados.
                </p>
              </div>
              <button
                type="button"
                onClick={exportKpisJson}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#E2A626] text-xs font-bold text-slate-700 shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#E2A626]" />
                <span>Exportar Reporte JSON</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  {isMaster ? 'Entidades Activas' : 'Proyectos Activos'}
                </span>
                <div className="text-3xl font-black text-[#1E2530] mt-1">
                  {isMaster ? kpiStats.activeEntities : kpiStats.totalProjs}
                </div>
                <span className="text-xs text-emerald-600 font-semibold mt-1 block">
                  {isMaster
                    ? 'Red PC PUMA · 4 Áreas UNAM'
                    : `${kpiStats.completedProjs} completados`}
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  Tasa de Cumplimiento
                </span>
                <div className="text-3xl font-black text-[#E2A626] mt-1">
                  {kpiStats.completionRate}%
                </div>
                <span className="text-xs text-slate-500 mt-1 block">
                  {kpiStats.completedProjs} de {kpiStats.totalProjs} proyectos terminados
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  Logros Publicados
                </span>
                <div className="text-3xl font-black text-[#1E2530] mt-1">
                  {kpiStats.publishedAchievements}
                </div>
                <span className="text-xs text-amber-700 font-semibold mt-1 block">
                  Visibles en portal público /test
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  Talleres y Reservas
                </span>
                <div className="text-3xl font-black text-[#1E2530] mt-1">
                  {kpiStats.totalBookings}
                </div>
                <span className="text-xs text-blue-600 font-semibold mt-1 block">
                  {kpiStats.totalAttendees} asistentes impactados
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
                <div>
                  <h3 className="text-base font-black text-[#1E2530]">
                    Distribución por las 4 Áreas UNAM
                  </h3>
                  <p className="text-xs text-slate-500">
                    Proyectos registrados y logros publicados por gran área del conocimiento.
                  </p>
                </div>

                <div className="space-y-4">
                  {UNAM_AREAS.map((area) => {
                    const count = scopedProjects.filter((p) => p.unamArea === area.id).length;
                    const achCount = scopedProjects.filter(
                      (p) => p.unamArea === area.id && p.isAchievementPublished
                    ).length;
                    const pct =
                      kpiStats.totalProjs > 0
                        ? Math.round((count / kpiStats.totalProjs) * 100)
                        : 0;
                    return (
                      <div key={area.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#1E2530] truncate pr-2">
                            {area.shortName}: {area.name}
                          </span>
                          <span className="font-mono text-slate-600 shrink-0">
                            {count} proy · {achCount} logros
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.max(pct, count > 0 ? 10 : 0)}%`,
                              backgroundColor: area.accentHex
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
                <div>
                  <h3 className="text-base font-black text-[#1E2530]">
                    Cumplimiento de Meta Anual por Entidad
                  </h3>
                  <p className="text-xs text-slate-500">
                    Avance de proyectos y sesiones respecto al objetivo asignado por Control Maestro.
                  </p>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {state.entities.map((ent) => {
                    const entProjs = state.projects.filter((p) => p.entityId === ent.id);
                    const entBookings = state.bookings.filter(
                      (b) => b.entityId === ent.id && b.status !== 'Cancelada'
                    );
                    const goalPct = Math.min(
                      100,
                      Math.round((entProjs.length / Math.max(1, ent.annualProjectGoal)) * 100)
                    );
                    return (
                      <div
                        key={ent.id}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-black px-2 py-0.5 rounded bg-white border border-slate-200 text-[#1E2530]">
                              {ent.acronym}
                            </span>
                            <span className="font-bold text-slate-700 truncate max-w-[180px] sm:max-w-xs">
                              {ent.name}
                            </span>
                          </div>
                          <span className="font-mono font-bold text-[#9E6E00]">
                            {entProjs.length}/{ent.annualProjectGoal} proy
                          </span>
                        </div>
                        <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-200/60">
                          <div
                            className="h-full bg-[#E2A626] rounded-full transition-all"
                            style={{ width: `${goalPct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                          <span>Área UNAM {ent.unamArea}</span>
                          <span>{entBookings.length} talleres/espacios agendados</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: ENTIDADES (CONTROL MAESTRO) ==================== */}
        {activeTab === 'entidades' && isMaster && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateEntity}
              className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-[#D9A027]">
                  Control Maestro
                </span>
                <h2 className="text-lg font-black text-[#1E2530]">
                  Dar de Alta Nueva Entidad UNAM
                </h2>
                <p className="text-[11px] text-slate-500">
                  Al crear la entidad en SQLite se genera automáticamente su usuario administrador para iniciar sesión.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nombre completo de la Entidad
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. ENES Morelia"
                    value={newEnt.name}
                    onChange={(e) => setNewEnt({ ...newEnt, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Siglas</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. ENES"
                      value={newEnt.acronym}
                      onChange={(e) => setNewEnt({ ...newEnt, acronym: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Área UNAM</label>
                    <select
                      value={newEnt.unamArea}
                      onChange={(e) =>
                        setNewEnt({ ...newEnt, unamArea: Number(e.target.value) as UnamAreaId })
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                    >
                      {UNAM_AREAS.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Sede / Campus</label>
                    <input
                      type="text"
                      value={newEnt.campus}
                      onChange={(e) => setNewEnt({ ...newEnt, campus: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Responsable</label>
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      value={newEnt.coordinatorName}
                      onChange={(e) => setNewEnt({ ...newEnt, coordinatorName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Correo de Admin Entidad
                    </label>
                    <input
                      type="email"
                      placeholder="admin.enes@pumaker.unam.mx"
                      value={newEnt.adminEmail}
                      onChange={(e) => setNewEnt({ ...newEnt, adminEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Contraseña Inicial
                    </label>
                    <input
                      type="text"
                      value={newEnt.adminPassword}
                      onChange={(e) => setNewEnt({ ...newEnt, adminPassword: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Meta Proyectos</label>
                    <input
                      type="number"
                      min={1}
                      value={newEnt.annualProjectGoal}
                      onChange={(e) =>
                        setNewEnt({ ...newEnt, annualProjectGoal: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Meta Talleres</label>
                    <input
                      type="number"
                      min={1}
                      value={newEnt.annualWorkshopGoal}
                      onChange={(e) =>
                        setNewEnt({ ...newEnt, annualWorkshopGoal: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Crear Entidad + Usuario Admin</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {state.entities.map((ent) => {
                const area = UNAM_AREAS.find((a) => a.id === ent.unamArea);
                return (
                  <div
                    key={ent.id}
                    className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#1E2530] text-[#E2A626]">
                          {ent.acronym}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${area?.badgeColor}`}
                        >
                          {area?.shortName}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            ent.active
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {ent.active ? 'Activa' : 'Pausada'}
                        </span>
                      </div>

                      <h3 className="font-black text-base text-[#1E2530]">{ent.name}</h3>
                      <p className="text-xs text-slate-500">
                        {ent.coordinator} · {ent.adminEmail} · {ent.campus}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        updateLocalState((prev) => ({
                          ...prev,
                          entities: prev.entities.map((e) =>
                            e.id === ent.id ? { ...e, active: !e.active } : e
                          )
                        }));
                        if (backendOnline && session?.token) {
                          await api.updatePortalEntity(
                            ent.id,
                            { active: !ent.active },
                            session.token
                          );
                        }
                      }}
                      className="px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-600 shrink-0 cursor-pointer"
                    >
                      {ent.active ? 'Pausar Entidad' : 'Reactivar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB: USUARIOS Y ROLES (CONTROL MAESTRO) ==================== */}
        {activeTab === 'usuarios' && isMaster && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateUser}
              className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4"
            >
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#D9A027]">
                  Control Maestro · RBAC
                </span>
                <h2 className="text-lg font-black text-[#1E2530]">
                  Crear Usuario (Super Admin / Admin / Colaborador)
                </h2>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre completo</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Dra. Elena Rojas"
                    value={newUserForm.fullName}
                    onChange={(e) => setNewUserForm({ ...newUserForm, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Correo Institucional</label>
                  <input
                    type="email"
                    required
                    placeholder="usuario@pumaker.unam.mx"
                    value={newUserForm.email}
                    onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Contraseña</label>
                  <input
                    type="text"
                    required
                    value={newUserForm.password}
                    onChange={(e) => setNewUserForm({ ...newUserForm, password: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Rol</label>
                    <select
                      value={newUserForm.role}
                      onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                    >
                      <option value="superadmin">Super Admin</option>
                      <option value="entity_admin">Admin de Entidad</option>
                      <option value="collaborator">Colaborador</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Entidad asignada</label>
                    <select
                      disabled={newUserForm.role === 'superadmin'}
                      value={newUserForm.entityId}
                      onChange={(e) => setNewUserForm({ ...newUserForm, entityId: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white disabled:bg-slate-100"
                    >
                      {state.entities.map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.acronym}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Registrar Usuario en Base de Datos</span>
              </button>
            </form>

            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
              <h3 className="text-base font-black text-[#1E2530]">
                Directorio de Cuentas Activas ({portalUsers.length || TEST_ACCOUNTS.length})
              </h3>
              <div className="space-y-2.5">
                {(portalUsers.length > 0
                  ? portalUsers
                  : TEST_ACCOUNTS.map((a, idx) => ({
                      id: `demo-${idx}`,
                      username: a.email.split('@')[0],
                      email: a.email,
                      fullName: a.label,
                      role: a.isMaster ? 'superadmin' : 'entity_admin',
                      entity: null
                    }))
                ).map((u) => (
                  <div
                    key={u.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#1E2530]">{u.fullName}</div>
                      <div className="font-mono text-slate-500 text-[11px]">{u.email}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {u.entity && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 font-bold text-[10px]">
                          {u.entity.acronym}
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono font-bold text-[10px] uppercase ${
                          isMasterRole(u.role)
                            ? 'bg-[#E2A626] text-[#1E2530]'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {u.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: TALLERES Y AGENDA ==================== */}
        {activeTab === 'espacios' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={handleCreateBooking}
                className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-[#D9A027]">
                    Módulo 1 · Reservaciones
                  </span>
                  <h2 className="text-lg font-black text-[#1E2530]">
                    Agendar Taller o Espacio Maker
                  </h2>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Espacio o Taller disponible
                    </label>
                    <select
                      value={newBooking.spaceId}
                      onChange={(e) => setNewBooking({ ...newBooking, spaceId: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                    >
                      {scopedSpaces.map((s) => (
                        <option key={s.id} value={s.id}>
                          [{s.kind.toUpperCase()}] {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Fecha</label>
                      <input
                        type="date"
                        required
                        value={newBooking.date}
                        onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Horario</label>
                      <input
                        type="text"
                        required
                        value={newBooking.timeSlot}
                        onChange={(e) => setNewBooking({ ...newBooking, timeSlot: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Solicitante / Equipo
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nombre o grupo"
                        value={newBooking.requesterName}
                        onChange={(e) =>
                          setNewBooking({ ...newBooking, requesterName: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Asistentes</label>
                      <input
                        type="number"
                        min={1}
                        max={40}
                        value={newBooking.attendees}
                        onChange={(e) =>
                          setNewBooking({ ...newBooking, attendees: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Actividad o Propósito
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Impresión de carcasa para sensor"
                      value={newBooking.purpose}
                      onChange={(e) => setNewBooking({ ...newBooking, purpose: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs uppercase tracking-wider cursor-pointer"
                >
                  Confirmar Reservación
                </button>
              </form>

              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {scopedSpaces.map((sp) => {
                    const ent = state.entities.find((e) => e.id === sp.entityId);
                    return (
                      <div
                        key={sp.id}
                        className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-50 text-[#9E6E00] border border-amber-200">
                            {sp.kind} · {ent?.acronym}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            {sp.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-[#1E2530]">{sp.title}</h3>
                        <p className="text-[11px] text-slate-500">{sp.equipment}</p>
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">
                          <span>{sp.schedule}</span>
                          <span className="font-bold text-slate-700">{sp.capacity} lugares</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {session.role !== 'collaborator' && (
                  <form
                    onSubmit={handleCreateSpace}
                    className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3"
                  >
                    <h4 className="text-xs font-black uppercase text-slate-700 flex items-center gap-1.5">
                      <Plus className="w-3.5 h-3.5 text-[#E2A626]" />
                      <span>Publicar Nuevo Taller o Espacio Maker</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      <input
                        type="text"
                        required
                        placeholder="Nombre del taller/espacio"
                        value={newSpace.title}
                        onChange={(e) => setNewSpace({ ...newSpace, title: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-300 sm:col-span-2"
                      />
                      <select
                        value={newSpace.kind}
                        onChange={(e) =>
                          setNewSpace({ ...newSpace, kind: e.target.value as 'espacio' | 'taller' })
                        }
                        className="px-3 py-2 rounded-xl border border-slate-300 bg-white"
                      >
                        <option value="taller">Taller Guiado</option>
                        <option value="espacio">Espacio Abierto</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      <input
                        type="text"
                        placeholder="Equipos (Impresoras, Láser...)"
                        value={newSpace.equipment}
                        onChange={(e) => setNewSpace({ ...newSpace, equipment: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-300 sm:col-span-2"
                      />
                      <button
                        type="submit"
                        className="py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer"
                      >
                        Agregar
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
              <h3 className="text-base font-black text-[#1E2530]">
                Agenda de Sesiones y Reservaciones ({scopedBookings.length})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-mono uppercase text-[10px]">
                      <th className="py-2.5 pr-4">Fecha / Horario</th>
                      <th className="py-2.5 pr-4">Espacio / Taller</th>
                      <th className="py-2.5 pr-4">Solicitante & Propósito</th>
                      <th className="py-2.5 pr-4">Asist.</th>
                      <th className="py-2.5">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {scopedBookings.map((b) => {
                      const sp = state.spaces.find((s) => s.id === b.spaceId);
                      return (
                        <tr key={b.id}>
                          <td className="py-3 pr-4 font-mono whitespace-nowrap">
                            <div className="font-bold text-[#1E2530]">{b.date}</div>
                            <div className="text-slate-500">{b.timeSlot}</div>
                          </td>
                          <td className="py-3 pr-4 font-semibold text-slate-800">
                            {sp?.title || 'Espacio Maker'}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="font-bold text-slate-800">{b.requesterName}</div>
                            <div className="text-slate-500">{b.purpose}</div>
                          </td>
                          <td className="py-3 pr-4 font-mono font-bold">{b.attendees}</td>
                          <td className="py-3">
                            <select
                              disabled={session.role === 'collaborator'}
                              value={b.status}
                              onChange={async (e) => {
                                const st = e.target.value as PortalBooking['status'];
                                updateLocalState((prev) => ({
                                  ...prev,
                                  bookings: prev.bookings.map((item) =>
                                    item.id === b.id ? { ...item, status: st } : item
                                  )
                                }));
                                if (backendOnline && session?.token) {
                                  await api.updatePortalBookingStatus(b.id, st, session.token);
                                }
                              }}
                              className="px-2.5 py-1 rounded-full border border-slate-200 text-[11px] font-bold bg-slate-50"
                            >
                              <option value="Confirmada">Confirmada</option>
                              <option value="En curso">En curso</option>
                              <option value="Completada">Completada</option>
                              <option value="Cancelada">Cancelada</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: SEGUIMIENTO DE PROYECTOS ==================== */}
        {activeTab === 'seguimiento' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-[#1E2530]">
                Seguimiento de Proyectos por Etapa
              </h2>
              <p className="text-xs text-slate-500">
                Actualiza el avance y la etapa de cada proyecto. Al llegar a 100% Completado podrás publicarlo como Logro de Entidad.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {STAGES.map((stage) => {
                const items = scopedProjects.filter((p) => p.stage === stage);
                return (
                  <div
                    key={stage}
                    className="bg-white rounded-3xl border border-slate-200/90 p-4 space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="font-black text-xs uppercase tracking-wider text-[#1E2530]">
                        {stage}
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {items.length}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {items.map((p) => {
                        const ent = state.entities.find((e) => e.id === p.entityId);
                        return (
                          <div
                            key={p.id}
                            className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                              <span className="font-black text-[#9E6E00]">
                                {ent?.acronym || 'UNAM'} · Área {p.unamArea}
                              </span>
                              <span className="font-bold text-slate-500">{p.progressPct}%</span>
                            </div>

                            <h4 className="font-bold text-xs text-[#1E2530] leading-snug">
                              {p.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-2">{p.authorTeam}</p>

                            <input
                              type="range"
                              min={10}
                              max={100}
                              step={5}
                              value={p.progressPct}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const nextStage: TrackingStage =
                                  val >= 100
                                    ? 'Completado'
                                    : val >= 70
                                    ? 'Validación'
                                    : val >= 35
                                    ? 'Prototipado'
                                    : 'Idea';
                                handleTrackingChange(p.id, nextStage, val);
                              }}
                              className="w-full accent-[#E2A626]"
                            />

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <select
                                value={p.stage}
                                onChange={(e) => {
                                  const st = e.target.value as TrackingStage;
                                  const pct =
                                    st === 'Completado'
                                      ? 100
                                      : st === 'Validación'
                                      ? 80
                                      : st === 'Prototipado'
                                      ? 50
                                      : 20;
                                  handleTrackingChange(p.id, st, pct);
                                }}
                                className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold"
                              >
                                {STAGES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>

                              {p.isAchievementPublished && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                                  <Award className="w-3 h-3" /> Logro
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                      {items.length === 0 && (
                        <p className="text-[11px] text-slate-400 text-center py-6">
                          Sin proyectos en esta etapa
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB: SUBIR PROYECTOS Y LOGROS ==================== */}
        {activeTab === 'subir' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleCreateProject}
              className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4"
            >
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#D9A027]">
                  Módulo 3 · Registro y Curaduría
                </span>
                <h2 className="text-lg font-black text-[#1E2530]">
                  Subir Proyecto Maker de Entidad
                </h2>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nombre del Proyecto
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Incubadora Neonatal Portátil Open Source"
                    value={newProj.title}
                    onChange={(e) => setNewProj({ ...newProj, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Entidad UNAM</label>
                    <select
                      disabled={!isMaster}
                      value={newProj.entityId}
                      onChange={(e) => setNewProj({ ...newProj, entityId: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white disabled:bg-slate-100"
                    >
                      {state.entities.map((ent) => (
                        <option key={ent.id} value={ent.id}>
                          {ent.acronym}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Área Conocimiento UNAM
                    </label>
                    <select
                      value={newProj.unamArea}
                      onChange={(e) =>
                        setNewProj({ ...newProj, unamArea: Number(e.target.value) as UnamAreaId })
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                    >
                      {UNAM_AREAS.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Categoría Maker</label>
                    <select
                      value={newProj.categorySlug}
                      onChange={(e) =>
                        setNewProj({
                          ...newProj,
                          categorySlug: e.target.value,
                          makerCategory: e.target.options[e.target.selectedIndex].text
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                    >
                      <option value="impresion-3d">Impresión 3D</option>
                      <option value="corte-laser">Corte Láser</option>
                      <option value="electronica">Electrónica y Robótica</option>
                      <option value="inteligencia-artificial">IA y WebXR</option>
                      <option value="audiovisual">Medios Digitales</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Equipo / Autores</label>
                    <input
                      type="text"
                      placeholder="Ej. Alumnos FQ + PC PUMA"
                      value={newProj.authorTeam}
                      onChange={(e) => setNewProj({ ...newProj, authorTeam: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Resumen Técnico</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Descripción corta del objetivo, materiales y funcionamiento..."
                    value={newProj.summary}
                    onChange={(e) => setNewProj({ ...newProj, summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Imagen de Portada</label>
                  <select
                    value={newProj.imageUrl}
                    onChange={(e) => setNewProj({ ...newProj, imageUrl: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {PRESET_PROJECT_IMAGES.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>

                {session.role !== 'collaborator' && (
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2.5">
                    <label className="flex items-center gap-2 font-bold text-[#9E6E00] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newProj.publishAsAchievement}
                        onChange={(e) =>
                          setNewProj({ ...newProj, publishAsAchievement: e.target.checked })
                        }
                        className="accent-[#E2A626] w-4 h-4"
                      />
                      <span>Publicar de inmediato como Logro de Entidad en /test</span>
                    </label>

                    {newProj.publishAsAchievement && (
                      <div className="space-y-2 pt-1">
                        <input
                          type="text"
                          placeholder="Título del logro (Ej. 1er Lugar Hackathon Salud)"
                          value={newProj.achievementTitle}
                          onChange={(e) =>
                            setNewProj({ ...newProj, achievementTitle: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white"
                        />
                        <textarea
                          rows={2}
                          placeholder="Descripción del logro e impacto institucional..."
                          value={newProj.achievementDescription}
                          onChange={(e) =>
                            setNewProj({ ...newProj, achievementDescription: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Indicador / Métrica (Ej. 45 beneficiarios)"
                          value={newProj.impactMetric}
                          onChange={(e) => setNewProj({ ...newProj, impactMetric: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E2A626] hover:bg-[#d5981d] text-[#1E2530] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Guardar Proyecto</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-black text-[#1E2530]">
                    Curaduría: Escoger Proyectos para Publicar como Logro
                  </h3>
                  <p className="text-xs text-slate-500">
                    Activa el switch y edita la descripción de impacto para mostrarlo en /test dentro de su Área UNAM.
                  </p>
                </div>
                <Link
                  to="/test#proyectos-unam"
                  className="text-xs font-bold text-[#9E6E00] hover:underline shrink-0"
                >
                  Ver logros en /test →
                </Link>
              </div>

              <div className="space-y-4">
                {scopedProjects.map((proj) => {
                  const ent = state.entities.find((e) => e.id === proj.entityId);
                  return (
                    <div
                      key={proj.id}
                      className={`bg-white p-5 rounded-3xl border transition-all space-y-3 ${
                        proj.isAchievementPublished
                          ? 'border-amber-300 shadow-sm ring-1 ring-amber-200/60'
                          : 'border-slate-200/90'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <img
                            src={getAssetUrl(proj.imageUrl)}
                            alt={proj.title}
                            className="w-20 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                              <span className="font-black px-2 py-0.5 rounded bg-slate-900 text-[#E2A626]">
                                {ent?.acronym || 'UNAM'}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                                Área UNAM {proj.unamArea}
                              </span>
                              <span className="text-slate-400">
                                {proj.stage} ({proj.progressPct}%)
                              </span>
                            </div>
                            <h4 className="font-black text-sm text-[#1E2530] mt-1">
                              {proj.title}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">{proj.summary}</p>
                          </div>
                        </div>

                        {session.role !== 'collaborator' && (
                          <button
                            type="button"
                            onClick={() =>
                              handleAchievementPatch(proj.id, {
                                isAchievementPublished: !proj.isAchievementPublished,
                                achievementTitle:
                                  proj.achievementTitle || `Logro · ${proj.title}`,
                                achievementDescription:
                                  proj.achievementDescription || proj.summary
                              })
                            }
                            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                              proj.isAchievementPublished
                                ? 'bg-[#E2A626] text-[#1E2530] shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {proj.isAchievementPublished ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Publicado como Logro</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Publicar Logro</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {proj.isAchievementPublished && session.role !== 'collaborator' && (
                        <div className="pt-3 border-t border-amber-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-[#9E6E00] mb-1">
                              Título del Logro Público
                            </label>
                            <input
                              type="text"
                              value={proj.achievementTitle || ''}
                              onChange={(e) =>
                                handleAchievementPatch(proj.id, {
                                  achievementTitle: e.target.value
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-amber-50/30"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold uppercase text-[#9E6E00] mb-1">
                              Indicador de Impacto (KPI)
                            </label>
                            <input
                              type="text"
                              value={proj.impactMetric || ''}
                              onChange={(e) =>
                                handleAchievementPatch(proj.id, {
                                  impactMetric: e.target.value
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-amber-50/30"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] font-mono font-bold uppercase text-[#9E6E00] mb-1">
                              Descripción Pública del Logro (Entidad {ent?.acronym})
                            </label>
                            <textarea
                              rows={2}
                              value={proj.achievementDescription || ''}
                              onChange={(e) =>
                                handleAchievementPatch(proj.id, {
                                  achievementDescription: e.target.value
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-amber-50/30"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
