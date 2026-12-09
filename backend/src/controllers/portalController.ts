import { Response, Request } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../services/db.js';
import { AuthRequest } from '../middleware/auth.js';

const isMasterRole = (role?: string) => role === 'superadmin' || role === 'admin';

const slugify = (val: string) =>
  val
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// 1. Catálogo Público de Proyectos y Logros por las 4 Áreas UNAM (para /test y portada pública)
export const getPublicUnamProjects = async (req: Request, res: Response) => {
  try {
    const { area, achievementsOnly } = req.query;
    const where: any = {};
    if (area && area !== 'all') {
      where.unamArea = Number(area);
    }
    if (achievementsOnly === 'true') {
      where.isAchievementPublished = true;
    }

    const [entities, projects] = await Promise.all([
      prisma.entity.findMany({
        where: { active: true },
        orderBy: { unamArea: 'asc' }
      }),
      prisma.project.findMany({
        where,
        orderBy: [{ isAchievementPublished: 'desc' }, { updatedAt: 'desc' }],
        include: {
          category: { select: { id: true, name: true, slug: true, color: true, icon: true } },
          entity: { select: { id: true, name: true, acronym: true, unamArea: true } }
        }
      })
    ]);

    res.json({
      success: true,
      data: { entities, projects }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Bootstrap completo del Portal (Entidades, Espacios, Reservas, Proyectos, KPIs, Usuarios si es SuperAdmin)
export const getPortalOverview = async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user!;
    const master = isMasterRole(user.role);
    const scopeEntityId = !master && user.entityId ? user.entityId : undefined;

    const entityFilter = scopeEntityId ? { entityId: scopeEntityId } : {};

    const [entities, spaces, bookings, projects, categories, users] = await Promise.all([
      prisma.entity.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
          _count: { select: { projects: true, spaces: true, bookings: true, users: true } }
        }
      }),
      prisma.makerSpace.findMany({
        where: entityFilter,
        orderBy: { createdAt: 'desc' },
        include: {
          entity: { select: { id: true, acronym: true, name: true, unamArea: true } }
        }
      }),
      prisma.spaceBooking.findMany({
        where: entityFilter,
        orderBy: { createdAt: 'desc' },
        include: {
          space: { select: { id: true, title: true, kind: true } },
          entity: { select: { id: true, acronym: true, name: true } }
        }
      }),
      prisma.project.findMany({
        where: scopeEntityId
          ? { entityId: scopeEntityId }
          : { OR: [{ entityId: { not: null } }, { isAchievementPublished: true }] },
        orderBy: { updatedAt: 'desc' },
        include: {
          category: { select: { id: true, name: true, slug: true } },
          entity: { select: { id: true, acronym: true, name: true, unamArea: true } },
          updates: { orderBy: { createdAt: 'desc' }, take: 5 }
        }
      }),
      prisma.category.findMany({ orderBy: { displayOrder: 'asc' } }),
      master
        ? prisma.adminUser.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
              id: true,
              username: true,
              email: true,
              fullName: true,
              role: true,
              entityId: true,
              entity: { select: { id: true, acronym: true, name: true } },
              createdAt: true
            }
          })
        : Promise.resolve([])
    ]);

    // Calcular KPIs en vivo
    const activeEntities = entities.filter((e) => e.active).length;
    const totalProjects = projects.length;
    const completedProjects = projects.filter((p) => p.trackingStage === 'Completado').length;
    const publishedAchievements = projects.filter((p) => p.isAchievementPublished).length;
    const validBookings = bookings.filter((b) => b.status !== 'Cancelada');
    const totalBookings = validBookings.length;
    const totalAttendees = validBookings.reduce((acc, b) => acc + (b.attendees || 0), 0);
    const completionRate =
      totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0;

    res.json({
      success: true,
      data: {
        currentUser: user,
        entities,
        spaces,
        bookings,
        projects,
        categories,
        users,
        kpis: {
          activeEntities,
          totalProjects,
          completedProjects,
          publishedAchievements,
          totalBookings,
          totalAttendees,
          completionRate
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Control Maestro: Crear y actualizar Entidades UNAM (genera admin automático)
export const createEntity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name,
      acronym,
      unamArea = 1,
      campus = 'Ciudad Universitaria',
      coordinatorName = 'Coordinación Maker',
      adminEmail,
      adminPassword = 'PumakerEntity2026!',
      annualProjectGoal = 12,
      annualWorkshopGoal = 16
    } = req.body;

    if (!name || !acronym) {
      res.status(400).json({ success: false, message: 'Nombre y siglas son obligatorios' });
      return;
    }

    const cleanAcronym = String(acronym).trim().toUpperCase();
    const slug = `${slugify(cleanAcronym)}-${Date.now().toString().slice(-4)}`;
    const normalizedEmail = (
      adminEmail || `admin.${slugify(cleanAcronym)}@pumaker.unam.mx`
    )
      .trim()
      .toLowerCase();

    const entity = await prisma.entity.create({
      data: {
        slug,
        name: String(name).trim(),
        acronym: cleanAcronym,
        unamArea: Number(unamArea) || 1,
        campus: String(campus).trim(),
        coordinatorName: String(coordinatorName).trim(),
        adminEmail: normalizedEmail,
        active: true,
        annualProjectGoal: Number(annualProjectGoal) || 12,
        annualWorkshopGoal: Number(annualWorkshopGoal) || 16
      }
    });

    // Crear usuario entity_admin vinculado si el correo no existe
    let createdAdmin = null;
    const existingUser = await prisma.adminUser.findFirst({
      where: { email: normalizedEmail }
    });
    if (!existingUser) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(adminPassword, salt);
      createdAdmin = await prisma.adminUser.create({
        data: {
          username: `admin_${slugify(cleanAcronym)}_${Date.now().toString().slice(-3)}`,
          email: normalizedEmail,
          fullName: String(coordinatorName).trim(),
          passwordHash,
          role: 'entity_admin',
          entityId: entity.id
        },
        select: { id: true, email: true, username: true, fullName: true, role: true, entityId: true }
      });
    }

    res.status(201).json({
      success: true,
      data: {
        entity,
        createdAdmin,
        defaultPassword: createdAdmin ? adminPassword : null
      }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateEntity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { active, annualProjectGoal, annualWorkshopGoal, coordinatorName, campus } = req.body;
    const entity = await prisma.entity.update({
      where: { id },
      data: {
        ...(typeof active === 'boolean' ? { active } : {}),
        ...(annualProjectGoal !== undefined ? { annualProjectGoal: Number(annualProjectGoal) } : {}),
        ...(annualWorkshopGoal !== undefined ? { annualWorkshopGoal: Number(annualWorkshopGoal) } : {}),
        ...(coordinatorName !== undefined ? { coordinatorName } : {}),
        ...(campus !== undefined ? { campus } : {})
      }
    });
    res.json({ success: true, data: entity });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// 4. Control Maestro: Gestión de Usuarios (Super Admin, Entity Admin, Colaborador)
export const createPortalUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { email, username, fullName, password, role = 'entity_admin', entityId } = req.body;
    if (!email || !password) {
      res.status(400).json({ success: false, message: 'Correo y contraseña requeridos' });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const cleanEmail = String(email).trim().toLowerCase();

    const user = await prisma.adminUser.create({
      data: {
        email: cleanEmail,
        username: username ? String(username).trim().toLowerCase() : cleanEmail.split('@')[0],
        fullName: fullName || 'Usuario PUMAKER',
        passwordHash,
        role,
        entityId: role === 'superadmin' || role === 'admin' ? null : entityId || null
      },
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        role: true,
        entityId: true,
        entity: { select: { id: true, acronym: true, name: true } },
        createdAt: true
      }
    });

    res.status(201).json({ success: true, data: user });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// 5. Módulo 1: Espacios, Talleres y Agendamiento
export const createSpace = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user!;
    const master = isMasterRole(user.role);
    const entityId = master ? req.body.entityId : user.entityId;

    if (!entityId || !req.body.title) {
      res.status(400).json({ success: false, message: 'Entidad y título requeridos' });
      return;
    }

    const space = await prisma.makerSpace.create({
      data: {
        entityId,
        kind: req.body.kind || 'taller',
        title: String(req.body.title).trim(),
        equipment: req.body.equipment || 'Equipamiento Maker PC PUMA',
        capacity: Number(req.body.capacity) || 15,
        schedule: req.body.schedule || 'Lun–Vie · 10:00 a 17:00 h',
        modality: req.body.modality || 'Presencial',
        status: 'Disponible'
      },
      include: {
        entity: { select: { id: true, acronym: true, name: true, unamArea: true } }
      }
    });

    res.status(201).json({ success: true, data: space });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createBooking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { spaceId, requesterName, requesterEmail, date, timeSlot, attendees = 1, purpose } = req.body;
    if (!spaceId || !requesterName || !date || !purpose) {
      res.status(400).json({ success: false, message: 'Faltan campos requeridos para agendar' });
      return;
    }

    const space = await prisma.makerSpace.findUnique({ where: { id: spaceId } });
    if (!space) {
      res.status(404).json({ success: false, message: 'Espacio o taller no encontrado' });
      return;
    }

    const booking = await prisma.spaceBooking.create({
      data: {
        spaceId,
        entityId: space.entityId,
        requesterName: String(requesterName).trim(),
        requesterEmail: String(requesterEmail || 'comunidad@unam.mx').trim(),
        date: String(date),
        timeSlot: String(timeSlot || '11:00 - 13:00'),
        attendees: Number(attendees) || 1,
        purpose: String(purpose).trim(),
        status: 'Confirmada'
      },
      include: {
        space: { select: { id: true, title: true, kind: true } },
        entity: { select: { id: true, acronym: true, name: true } }
      }
    });

    res.status(201).json({ success: true, data: booking });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateBookingStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const user = req.user!;
    const existing = await prisma.spaceBooking.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, message: 'Reserva no encontrada' });
      return;
    }
    if (!isMasterRole(user.role) && existing.entityId !== user.entityId) {
      res.status(403).json({ success: false, message: 'No puedes modificar reservas de otra entidad' });
      return;
    }

    const updated = await prisma.spaceBooking.update({
      where: { id },
      data: { status }
    });
    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// 6. Módulos 2 y 3: Subir Proyecto, Seguimiento y Publicar Logro
export const createPortalProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user!;
    const master = isMasterRole(user.role);
    const entityId = master ? req.body.entityId : user.entityId;

    const {
      title,
      summary,
      unamArea = 1,
      categorySlug = 'impresion-3d',
      authorTeam = 'Equipo Maker UNAM',
      stage = 'Prototipado',
      progressPct = 50,
      imageUrl = 'images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg',
      isAchievementPublished = false,
      achievementTitle,
      achievementDescription,
      impactMetric
    } = req.body;

    if (!title || !summary || !entityId) {
      res.status(400).json({ success: false, message: 'Título, resumen y entidad son obligatorios' });
      return;
    }

    const cat =
      (await prisma.category.findFirst({ where: { slug: categorySlug } })) ||
      (await prisma.category.findFirst());
    if (!cat) {
      res.status(400).json({ success: false, message: 'No hay categorías registradas en la base' });
      return;
    }

    const finalStage = isAchievementPublished ? 'Completado' : stage;
    const finalProgress = isAchievementPublished ? 100 : Number(progressPct) || 50;

    const project = await prisma.project.create({
      data: {
        slug: `${slugify(title)}-${Date.now().toString().slice(-4)}`,
        title: String(title).trim(),
        summary: String(summary).trim(),
        content: String(req.body.content || summary).trim(),
        categoryId: cat.id,
        entityId,
        unamArea: Number(unamArea) || 1,
        authorTeam: String(authorTeam).trim(),
        trackingStage: finalStage,
        progressPct: finalProgress,
        isAchievementPublished: Boolean(isAchievementPublished),
        achievementTitle: isAchievementPublished
          ? achievementTitle || `Logro · ${String(title).trim()}`
          : '',
        achievementDescription: isAchievementPublished
          ? achievementDescription || String(summary).trim()
          : '',
        impactMetric: impactMetric || 'Proyecto en desarrollo',
        level: req.body.level || 'intermedio',
        estimatedTime: req.body.estimatedTime || '4 horas',
        materials: req.body.materials || 'Materiales del taller PC PUMA',
        tools: req.body.tools || 'Equipamiento Maker',
        software: req.body.software || 'Open Source',
        stepsJson: JSON.stringify(
          req.body.steps || [
            { step: 1, title: 'Diseño y planeación', detail: summary }
          ]
        ),
        imageUrl,
        expectedResult: impactMetric || 'Prototipo funcional documentado',
        featured: Boolean(isAchievementPublished),
        updates: {
          create: {
            stage: finalStage,
            progressPct: finalProgress,
            note: 'Proyecto registrado en el Portal Institucional PUMAKER.',
            author: user.fullName || user.email
          }
        }
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        entity: { select: { id: true, acronym: true, name: true, unamArea: true } },
        updates: true
      }
    });

    res.status(201).json({ success: true, data: project });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProjectTracking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { trackingStage, progressPct, note } = req.body;
    const user = req.user!;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, message: 'Proyecto no encontrado' });
      return;
    }
    if (!isMasterRole(user.role) && existing.entityId !== user.entityId) {
      res.status(403).json({ success: false, message: 'No puedes editar proyectos de otra entidad' });
      return;
    }

    const updated = await prisma.project.update({
      where: { id },
      data: {
        trackingStage: trackingStage || existing.trackingStage,
        progressPct: progressPct !== undefined ? Number(progressPct) : existing.progressPct,
        updates: {
          create: {
            stage: trackingStage || existing.trackingStage,
            progressPct: progressPct !== undefined ? Number(progressPct) : existing.progressPct,
            note: note || `Actualización de avance a ${progressPct ?? existing.progressPct}%`,
            author: user.fullName || user.email
          }
        }
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        entity: { select: { id: true, acronym: true, name: true, unamArea: true } },
        updates: { orderBy: { createdAt: 'desc' }, take: 5 }
      }
    });

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProjectAchievement = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isAchievementPublished, achievementTitle, achievementDescription, impactMetric } =
      req.body;
    const user = req.user!;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ success: false, message: 'Proyecto no encontrado' });
      return;
    }
    if (!isMasterRole(user.role) && existing.entityId !== user.entityId) {
      res.status(403).json({ success: false, message: 'No puedes publicar logros de otra entidad' });
      return;
    }

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...(typeof isAchievementPublished === 'boolean' ? { isAchievementPublished } : {}),
        ...(achievementTitle !== undefined ? { achievementTitle } : {}),
        ...(achievementDescription !== undefined ? { achievementDescription } : {}),
        ...(impactMetric !== undefined ? { impactMetric } : {})
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        entity: { select: { id: true, acronym: true, name: true, unamArea: true } },
        updates: { orderBy: { createdAt: 'desc' }, take: 5 }
      }
    });

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
