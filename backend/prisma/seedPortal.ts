import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const PROJECT_UNAM_AREA_MAP: Record<string, number> = {
  p2: 1, p4: 1, p9: 1, p12: 1, p15: 1,
  p5: 2, p8: 2, p11: 2,
  p7: 3, p10: 3, p14: 3,
  p1: 4, p3: 4, p6: 4, p13: 4
};

export async function seedPortalData(prisma: PrismaClient) {
  console.log('--- Sembrando Entidades UNAM, Usuarios de Prueba y Módulos del Portal ---');

  const salt = await bcrypt.genSalt(10);

  // 1. Crear las 4 Entidades UNAM Iniciales
  const entitiesDef = [
    {
      slug: 'fad',
      name: 'Facultad de Artes y Diseño (FAD)',
      acronym: 'FAD',
      unamArea: 4,
      campus: 'Xochimilco / Taxco',
      coordinatorName: 'Mtra. Valeria Mendoza',
      adminEmail: 'admin.fad@pumaker.unam.mx',
      annualProjectGoal: 12,
      annualWorkshopGoal: 18
    },
    {
      slug: 'fi',
      name: 'Facultad de Ingeniería (FI)',
      acronym: 'FI',
      unamArea: 1,
      campus: 'Ciudad Universitaria',
      coordinatorName: 'Ing. Diego Castellanos',
      adminEmail: 'admin.fi@pumaker.unam.mx',
      annualProjectGoal: 20,
      annualWorkshopGoal: 24
    },
    {
      slug: 'fq',
      name: 'Facultad de Química (FQ)',
      acronym: 'FQ',
      unamArea: 2,
      campus: 'Ciudad Universitaria',
      coordinatorName: 'Dra. Sofía Alarcón',
      adminEmail: 'admin.fq@pumaker.unam.mx',
      annualProjectGoal: 10,
      annualWorkshopGoal: 14
    },
    {
      slug: 'fcpys',
      name: 'Facultad de Ciencias Políticas y Sociales',
      acronym: 'FCPyS',
      unamArea: 3,
      campus: 'Ciudad Universitaria',
      coordinatorName: 'Lic. Emiliano Torres',
      adminEmail: 'admin.fcpys@pumaker.unam.mx',
      annualProjectGoal: 10,
      annualWorkshopGoal: 12
    }
  ];

  const entityMap = new Map<string, string>();
  for (const e of entitiesDef) {
    const upserted = await prisma.entity.upsert({
      where: { slug: e.slug },
      update: e,
      create: e
    });
    entityMap.set(e.slug, upserted.id);
  }
  console.log(`✓ ${entitiesDef.length} Entidades UNAM sembradas (FAD, FI, FQ, FCPyS).`);

  // 2. Crear Usuarios de Prueba (Super Admin, Admin General, Admins por Entidad, Colaborador)
  const usersDef = [
    {
      username: 'superadmin',
      email: 'superadmin@pumaker.unam.mx',
      fullName: 'Control Maestro PC PUMA · UNAM',
      pass: 'SuperAdmin2026!',
      role: 'superadmin',
      entityId: null
    },
    {
      username: 'admin',
      email: 'admin@pumaker.unam.mx',
      fullName: 'Administrador General PUMAKER',
      pass: 'Pumaker2026!AdminSecure',
      role: 'superadmin',
      entityId: null
    },
    {
      username: 'admin_fad',
      email: 'admin.fad@pumaker.unam.mx',
      fullName: 'Mtra. Valeria Mendoza (FAD)',
      pass: 'AdminFad2026!',
      role: 'entity_admin',
      entityId: entityMap.get('fad')!
    },
    {
      username: 'admin_fi',
      email: 'admin.fi@pumaker.unam.mx',
      fullName: 'Ing. Diego Castellanos (FI)',
      pass: 'AdminFi2026!',
      role: 'entity_admin',
      entityId: entityMap.get('fi')!
    },
    {
      username: 'admin_fq',
      email: 'admin.fq@pumaker.unam.mx',
      fullName: 'Dra. Sofía Alarcón (FQ)',
      pass: 'AdminFq2026!',
      role: 'entity_admin',
      entityId: entityMap.get('fq')!
    },
    {
      username: 'admin_fcpys',
      email: 'admin.fcpys@pumaker.unam.mx',
      fullName: 'Lic. Emiliano Torres (FCPyS)',
      pass: 'AdminFcpys2026!',
      role: 'entity_admin',
      entityId: entityMap.get('fcpys')!
    },
    {
      username: 'colaborador',
      email: 'colaborador@pumaker.unam.mx',
      fullName: 'Carlos Méndez · Colaborador Maker FI',
      pass: 'MakerColab2026!',
      role: 'collaborator',
      entityId: entityMap.get('fi')!
    }
  ];

  for (const u of usersDef) {
    const passwordHash = await bcrypt.hash(u.pass, salt);
    await prisma.adminUser.upsert({
      where: { email: u.email },
      update: {
        fullName: u.fullName,
        role: u.role,
        entityId: u.entityId,
        passwordHash
      },
      create: {
        username: u.username,
        email: u.email,
        fullName: u.fullName,
        passwordHash,
        role: u.role,
        entityId: u.entityId
      }
    });
  }
  console.log(`✓ ${usersDef.length} usuarios de prueba sembrados (SuperAdmin, Entity Admins, Colaborador).`);

  // 3. Asignar unamArea (1..4) a los 15 proyectos base existentes
  const allProjects = await prisma.project.findMany();
  for (const proj of allProjects) {
    const prefix = proj.slug.split('-')[0];
    const mappedArea = PROJECT_UNAM_AREA_MAP[prefix];
    if (mappedArea) {
      await prisma.project.update({
        where: { id: proj.id },
        data: { unamArea: mappedArea }
      });
    }
  }

  // 4. Sembrar Proyectos Institucionales de Seguimiento y Logros (solo si aún no hay proyectos con entidad)
  const existingEntityProjs = await prisma.project.count({ where: { entityId: { not: null } } });
  if (existingEntityProjs === 0) {
    const cat3d = await prisma.category.findFirst({ where: { slug: 'impresion-3d' } });
    const catElec = await prisma.category.findFirst({ where: { slug: 'electronica' } });
    const fallbackCat = cat3d || catElec || (await prisma.category.findFirst());

    if (fallbackCat) {
      const institutionalProjects = [
        {
          slug: 'logro-fq-protesis-pediatrica-3d',
          title: 'Prótesis Pediátrica Modular 3D (Red e-NABLE UNAM)',
          summary: 'Fabricación paramétrica de mano y antebrazo funcional termomoldeado en PLA grado seguro.',
          content: 'Proyecto interdisciplinario desarrollado en el laboratorio PC PUMA de Química y Medicina.',
          categoryId: (cat3d || fallbackCat).id,
          entityId: entityMap.get('fq')!,
          unamArea: 2,
          authorTeam: 'Brigada BioMaker · FQ + Medicina',
          trackingStage: 'Completado',
          progressPct: 100,
          isAchievementPublished: true,
          achievementTitle: 'Logro Destacado · 14 Prótesis Funcionales Entregadas',
          achievementDescription:
            'Proyecto colaborativo entre Química, Medicina y PC PUMA que redujo en 85% el costo de prótesis infantiles mediante manufactura aditiva abierta.',
          impactMetric: '14 beneficiarios directos',
          level: 'intermedio',
          estimatedTime: '8 horas',
          materials: 'PLA grado seguro, ligas tensoras, velcro médico',
          tools: 'Impresora 3D FDM, pistola de calor',
          software: 'OpenSCAD, UltiMaker Cura',
          stepsJson: JSON.stringify([{ step: 1, title: 'Escaneo y parametrización', detail: 'Ajuste de escala anatómica' }]),
          imageUrl: 'images/projects/p5-brazo-protesico-unlimbited-e.jpg',
          expectedResult: 'Prótesis articulada entregada',
          featured: true
        },
        {
          slug: 'logro-fad-senaletica-tactil-3d',
          title: 'Sistema de Señalética Táctil y Sellos Editoriales 3D',
          summary: 'Sellos de grabado editorial y placas Braille para galerías universitarias de la FAD.',
          content: 'Diseño inclusivo producido con manufactura aditiva sustentable.',
          categoryId: (cat3d || fallbackCat).id,
          entityId: entityMap.get('fad')!,
          unamArea: 4,
          authorTeam: 'Taller de Diseño Digital FAD',
          trackingStage: 'Completado',
          progressPct: 100,
          isAchievementPublished: true,
          achievementTitle: 'Logro Cultural · Galería Accesible FAD',
          achievementDescription:
            'Implementación completa de cédulas táctiles y sellos institucionales producidos con filamento reciclado en PC PUMA FAD.',
          impactMetric: '32 piezas instaladas en exposición',
          level: 'inicial',
          estimatedTime: '4 horas',
          materials: 'PLA reciclado, resina epóxica',
          tools: 'Impresora 3D, Cortadora Láser',
          software: 'Fusion 360, Inkscape',
          stepsJson: JSON.stringify([{ step: 1, title: 'Tipografía y relieve Braille', detail: 'Modelado de placas táctiles' }]),
          imageUrl: 'images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg',
          expectedResult: 'Galería accesible',
          featured: true
        },
        {
          slug: 'seguimiento-fi-plataforma-robotica-4dof',
          title: 'Plataforma Educativa Robótica 4-DOF y Laberinto Activo',
          summary: 'Módulo de entrenamiento en cinemática inversa y control con servomotores para alumnos de primer ingreso.',
          content: 'En fase de validación técnica con grupos piloto de Ingeniería.',
          categoryId: (catElec || fallbackCat).id,
          entityId: entityMap.get('fi')!,
          unamArea: 1,
          authorTeam: 'Semillero Mecatrónica FI',
          trackingStage: 'Validación',
          progressPct: 82,
          isAchievementPublished: false,
          impactMetric: '6 kits piloto en aula',
          level: 'avanzado',
          estimatedTime: '12 horas',
          materials: 'Servos MG996R, Arduino Nano, triplay 3mm',
          tools: 'Láser CO2, cautín',
          software: 'Arduino IDE, Fusion 360',
          stepsJson: JSON.stringify([{ step: 1, title: 'Control PID', detail: 'Calibración de servos' }]),
          imageUrl: 'images/projects/p12-robot-laberinto-con-arduino-.jpg',
          expectedResult: 'Kit didáctico validado',
          featured: false
        },
        {
          slug: 'logro-fcpys-maqueta-cruce-seguro',
          title: 'Maqueta Participativa de Cruce Seguro Peatonal',
          summary: 'Prototipo interactivo con Arduino y sensores para talleres de movilidad urbana en escuelas públicas.',
          content: 'Talleres de ciencia ciudadana y urbanismo participativo.',
          categoryId: (catElec || fallbackCat).id,
          entityId: entityMap.get('fcpys')!,
          unamArea: 3,
          authorTeam: 'Laboratorio Ciudadano FCPyS',
          trackingStage: 'Completado',
          progressPct: 100,
          isAchievementPublished: true,
          achievementTitle: 'Logro Social · 5 Talleres Escolares de Movilidad',
          achievementDescription:
            'Permitió a más de 180 estudiantes de secundaria experimentar el diseño de cruces peatonales inteligentes con tecnología abierta.',
          impactMetric: '180+ participantes en alcaldías',
          level: 'inicial',
          estimatedTime: '5 horas',
          materials: 'Arduino Uno, LEDs, pulsadores, MDF',
          tools: 'Protoboard, corte láser',
          software: 'Tinkercad, Arduino IDE',
          stepsJson: JSON.stringify([{ step: 1, title: 'Semáforo interactivo', detail: 'Programación de secuencia peatonal' }]),
          imageUrl: 'images/projects/p10-semaforo-arduino-con-boton-p.jpg',
          expectedResult: 'Maqueta urbana funcional',
          featured: true
        }
      ];

      for (const ip of institutionalProjects) {
        await prisma.project.upsert({
          where: { slug: ip.slug },
          update: ip,
          create: {
            ...ip,
            updates: {
              create: {
                stage: ip.trackingStage,
                progressPct: ip.progressPct,
                note: 'Registro inicial en Portal Institucional UNAM.',
                author: 'Control Maestro PC PUMA'
              }
            }
          }
        });
      }
      console.log('✓ Proyectos institucionales y logros de entidades sembrados.');
    }
  }

  // 5. Sembrar Espacios / Talleres y Reservas iniciales si no existen
  const existingSpaces = await prisma.makerSpace.count();
  if (existingSpaces === 0) {
    const spFad = await prisma.makerSpace.create({
      data: {
        entityId: entityMap.get('fad')!,
        kind: 'espacio',
        title: 'Taller PC PUMA FAD · Impresión 3D y Láser',
        equipment: 'Bambu Lab A1, Prusa MK4, Cortadora Láser CO2 80W, Silhouette Cameo 5',
        capacity: 14,
        schedule: 'Lun–Vie · 09:00 a 18:00 h',
        modality: 'Presencial',
        status: 'Disponible'
      }
    });

    const spFi = await prisma.makerSpace.create({
      data: {
        entityId: entityMap.get('fi')!,
        kind: 'taller',
        title: 'Taller Intensivo: Robótica Móvil y Telemetría ESP32',
        equipment: 'Estaciones de soldadura, osciloscopios, kits rover 4WD',
        capacity: 20,
        schedule: 'Mar y Jue · 11:00 a 13:30 h',
        modality: 'Presencial',
        status: 'Disponible'
      }
    });

    const spFq = await prisma.makerSpace.create({
      data: {
        entityId: entityMap.get('fq')!,
        kind: 'taller',
        title: 'Fabricación de Modelos Moleculares y Sensores Ambientales',
        equipment: 'Cortadora Láser, sensores DHT22/CO2, Arduino Uno',
        capacity: 16,
        schedule: 'Mié · 15:00 a 17:00 h',
        modality: 'Híbrido',
        status: 'Disponible'
      }
    });

    await prisma.makerSpace.create({
      data: {
        entityId: entityMap.get('fcpys')!,
        kind: 'espacio',
        title: 'Laboratorio de Medios, Podcast & Gráfica Comunitaria',
        equipment: 'Cámaras mirrorless, micrófonos Shure, plancha térmica HTV',
        capacity: 12,
        schedule: 'Lun–Vie · 10:00 a 17:00 h',
        modality: 'Presencial',
        status: 'Disponible'
      }
    });

    await prisma.spaceBooking.createMany({
      data: [
        {
          spaceId: spFad.id,
          entityId: entityMap.get('fad')!,
          requesterName: 'Colectivo Gráfica Experimental',
          requesterEmail: 'grafica@fad.unam.mx',
          date: '2026-12-11',
          timeSlot: '10:00 - 12:00',
          attendees: 8,
          purpose: 'Corte láser de prototipos de señalética inclusiva Braille',
          status: 'Confirmada'
        },
        {
          spaceId: spFi.id,
          entityId: entityMap.get('fi')!,
          requesterName: 'Equipo PUMA Robotics',
          requesterEmail: 'robotics@ingenieria.unam.mx',
          date: '2026-12-12',
          timeSlot: '11:00 - 13:30',
          attendees: 14,
          purpose: 'Calibración de sensores ultrasónicos y PID para rover escolar',
          status: 'En curso'
        },
        {
          spaceId: spFq.id,
          entityId: entityMap.get('fq')!,
          requesterName: 'Laboratorio BioMaker',
          requesterEmail: 'biomaker@quimica.unam.mx',
          date: '2026-12-10',
          timeSlot: '15:00 - 17:00',
          attendees: 11,
          purpose: 'Corte por lotes de modelos moleculares de cafeína y aspirina',
          status: 'Completada'
        }
      ]
    });
    console.log('✓ Espacios Maker, Talleres y Reservaciones iniciales sembradas.');
  }
}

// Permite ejecutar directamente con `npx tsx prisma/seedPortal.ts`
if (process.argv[1] && process.argv[1].endsWith('seedPortal.ts')) {
  const prisma = new PrismaClient();
  seedPortalData(prisma)
    .then(() => prisma.$disconnect())
    .catch((e) => {
      console.error(e);
      prisma.$disconnect();
      process.exit(1);
    });
}
