// Catálogo oficial de los 15 Proyectos Maker de PUMAKER
// Extraído y enriquecido pedagógicamente desde 15-proyectos-maker.html
import { Project } from '../types';

export interface ProjectMaterialItem {
  name: string;
  quantity: string;
  specs?: string;
  alternative?: string;
}

export interface ProjectVideoItem {
  youtubeId: string;
  title: string;
  channelTitle: string;
  url: string;
  thumbnailUrl: string;
  note?: string;
}

export interface ProjectDetailedStep {
  step: number;
  title: string;
  detail: string;
  tip?: string;
}

export interface EnrichedProject extends Project {
  num: string;
  difficulty: string;
  duration: string;
  materialsList: ProjectMaterialItem[];
  videos: ProjectVideoItem[];
  gallery: string[];
  steps: ProjectDetailedStep[];
  whatWillLearn: string[];
  realWorldApplication: string;
  beginnerTips: string;
  variantsAndCustomization: string;
  advancedChallenges: string;
  warnings: string[];
  testingChecklist: string[];
  source: {
    text: string;
    url: string;
  };
  tags: string[];
}

export const projects15Data: EnrichedProject[] = [
  {
    "id": "p1",
    "num": "01",
    "slug": "p1-sello-de-cera-impreso-en-3d-f",
    "title": "Sello de cera impreso en 3D (Fusion 360)",
    "summary": "Diseña en Fusion 360 e imprime un sello de cera personalizado para cerrar sobres: el proyecto de primera impresión de la clase gratuita de Instructables.",
    "content": "Diseña en Fusion 360 e imprime un sello de cera personalizado para cerrar sobres: el proyecto de primera impresión de la clase gratuita de Instructables.",
    "description": "Diseña en Fusion 360 e imprime un sello de cera personalizado para cerrar sobres: el proyecto de primera impresión de la clase gratuita de Instructables.",
    "extendedDescription": "El sello de lacre personalizado es el proyecto clásico por excelencia para iniciarse en el diseño 3D con Autodesk Fusion 360 y la impresión 3D FDM. A través de este ejercicio práctico, aprendes a transformar una idea o dibujo vectorial en un objeto ergonómico de dos partes: una base estampadora con relieve negativo invertido y un mango torneado diseñado mediante revolución paramétrica. Al finalizar, contarás con una herramienta funcional para lacrar sobres, diplomas o invitaciones con cera real.",
    "category": {
      "id": "impresion-3d",
      "name": "Impresión 3D",
      "slug": "impresion-3d",
      "color": "#2563EB",
      "icon": "Box"
    },
    "categoryId": "impresion-3d",
    "difficulty": "Inicial",
    "level": "inicial",
    "duration": "2–3 h diseño + 1–2 h impresión",
    "estimatedTime": "2–3 h diseño + 1–2 h impresión",
    "imageUrl": "images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg",
    "imageAlt": "Sello de cera impreso en 3D junto a su impresión en cera verde sobre un sobre",
    "gallery": [
      "images/projects/p1-sello-de-cera-impreso-en-3d-f.jpg",
      "https://i.ytimg.com/vi/qvrHuaHhqHI/hqdefault.jpg",
      "https://i.ytimg.com/vi/6q1X9JJsHLw/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Fusion 360 (gratis para estudiantes)",
        "quantity": "1 instalación"
      },
      {
        "name": "Filamento PLA, cantidad pequeña (~20–50 g)",
        "quantity": "1"
      },
      {
        "name": "Cera para sellar",
        "quantity": "1 barra"
      },
      {
        "name": "Sobre o papel para probar",
        "quantity": "1–2"
      }
    ],
    "materials": "Fusion 360 (gratis para estudiantes) (1 instalación), Filamento PLA, cantidad pequeña (~20–50 g) (1), Cera para sellar (1 barra), Sobre o papel para probar (1–2)",
    "tools": "Computadora; impresora 3D (adaptable a Bambu Lab A1); laminador (Bambu Studio o Cura).",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Crea un diseño nuevo en Fusion 360."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Boceta el gráfico del sello."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Extruye el gráfico."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Bisela (chamfer) los bordes."
      },
      {
        "step": 5,
        "title": "Boceta un perfil nuevo",
        "detail": "el mango."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Revoluciona el perfil para formar el mango."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Exporta, lamina e imprime."
      },
      {
        "step": 8,
        "title": "Aplica lo aprendido",
        "detail": "personaliza tu propio gráfico."
      },
      {
        "step": 9,
        "title": "Paso 9",
        "detail": "Comparte e imprime el resultado."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Crea un diseño nuevo en Fusion 360.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Boceta el gráfico del sello.\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Extruye el gráfico.\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Bisela (chamfer) los bordes.\"}, {\"step\": 5, \"title\": \"Boceta un perfil nuevo\", \"detail\": \"el mango.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Revoluciona el perfil para formar el mango.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Exporta, lamina e imprime.\"}, {\"step\": 8, \"title\": \"Aplica lo aprendido\", \"detail\": \"personaliza tu propio gráfico.\"}, {\"step\": 9, \"title\": \"Paso 9\", \"detail\": \"Comparte e imprime el resultado.\"}]",
    "result": "Un sello de cera funcional y personalizado. Aprendes el flujo completo diseño → impresión: boceto, extrusión y revolución en Fusion 360.",
    "expectedResult": "Un sello de cera funcional y personalizado. Aprendes el flujo completo diseño → impresión: boceto, extrusión y revolución en Fusion 360.",
    "videos": [
      {
        "youtubeId": "qvrHuaHhqHI",
        "title": "Fusion 360 Tutorial for Absolute Beginners (2020)",
        "channelTitle": "Product Design Online",
        "url": "https://www.youtube.com/watch?v=qvrHuaHhqHI",
        "thumbnailUrl": "https://i.ytimg.com/vi/qvrHuaHhqHI/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "6q1X9JJsHLw",
        "title": "Introducción e instalación de Fusion 360",
        "channelTitle": "Carlos3DPrint",
        "url": "https://www.youtube.com/watch?v=6q1X9JJsHLw",
        "thumbnailUrl": "https://i.ytimg.com/vi/6q1X9JJsHLw/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(instrucciones con fotos, clase gratuita de Instructables, 2016, act. 2019): instructables.com/id/How-to-Get-Started-With-3D-Printing",
      "url": "https://www.instructables.com/id/How-to-Get-Started-With-3D-Printing/"
    },
    "tags": [
      "Impresión 3D",
      "Fusion 360",
      "PLA",
      "Cura"
    ],
    "whatWillLearn": [
      "Flujo completo de manufactura aditiva: del boceto 2D en CAD a la pieza física.",
      "Operaciones básicas de modelado 3D en Fusion 360: boceto, cotas, extrusión, revolución y chaflán (chamfer).",
      "Cálculo de tolerancias mecánicas para que el relieve del sello imprima con nitidez en cera caliente sin deformarse.",
      "Laminación optimizada: orientación en la cama de impresión, altura de capa de 0.16 mm para detalles finos y 100% de relleno en la cabeza del sello."
    ],
    "realWorldApplication": "Personalización de correspondencia corporativa, diplomas universitarios, empaque artesanal de productos, diseño de identidad de marca física y comprensión de matrices para fundición o estampado.",
    "beginnerTips": "Lava la placa de impresión con alcohol isopropílico para asegurar una adhesión perfecta de los detalles finos. Al estampar con cera caliente, aplica una gota de aceite vegetal o sumerge el sello en agua fría antes de presionar para evitar que el plástico PLA se pegue a la cera.",
    "variantsAndCustomization": "Prueba diseñar sellos intercambiables mediante una rosca métrica M8 entre el mango y la base, o incorpora el monograma de tu facultad o escudo personal.",
    "advancedChallenges": "Modela un mango bimetálico combinando una inserción de latón pesado torneado o imprime la cabeza en filamento con carga de bronce/cobre para lograr pulido metálico real.",
    "warnings": [
      "No dejes el sello de PLA apoyado directamente sobre cera hirviendo por más de 15 segundos para evitar ablandamiento térmico (el PLA empieza a ablandarse a 60 °C)."
    ],
    "testingChecklist": [
      "El relieve del gráfico es visible al tacto y tiene una altura de al menos 1.5 a 2 mm.",
      "El mango se sujeta cómodamente con los dedos índice y pulgar.",
      "La impresión de prueba en cera o plastilina reproduce el dibujo de forma nítida y legible (en sentido correcto al estampar)."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  },
  {
    "id": "p2",
    "num": "02",
    "slug": "p2-la-mejor-aspa-para-un-parque-e",
    "title": "La mejor aspa para un parque eólico (reto Tinkercad)",
    "summary": "Reto STEM por problemas: prueba aspas prediseñadas y luego diseña, imprime y prueba la tuya en Tinkercad, equilibrando eficiencia y desempeño.",
    "content": "Reto STEM por problemas: prueba aspas prediseñadas y luego diseña, imprime y prueba la tuya en Tinkercad, equilibrando eficiencia y desempeño.",
    "description": "Reto STEM por problemas: prueba aspas prediseñadas y luego diseña, imprime y prueba la tuya en Tinkercad, equilibrando eficiencia y desempeño.",
    "extendedDescription": "Inspirado en la currícula oficial de MyStemKits y el reto de energía eólica de Instructables, este proyecto desafía al creador a diseñar el álabe o aspa más eficiente para un aerogenerador a escala. Los estudiantes primero miden la potencia generada por aspas prediseñadas y luego utilizan Tinkercad para modelar prototipos experimentales variando la curvatura, longitud y ángulo, evaluando el voltaje generado bajo un ventilador de velocidad controlada.",
    "category": {
      "id": "impresion-3d",
      "name": "Impresión 3D",
      "slug": "impresion-3d",
      "color": "#2563EB",
      "icon": "Box"
    },
    "categoryId": "impresion-3d",
    "difficulty": "Principiante–Intermedio",
    "level": "intermedio",
    "duration": "5 sesiones de 50 min",
    "estimatedTime": "5 sesiones de 50 min",
    "imageUrl": "images/projects/p2-la-mejor-aspa-para-un-parque-e.webp",
    "imageAlt": "Aspa de turbina eólica impresa en 3D montada en su base de prueba",
    "gallery": [
      "images/projects/p2-la-mejor-aspa-para-un-parque-e.webp",
      "https://i.ytimg.com/vi/DtlmVaoMNMc/hqdefault.jpg",
      "https://i.ytimg.com/vi/-MNqp65_V-k/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Computadora con internet",
        "quantity": "1"
      },
      {
        "name": "Ventilador potente",
        "quantity": "1 (compartido)"
      },
      {
        "name": "Lápices #2",
        "quantity": "4"
      },
      {
        "name": "Cuerda × 1, cinta adhesiva",
        "quantity": "1"
      },
      {
        "name": "Filamento PLA (piezas al 15% de relleno; pesas al 100%, capa 0.3 mm)",
        "quantity": "1 unidad"
      },
      {
        "name": "Set impreso por equipo: parte superior de la base × 1, pies de base × 3, carrete × 1, centradores × 2, aspas de muestra × 4, pesas",
        "quantity": "3"
      }
    ],
    "materials": "Computadora con internet (1), Ventilador potente (1 (compartido)), Lápices #2 (4), Cuerda × 1, cinta adhesiva (1), Filamento PLA (piezas al 15% de relleno; pesas al 100%, capa 0.3 mm) (1 unidad), Set impreso por equipo: parte superior de la base × 1, pies de base × 3, carrete × 1, centradores × 2, aspas de muestra × 4, pesas (3)",
    "tools": "Impresora 3D (Bambu Lab A1); Tinkercad (gratis, en el navegador); laminador.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Prepara y descarga los STL y la guía del modelo; imprime base y aspas."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Imprime las pesas al 100% de relleno."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Arma según la guía y prueba las aspas prediseñadas."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Planea tu aspa en papel milimétrico."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Configura el espacio de trabajo y la regla en Tinkercad (punto medio)."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Crea el aspa con el generador de formas, ángulo ~45°."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Perfora el hueco para el lápiz (hexágono 8.25 × 7.145 mm, como hueco)."
      },
      {
        "step": 8,
        "title": "Paso 8",
        "detail": "Aplana la base con un hueco en forma de caja."
      },
      {
        "step": 9,
        "title": "Paso 9",
        "detail": "Agrupa, exporta el STL e imprime."
      },
      {
        "step": 10,
        "title": "Paso 10",
        "detail": "Prueba, compara, revisa y vuelve a optimizar."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Prepara y descarga los STL y la guía del modelo; imprime base y aspas.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Imprime las pesas al 100% de relleno.\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Arma según la guía y prueba las aspas prediseñadas.\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Planea tu aspa en papel milimétrico.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Configura el espacio de trabajo y la regla en Tinkercad (punto medio).\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Crea el aspa con el generador de formas, ángulo ~45°.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Perfora el hueco para el lápiz (hexágono 8.25 × 7.145 mm, como hueco).\"}, {\"step\": 8, \"title\": \"Paso 8\", \"detail\": \"Aplana la base con un hueco en forma de caja.\"}, {\"step\": 9, \"title\": \"Paso 9\", \"detail\": \"Agrupa, exporta el STL e imprime.\"}, {\"step\": 10, \"title\": \"Paso 10\", \"detail\": \"Prueba, compara, revisa y vuelve a optimizar.\"}]",
    "result": "Una turbina probada e iterada que levanta pesas con el viento. Aprendes área superficial, gráficas, diseño de ingeniería, Tinkercad y el ciclo probar–revisar. Ideal como entrada de bachillerato.",
    "expectedResult": "Una turbina probada e iterada que levanta pesas con el viento. Aprendes área superficial, gráficas, diseño de ingeniería, Tinkercad y el ciclo probar–revisar. Ideal como entrada de bachillerato.",
    "videos": [
      {
        "youtubeId": "DtlmVaoMNMc",
        "title": "Tinkercad Tutorial Part 1",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=DtlmVaoMNMc",
        "thumbnailUrl": "https://i.ytimg.com/vi/DtlmVaoMNMc/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "-MNqp65_V-k",
        "title": "Can I Make A Working Wind Turbine?",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=-MNqp65_V-k",
        "thumbnailUrl": "https://i.ytimg.com/vi/-MNqp65_V-k/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables / MyStemKits, 10 pasos con fotos): instructables.com/How-to-Design-the-Best-Wind-Farm-Blade-in-Tinkerca",
      "url": "https://www.instructables.com/How-to-Design-the-Best-Wind-Farm-Blade-in-Tinkerca/"
    },
    "tags": [
      "Impresión 3D",
      "Tinkercad",
      "PLA"
    ],
    "whatWillLearn": [
      "Principios de aerodinámica aplicada: ángulo de ataque, cuerda aerodinámica, torsión del aspa y sustentación vs. arrastre.",
      "Diseño paramétrico y modelado libre con Tinkercad utilizando operaciones booleanas de unión y hueco.",
      "Metodología de diseño e iteración basada en ingeniería STEM: medición, prueba en túnel de viento casero y optimización.",
      "Influencia del porcentaje de relleno (infill) y balance estático/dinámico en rotores de alta velocidad."
    ],
    "realWorldApplication": "Diseño de turbinas eólicas para generación renovable, hélices de drones, ventiladores de enfriamiento para computadoras y comprensión de dinámica de fluidos.",
    "beginnerTips": "Comienza duplicando un aspa recta básica y aplica una inclinación de 15 a 20 grados respecto al plano de rotación. Mantén las tres aspas idénticas en peso imprimiéndolas al mismo tiempo para evitar vibraciones destructivas.",
    "variantsAndCustomization": "Compara el rendimiento de configuraciones de 2, 3 y 5 aspas, o diseña aspas biomiméticas inspiradas en las aletas de las ballenas jorobadas (borde dentado).",
    "advancedChallenges": "Conecta el motor DC a un multímetro o Arduino con sensor de voltaje para graficar en tiempo real curvas de potencia en función de la velocidad del viento.",
    "warnings": [
      "Usa gafas de protección durante las pruebas con ventilador para evitar lesiones en caso de que un aspa mal laminada se fracture a alta velocidad."
    ],
    "testingChecklist": [
      "Las aspas encajan a presión en el cubo central sin holguras excesivas.",
      "El rotor gira libremente con un soplo suave sin atascarse.",
      "Bajo el flujo del ventilador se registra generación de voltaje continuo en las terminales del motor."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p3",
    "num": "03",
    "slug": "p3-sable-de-luz-led-impreso-en-3d",
    "title": "Sable de luz LED impreso en 3D (Arduino Nano)",
    "summary": "Modela e imprime la empuñadura y las tapas, programa una tira LED con Arduino Nano y móntala dentro de un tubo de acrílico.",
    "content": "Modela e imprime la empuñadura y las tapas, programa una tira LED con Arduino Nano y móntala dentro de un tubo de acrílico.",
    "description": "Modela e imprime la empuñadura y las tapas, programa una tira LED con Arduino Nano y móntala dentro de un tubo de acrílico.",
    "extendedDescription": "El sable de luz LED combina impresión 3D de alta resistencia y electrónica programable compacta con Arduino Nano. El proyecto abarca el diseño ergonómico de la empuñadura (chasis interno, alojamiento de batería 18650, puerto de carga y botón pulsador) y el montaje de una tira LED de alta luminosidad dentro de un tubo difusor para crear efectos de encendido progresivo, cambio de color y parpadeo.",
    "category": {
      "id": "impresion-3d",
      "name": "Impresión 3D",
      "slug": "impresion-3d",
      "color": "#2563EB",
      "icon": "Box"
    },
    "categoryId": "impresion-3d",
    "difficulty": "Intermedio",
    "level": "intermedio",
    "duration": "6–10 h est.",
    "estimatedTime": "6–10 h est.",
    "imageUrl": "images/projects/p3-sable-de-luz-led-impreso-en-3d.jpg",
    "imageAlt": "Sable de luz LED impreso en 3D encendido, sostenido en una mano",
    "gallery": [
      "images/projects/p3-sable-de-luz-led-impreso-en-3d.jpg",
      "https://i.ytimg.com/vi/Xr2j5BrkWps/hqdefault.jpg",
      "https://i.ytimg.com/vi/a6D3AP028IA/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Arduino Nano",
        "quantity": "1"
      },
      {
        "name": "Interruptor de botón",
        "quantity": "1"
      },
      {
        "name": "Tira LED programable",
        "quantity": "1"
      },
      {
        "name": "Filamento PLA",
        "quantity": "1 carrete (compartido)"
      },
      {
        "name": "Pegamento instantáneo o silicón caliente",
        "quantity": "1"
      },
      {
        "name": "Pilas AA × 2 o más + portapilas AA",
        "quantity": "1"
      },
      {
        "name": "Pintura en aerosol blanca",
        "quantity": "1"
      },
      {
        "name": "Tubo de acrílico ~60 cm, 1.25″ ext. / 1″ int.",
        "quantity": "1"
      },
      {
        "name": "Tubo termorretráctil",
        "quantity": "1 set"
      },
      {
        "name": "Cables Dupont macho–hembra",
        "quantity": "varios"
      }
    ],
    "materials": "Arduino Nano (1), Interruptor de botón (1), Tira LED programable (1), Filamento PLA (1 carrete (compartido)), Pegamento instantáneo o silicón caliente (1), Pilas AA × 2 o más + portapilas AA (1), Pintura en aerosol blanca (1), Tubo de acrílico ~60 cm, 1.25″ ext. / 1″ int. (1), Tubo termorretráctil (1 set), Cables Dupont macho–hembra (varios)",
    "tools": "Impresora 3D + CAD (Onshape en la fuente; adaptable a Fusion/Tinkercad); laminador; pinzas, pelacables, tijeras de precisión; Arduino IDE.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Modela en CAD la empuñadura (hueco para el interruptor, anillos de agarre), la tapa inferior (rosca o fricción) y la tapa superior."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Lamina (con soportes donde haga falta) e imprime; retira los soportes con cuidado."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Programa los LED en Arduino IDE con la librería FastLED (ejemplo de la fuente: rojo/azul alternando cada 3 s; define el número de LED)."
      },
      {
        "step": 4,
        "title": "Prepara",
        "detail": "pinta el tubo con 2 capas delgadas de blanco y deja secar; dobla la tira LED sobre sí misma; pela y empalma cables, aísla con termorretráctil; prueba el circuito antes de armar."
      },
      {
        "step": 5,
        "title": "Arma",
        "detail": "mete la tira en el tubo, el Arduino y las pilas en la empuñadura, coloca el tubo, encaja el interruptor y enrosca la tapa inferior."
      },
      {
        "step": 6,
        "title": "Mejoras opcionales",
        "detail": "ordena el cableado y deja las pilas accesibles para cambiarlas."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Modela en CAD la empuñadura (hueco para el interruptor, anillos de agarre), la tapa inferior (rosca o fricción) y la tapa superior.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Lamina (con soportes donde haga falta) e imprime; retira los soportes con cuidado.\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Programa los LED en Arduino IDE con la librería FastLED (ejemplo de la fuente: rojo/azul alternando cada 3 s; define el número de LED).\"}, {\"step\": 4, \"title\": \"Prepara\", \"detail\": \"pinta el tubo con 2 capas delgadas de blanco y deja secar; dobla la tira LED sobre sí misma; pela y empalma cables, aísla con termorretráctil; prueba el circuito antes de armar.\"}, {\"step\": 5, \"title\": \"Arma\", \"detail\": \"mete la tira en el tubo, el Arduino y las pilas en la empuñadura, coloca el tubo, encaja el interruptor y enrosca la tapa inferior.\"}, {\"step\": 6, \"title\": \"Mejoras opcionales\", \"detail\": \"ordena el cableado y deja las pilas accesibles para cambiarlas.\"}]",
    "result": "Un sable de luz funcional que cambia de color. Aprendes tolerancias en CAD, laminado y soportes, Arduino + FastLED, empalmes sin soldadura y la regla de oro: probar antes de ensamblar. El autor lo describe como «un poco ambicioso para un principiante».",
    "expectedResult": "Un sable de luz funcional que cambia de color. Aprendes tolerancias en CAD, laminado y soportes, Arduino + FastLED, empalmes sin soldadura y la regla de oro: probar antes de ensamblar. El autor lo describe como «un poco ambicioso para un principiante».",
    "videos": [
      {
        "youtubeId": "Xr2j5BrkWps",
        "title": "making my own Star Wars NeoPixel Lightsaber",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=Xr2j5BrkWps",
        "thumbnailUrl": "https://i.ytimg.com/vi/Xr2j5BrkWps/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "a6D3AP028IA",
        "title": "Secuencia LED con Arduino Nano",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=a6D3AP028IA",
        "thumbnailUrl": "https://i.ytimg.com/vi/a6D3AP028IA/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 6 pasos con fotos, 2021): instructables.com/3-D-Printed-LED-Lightsaber",
      "url": "https://www.instructables.com/3-D-Printed-LED-Lightsaber/?amp_page=true"
    },
    "tags": [
      "Impresión 3D",
      "Tinkercad",
      "Arduino",
      "PLA",
      "Onshape"
    ],
    "whatWillLearn": [
      "Integración mecatrónica: ensamble mecánico de precisión con electrónica interna empaquetada a presión.",
      "Programación de microcontroladores Arduino Nano: lectura de pulsador por interrupción y control de señales PWM.",
      "Alimentación y gestión de energía para tiras LED direccionables (WS2812B / NeoPixel) mediante baterías recargables.",
      "Diseño de piezas cilíndricas roscadas y tolerancias de deslizamiento para tubos de policarbonato/acrílico difusor."
    ],
    "realWorldApplication": "Prototipado de utilería escénica (props) cinematográfica, diseño de linternas profesionales de inspección, señalización vial de emergencia y diseño de carcasas de productos electrónicos portátiles.",
    "beginnerTips": "Coloca un capacitor electrolítico de 1000 µF entre positivo y negativo de la tira LED para proteger los diodos de picos de voltaje al encender la batería.",
    "variantsAndCustomization": "Añade un sensor inercial MPU-6050 (giróscopo/acelerómetro) y un módulo de audio DFPlayer Mini para reproducir sonidos de zumbido y choque sincronizados con el movimiento.",
    "advancedChallenges": "Implementa control inalámbrico Bluetooth mediante ESP32 o nRF52 para cambiar colores y animaciones desde una aplicación en tu teléfono.",
    "warnings": [
      "Nunca mires directamente los LEDs de alta potencia a corta distancia sin el tubo difusor colocado."
    ],
    "testingChecklist": [
      "La empuñadura cierra con firmeza y los cables internos no quedan pellizcados.",
      "Al pulsar el botón, el código ejecuta la secuencia de ignición progresiva sin parpadeos irregulares.",
      "La batería alimenta de forma estable el circuito sin sobrecalentamiento."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  },
  {
    "id": "p4",
    "num": "04",
    "slug": "p4-sujetalibros-por-optimizacion",
    "title": "Sujetalibros por optimización topológica (Fusion + IA)",
    "summary": "Usa la optimización de forma de Fusion 360 — diseño generativo asistido por IA — para crear sujetalibros abstractos y estructuralmente eficientes, y luego imprímelos.",
    "content": "Usa la optimización de forma de Fusion 360 — diseño generativo asistido por IA — para crear sujetalibros abstractos y estructuralmente eficientes, y luego imprímelos.",
    "description": "Usa la optimización de forma de Fusion 360 — diseño generativo asistido por IA — para crear sujetalibros abstractos y estructuralmente eficientes, y luego imprímelos.",
    "extendedDescription": "Este proyecto de vanguardia lleva a los creadores a la frontera entre la inteligencia artificial, el modelado paramétrico y la bio-mímica. A partir de una forma geométrica básica en L para sostener libros, se aplican simulaciones de elementos finitos en Fusion 360 donde el software calcula dónde actúa la fuerza de los libros y elimina el material redundante, creando estructuras biomórficas ultraligeras y sorprendentemente resistentes con un ahorro de filamento del 45%.",
    "category": {
      "id": "impresion-3d",
      "name": "Impresión 3D",
      "slug": "impresion-3d",
      "color": "#2563EB",
      "icon": "Box"
    },
    "categoryId": "impresion-3d",
    "difficulty": "Avanzado",
    "level": "avanzado",
    "duration": "3–5 h diseño + 4 h impresión c/u",
    "estimatedTime": "3–5 h diseño + 4 h impresión c/u",
    "imageUrl": "images/projects/p4-sujetalibros-por-optimizacion.webp",
    "imageAlt": "Sujetalibros orgánico rojo generado por optimización topológica e impreso en 3D",
    "gallery": [
      "images/projects/p4-sujetalibros-por-optimizacion.webp",
      "https://i.ytimg.com/vi/RHTcJ62hbKE/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Filamento PLA ~100 g",
        "quantity": "1 (el par ≈ 200 g)"
      }
    ],
    "materials": "Filamento PLA ~100 g (1 (el par ≈ 200 g))",
    "tools": "Impresora 3D (Bambu Lab A1); Fusion 360 (gratis para estudiantes); Cura u otro laminador. Ajustes de la fuente: 10% de relleno tri-hexagonal, capa 0.28 mm, paredes 0.8 mm vertical / 1.12 mm horizontal.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Boceta las dimensiones en papel (10–15 min)."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Boceta la forma en L (base de 3 mm)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Añade material de respaldo (loft)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Crea el riel guía."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Crea el cuerpo (loft)."
      },
      {
        "step": 6,
        "title": "Configura la simulación",
        "detail": "Shape Optimization, base fija, cargas de 10 N en la base y 30 N lateral, región preservada en la cara del libro."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Corre la simulación y desliza para quitar el material menos importante."
      },
      {
        "step": 8,
        "title": "Paso 8",
        "detail": "Itera y promueve la malla a diseño."
      },
      {
        "step": 9,
        "title": "Paso 9",
        "detail": "Reduce caras y genera grupos de caras (6)."
      },
      {
        "step": 10,
        "title": "Paso 10",
        "detail": "Suaviza la malla manteniendo planas las caras de libro y estante."
      },
      {
        "step": 11,
        "title": "Paso 11",
        "detail": "Corta la base a nivel con un plano."
      },
      {
        "step": 12,
        "title": "Paso 12",
        "detail": "Exporta el STL y lamina."
      },
      {
        "step": 13,
        "title": "Paso 13",
        "detail": "Imprime."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Boceta las dimensiones en papel (10–15 min).\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Boceta la forma en L (base de 3 mm).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Añade material de respaldo (loft).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Crea el riel guía.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Crea el cuerpo (loft).\"}, {\"step\": 6, \"title\": \"Configura la simulación\", \"detail\": \"Shape Optimization, base fija, cargas de 10 N en la base y 30 N lateral, región preservada en la cara del libro.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Corre la simulación y desliza para quitar el material menos importante.\"}, {\"step\": 8, \"title\": \"Paso 8\", \"detail\": \"Itera y promueve la malla a diseño.\"}, {\"step\": 9, \"title\": \"Paso 9\", \"detail\": \"Reduce caras y genera grupos de caras (6).\"}, {\"step\": 10, \"title\": \"Paso 10\", \"detail\": \"Suaviza la malla manteniendo planas las caras de libro y estante.\"}, {\"step\": 11, \"title\": \"Paso 11\", \"detail\": \"Corta la base a nivel con un plano.\"}, {\"step\": 12, \"title\": \"Paso 12\", \"detail\": \"Exporta el STL y lamina.\"}, {\"step\": 13, \"title\": \"Paso 13\", \"detail\": \"Imprime.\"}]",
    "result": "Un par de sujetalibros orgánicos, ligeros pero resistentes. Aprendes diseño generativo asistido por IA, simulación, restricciones y cargas, y limpieza de mallas: una pieza de portafolio sólida a nivel universitario.",
    "expectedResult": "Un par de sujetalibros orgánicos, ligeros pero resistentes. Aprendes diseño generativo asistido por IA, simulación, restricciones y cargas, y limpieza de mallas: una pieza de portafolio sólida a nivel universitario.",
    "videos": [
      {
        "youtubeId": "RHTcJ62hbKE",
        "title": "Cómo modelar un Tirón en FUSIÓN 360 para Análisis FEM",
        "channelTitle": "masterCAD",
        "url": "https://www.youtube.com/watch?v=RHTcJ62hbKE",
        "thumbnailUrl": "https://i.ytimg.com/vi/RHTcJ62hbKE/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 13 pasos con fotos, 2024): instructables.com/Topology-Optimization-for-Bookends-3D-Printing-Pro\n          Archivos del modelo: makerworld.com/en/models/230597",
      "url": "https://www.instructables.com/Topology-Optimization-for-Bookends-3D-Printing-Pro/"
    },
    "tags": [
      "Impresión 3D",
      "Fusion 360",
      "PLA",
      "Cura"
    ],
    "whatWillLearn": [
      "Conceptos de optimización topológica y diseño generativo asistido por algoritmos de elementos finitos (FEA/FEM).",
      "Reducción de masa y maximización de rigidez estructural distribuyendo material únicamente a lo largo de las líneas de esfuerzo.",
      "Simulación estructural estática en Autodesk Fusion 360 definiendo cargas mecánicas y restricciones fijas.",
      "Preparación de geometrías orgánicas reticuladas para impresión 3D FDM: generación de soportes de árbol y control de voladizos."
    ],
    "realWorldApplication": "Ingeniería aeroespacial (componentes de fuselaje de aviones y satélites), chasis de superdeportivos, implantes óseos en medicina y diseño de mobiliario estructural de alta eficiencia.",
    "beginnerTips": "Al definir la simulación en Fusion 360, asegúrate de mantener 'zonas preservadas' de al menos 3 mm en la base plana y la cara vertical que toca los libros para que conserve estabilidad.",
    "variantsAndCustomization": "Experimenta cambiando el material objetivo en la simulación (ABS, Titanio, Fibra de carbono) para observar cómo el algoritmo altera la densidad de las ramas.",
    "advancedChallenges": "Imprime el modelo en resina de alta definición (SLA) o realiza un ensayo de carga destructiva comparando el sujetalibros topológico contra uno macizo convencional registrando la relación resistencia/peso.",
    "warnings": [
      "Las mallas optimizadas pueden contener miles de caras; usa la herramienta de remallado cuádruple antes de exportar el archivo STL para evitar tiempos excesivos de laminación."
    ],
    "testingChecklist": [
      "La base descansa completamente plana sobre el escritorio sin balancearse.",
      "Soporta una fila de al menos 5 libros pesados sin deflexión visible ni grietas en las ramas delgadas.",
      "El acabado superficial está libre de restos de soportes en las celosías internas."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p5",
    "num": "05",
    "slug": "p5-brazo-protesico-unlimbited-e-",
    "title": "Brazo protésico Unlimbited (e-NABLE)",
    "summary": "Brazo protésico de código abierto impreso en 3D, con agarre que se activa al tirar y se bloquea con velcro: suficientemente fuerte para andar en bici y tan fino que sostiene un lápiz. Proyecto insignia de impacto social.",
    "content": "Brazo protésico de código abierto impreso en 3D, con agarre que se activa al tirar y se bloquea con velcro: suficientemente fuerte para andar en bici y tan fino que sostiene un lápiz. Proyecto insignia de impacto social.",
    "description": "Brazo protésico de código abierto impreso en 3D, con agarre que se activa al tirar y se bloquea con velcro: suficientemente fuerte para andar en bici y tan fino que sostiene un lápiz. Proyecto insignia de impacto social.",
    "extendedDescription": "El brazo protésico Unlimbited es uno de los dispositivos asistivos de mayor impacto en la comunidad Maker global. Desarrollado por el consorcio de voluntarios e-NABLE, permite construir una prótesis de antebrazo y mano para niños y adultos con agenesia o amputación. El movimiento de flexión del codo hala cordones tensores que cierran los cinco dedos de forma coordinada, permitiendo sujetar vasos, pelotas o herramientas.",
    "category": {
      "id": "impresion-3d",
      "name": "Impresión 3D",
      "slug": "impresion-3d",
      "color": "#2563EB",
      "icon": "Box"
    },
    "categoryId": "impresion-3d",
    "difficulty": "Avanzado",
    "level": "avanzado",
    "duration": "10–20 h impresión + 3–5 h armado",
    "estimatedTime": "10–20 h impresión + 3–5 h armado",
    "imageUrl": "images/projects/p5-brazo-protesico-unlimbited-e-.jpg",
    "imageAlt": "Brazo protésico gris impreso en 3D con dedos articulados por cordones",
    "gallery": [
      "images/projects/p5-brazo-protesico-unlimbited-e-.jpg",
      "https://i.ytimg.com/vi/XQ8tPOqN7WE/hqdefault.jpg",
      "https://i.ytimg.com/vi/WprznzBGZwU/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Piezas impresas en 3D (archivos de Thingiverse enlazados en la fuente)",
        "quantity": "1 set"
      },
      {
        "name": "Hilo de pescar trenzado de 100 lb o cordón fuerte",
        "quantity": "5 tramos (~3× el largo de la mano c/u)"
      },
      {
        "name": "Ligas ortodónticas de 3/16″",
        "quantity": "varias"
      },
      {
        "name": "Correas de velcro de 2″",
        "quantity": "1 o más"
      },
      {
        "name": "Tornillos Chicago",
        "quantity": "varios"
      },
      {
        "name": "Opcional: correas de velcro de 1″",
        "quantity": "12″, agarraderas para dedos / Plasti Dip, pegamento instantáneo, epoxi, acolchado (moleskin o espuma médica)"
      }
    ],
    "materials": "Piezas impresas en 3D (archivos de Thingiverse enlazados en la fuente) (1 set), Hilo de pescar trenzado de 100 lb o cordón fuerte (5 tramos (~3× el largo de la mano c/u)), Ligas ortodónticas de 3/16″ (varias), Correas de velcro de 2″ (1 o más), Tornillos Chicago (varios), Opcional: correas de velcro de 1″ (12″, agarraderas para dedos / Plasti Dip, pegamento instantáneo, epoxi, acolchado (moleskin o espuma médica))",
    "tools": "Impresora 3D (Bambu Lab A1, PLA); pinzas de precisión o herramienta dental, cúter X-Acto, tijeras, limas, pinzas de punta.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Imprime las piezas y reúne la tornillería."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Ensarta los dedos (5 cordones, nudo clinch mejorado + pegamento)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Ensarta la palma."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Coloca los dedos con 4 pasadores (índice-medio, anular, meñique, pulgar)."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Añade las ligas a los nudillos y el apoyo para lápiz."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Arma el tensor (velcro de 8″ + epoxi; deja secar varias horas)."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Añade el soporte de brazo/antebrazo (tornillos Chicago)."
      },
      {
        "step": 8,
        "title": "Paso 8",
        "detail": "Ensarta el tensor (5 nudos nivelados + nudo de seguridad)."
      },
      {
        "step": 9,
        "title": "Paso 9",
        "detail": "Soporte con correa de velcro y acolchado."
      },
      {
        "step": 10,
        "title": "Trabajo en equipo",
        "detail": "ajuste y prueba."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Imprime las piezas y reúne la tornillería.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Ensarta los dedos (5 cordones, nudo clinch mejorado + pegamento).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Ensarta la palma.\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Coloca los dedos con 4 pasadores (índice-medio, anular, meñique, pulgar).\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Añade las ligas a los nudillos y el apoyo para lápiz.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Arma el tensor (velcro de 8″ + epoxi; deja secar varias horas).\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Añade el soporte de brazo/antebrazo (tornillos Chicago).\"}, {\"step\": 8, \"title\": \"Paso 8\", \"detail\": \"Ensarta el tensor (5 nudos nivelados + nudo de seguridad).\"}, {\"step\": 9, \"title\": \"Paso 9\", \"detail\": \"Soporte con correa de velcro y acolchado.\"}, {\"step\": 10, \"title\": \"Trabajo en equipo\", \"detail\": \"ajuste y prueba.\"}]",
    "result": "Una mano protésica funcional de tirar y bloquear. Aprendes diseño centrado en la persona, mecanismos y tensado, trabajo en equipo, ética y seguridad.",
    "expectedResult": "Una mano protésica funcional de tirar y bloquear. Aprendes diseño centrado en la persona, mecanismos y tensado, trabajo en equipo, ética y seguridad.",
    "videos": [
      {
        "youtubeId": "XQ8tPOqN7WE",
        "title": "How 3-D printed arms are changing kids' lives",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=XQ8tPOqN7WE",
        "thumbnailUrl": "https://i.ytimg.com/vi/XQ8tPOqN7WE/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "WprznzBGZwU",
        "title": "3D printed 6 DOF robot hand",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=WprznzBGZwU",
        "thumbnailUrl": "https://i.ytimg.com/vi/WprznzBGZwU/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 10 pasos con fotos, basado en UnLimbited Arm v2.1 / Team Unlimbited / e-NABLE): instructables.com/Unlimbited-Arm-Remix-Edmund-Edition\n          Guía compañera estable (Raptor Hand, e-NABLE): enablingthefuture.org — The Raptor Hand",
      "url": "https://www.instructables.com/Unlimbited-Arm-Remix-Edmund-Edition/"
    },
    "tags": [
      "Impresión 3D",
      "PLA"
    ],
    "whatWillLearn": [
      "Fabricación digital con impacto humanitario y diseño de tecnología asistiva de código abierto (e-NABLE).",
      "Mecánica de cables, poleas y tensores elásticos para transmisión de movimiento sin motores ni baterías (energía cinemática corporal).",
      "Termoformado de piezas de PLA en baño maría caliente (65 °C) para moldear brazaletes a la anatomía exacta del usuario.",
      "Selección de materiales seguros para contacto dérmico prolongado y ergonomía médica."
    ],
    "realWorldApplication": "Rehabilitación médica accesible, ortesis y prótesis personalizadas, diseño biomecánico y exoesqueletos de asistencia motriz.",
    "beginnerTips": "Para termoformar el brazalete al brazo del usuario, sumerge la pieza de PLA en agua a 65–70 °C durante 30 segundos hasta que esté maleable como plastilina, adáptala suavemente y enfríala con una toalla húmeda.",
    "variantsAndCustomization": "Adapta colores en dos tonos para que los niños se sientan como superhéroes (colores temáticos Iron Man, Spider-Man), o añade puntas de silicón antideslizante en las yemas de los dedos.",
    "advancedChallenges": "Modela adaptadores especializados intercambiables para sostener cubiertos, baquetas de batería o pinceles artísticos.",
    "warnings": [
      "Nunca adaptes el plástico caliente directamente sobre la piel desnuda sin colocar previamente una manga de tela protectora."
    ],
    "testingChecklist": [
      "Todos los dedos se flexionan al doblar la muñeca/codo y regresan a su posición abierta mediante los elásticos tensores.",
      "La tensión de los 5 cordones está equilibrada para un agarre simétrico.",
      "Los pasadores y tornillos de unión no raspan ni presionan puntos óseos."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p6",
    "num": "06",
    "slug": "p6-llavero-colgante-cortado-a-las",
    "title": "Llavero colgante cortado a láser",
    "summary": "Diseña un dije en Illustrator, córtalo a láser en acrílico (Perspex) y añádele la argolla: el primer proyecto de láser, terminado en una sola sesión.",
    "content": "Diseña un dije en Illustrator, córtalo a láser en acrílico (Perspex) y añádele la argolla: el primer proyecto de láser, terminado en una sola sesión.",
    "description": "Diseña un dije en Illustrator, córtalo a láser en acrílico (Perspex) y añádele la argolla: el primer proyecto de láser, terminado en una sola sesión.",
    "extendedDescription": "El llavero colgante de doble técnica (corte perimetral + grabado de detalle) es la práctica fundamental para dominar una cortadora láser. Permite comprender la diferencia crítica entre grabado raster (movimiento de barrido bidireccional que quema la superficie) y corte vectorial (trayectoria continua que atraviesa el material). Aprenderás a calibrar la distancia focal con galga milimétrica y a evitar marcas de quemadura indeseadas.",
    "category": {
      "id": "corte-laser",
      "name": "Corte Láser",
      "slug": "corte-laser",
      "color": "#DC2626",
      "icon": "Flame"
    },
    "categoryId": "corte-laser",
    "difficulty": "Inicial",
    "level": "inicial",
    "duration": "1–2 h est.",
    "estimatedTime": "1–2 h est.",
    "imageUrl": "images/projects/p6-llavero-colgante-cortado-a-las.webp",
    "imageAlt": "Llavero de acrílico cortado a láser colgando de una argolla metálica",
    "gallery": [
      "images/projects/p6-llavero-colgante-cortado-a-las.webp",
      "https://i.ytimg.com/vi/kYEqZ4SLwh4/hqdefault.jpg",
      "https://i.ytimg.com/vi/FENcnIT9yxk/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Lámina de Perspex/acrílico (o triplay), pieza pequeña",
        "quantity": "1"
      },
      {
        "name": "Argolla de llavero",
        "quantity": "1"
      },
      {
        "name": "Laptop con Adobe Illustrator",
        "quantity": "1 (Inkscape es la alternativa gratuita)"
      }
    ],
    "materials": "Lámina de Perspex/acrílico (o triplay), pieza pequeña (1), Argolla de llavero (1), Laptop con Adobe Illustrator (1 (Inkscape es la alternativa gratuita))",
    "tools": "Cortadora láser; computadora + software vectorial (Illustrator / Inkscape / LightBurn).",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Investiga y boceta el diseño (la autora eligió un búho)."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Ajusta el diseño en Illustrator."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Déjalo listo para láser (Image Trace → Make → Expand → Rasterize; duplica)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Traza la forma exterior del llavero."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Vacía el diseño interior."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Haz los ajustes finales."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Corta en el láser (define corte/grabado por color RGB y manda a imprimir al láser)."
      },
      {
        "step": 8,
        "title": "Coloca la argolla",
        "detail": "producto terminado."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Investiga y boceta el diseño (la autora eligió un búho).\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Ajusta el diseño en Illustrator.\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Déjalo listo para láser (Image Trace → Make → Expand → Rasterize; duplica).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Traza la forma exterior del llavero.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Vacía el diseño interior.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Haz los ajustes finales.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Corta en el láser (define corte/grabado por color RGB y manda a imprimir al láser).\"}, {\"step\": 8, \"title\": \"Coloca la argolla\", \"detail\": \"producto terminado.\"}]",
    "result": "Un llavero personalizado cortado a láser. Aprendes trazado vectorial, la diferencia entre corte y grabado, ajustes y seguridad del láser: el proyecto de inducción ideal.",
    "expectedResult": "Un llavero personalizado cortado a láser. Aprendes trazado vectorial, la diferencia entre corte y grabado, ajustes y seguridad del láser: el proyecto de inducción ideal.",
    "videos": [
      {
        "youtubeId": "kYEqZ4SLwh4",
        "title": "Este Llavero Hace Magia",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=kYEqZ4SLwh4",
        "thumbnailUrl": "https://i.ytimg.com/vi/kYEqZ4SLwh4/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "FENcnIT9yxk",
        "title": "Making a Custom Wooden Emoji Keychain",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=FENcnIT9yxk",
        "thumbnailUrl": "https://i.ytimg.com/vi/FENcnIT9yxk/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 8 pasos con fotos, 2017): instructables.com/id/How-to-Make-a-Laser-Cut-Keychain-Pendant-by-Abigai",
      "url": "http://www.instructables.com/id/How-to-Make-a-Laser-Cut-Keychain-Pendant-by-Abigai/"
    },
    "tags": [
      "Corte Láser",
      "PLA",
      "Inkscape"
    ],
    "whatWillLearn": [
      "Fundamentos de corte y grabado por rayo láser CO2 / diodo: velocidad, potencia, frecuencia y compensación del rayo (kerf).",
      "Preparación de archivos vectoriales (SVG/DXF) con capas separadas para corte (líneas rojas hairlines) y grabado raster (rellenos negros).",
      "Propiedades de corte en triplay de abedul/caobilla y acrílico: dirección de veta, desgasificación y extracción de humo.",
      "Acabado superficial: lijado fino, sellado con aceite de linaza o cera de abeja y ensamble de argollas de llavero."
    ],
    "realWorldApplication": "Merchandising promocional, señalética arquitectónica, joyería contemporánea en madera y acrílico, y rotulación comercial de alta precisión.",
    "beginnerTips": "Aplica cinta de enmascarar (masking tape) de pintor sobre ambas caras de la madera antes de cortar; esto evita por completo el halo de humo amarillo o manchas de hollín.",
    "variantsAndCustomization": "Combina dos capas: una base de madera oscura y una sobrecapa de acrílico transparente grabado invertido para crear efecto de profundidad 3D.",
    "advancedChallenges": "Diseña un mecanismo de eslabones de madera flexibles cortados mediante patrones de corte entramado (*living hinges*).",
    "warnings": [
      "Nunca uses materiales prohibidos como PVC, vinil o policarbonato en la cortadora láser: emiten gas cloro corrosivo y altamente tóxico."
    ],
    "testingChecklist": [
      "El corte se desprendió limpiamente de la plancha de madera sin necesidad de forzarlo.",
      "El grabado tiene buen contraste y nitidez en textos y líneas finas.",
      "El orificio para la argolla soporta tracción sin fisurarse."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p7",
    "num": "07",
    "slug": "p7-caja-con-uniones-de-dedos-120",
    "title": "Caja con uniones de dedos (120 × 80 × 60 mm)",
    "summary": "Diseña una caja abierta de 120 × 80 × 60 mm en triplay de 3 mm con uniones tipo caja/dedos que se entrelazan, compensando el kerf (el ancho del corte).",
    "content": "Diseña una caja abierta de 120 × 80 × 60 mm en triplay de 3 mm con uniones tipo caja/dedos que se entrelazan, compensando el kerf (el ancho del corte).",
    "description": "Diseña una caja abierta de 120 × 80 × 60 mm en triplay de 3 mm con uniones tipo caja/dedos que se entrelazan, compensando el kerf (el ancho del corte).",
    "extendedDescription": "La caja con uniones de dedos es el proyecto estructural más relevante de la fabricación por corte láser. Te enseña a convertir láminas bidimensionales en un contenedor tridimensional rígido y duradero. Al ajustar la holgura con precisión de décimas de milímetro, las caras encajan con un clic firme que no requiere pegamento ni clavos, sirviendo como base para gabinetes de proyectos electrónicos, joyeros o estuches de herramientas.",
    "category": {
      "id": "corte-laser",
      "name": "Corte Láser",
      "slug": "corte-laser",
      "color": "#DC2626",
      "icon": "Flame"
    },
    "categoryId": "corte-laser",
    "difficulty": "Principiante–Intermedio",
    "level": "intermedio",
    "duration": "2–3 h est.",
    "estimatedTime": "2–3 h est.",
    "imageUrl": "images/projects/p7-caja-con-uniones-de-dedos-120.jpg",
    "imageAlt": "Caja de triplay cortada a láser con uniones de dedos y tapa corrediza",
    "gallery": [
      "images/projects/p7-caja-con-uniones-de-dedos-120.jpg",
      "https://i.ytimg.com/vi/rmFGChEddak/hqdefault.jpg",
      "https://i.ytimg.com/vi/9tubMXO9Yo0/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Triplay de 3 mm o MDF apto para láser, porción de 1 lámina (5 paneles: frente, fondo, izquierda, derecha y base; + tapa = 6º panel si es cerrada)",
        "quantity": "1 unidad"
      },
      {
        "name": "Pegamento para madera (opcional)",
        "quantity": "1"
      },
      {
        "name": "Lija",
        "quantity": "1 hoja"
      },
      {
        "name": "Material de desecho para la unión de prueba",
        "quantity": "1"
      }
    ],
    "materials": "Triplay de 3 mm o MDF apto para láser, porción de 1 lámina (5 paneles: frente, fondo, izquierda, derecha y base; + tapa = 6º panel si es cerrada) (1 unidad), Pegamento para madera (opcional) (1), Lija (1 hoja), Material de desecho para la unión de prueba (1)",
    "tools": "Cortadora láser; calibrador digital (vernier); software vectorial (Inkscape gratis / Illustrator / LightBurn); computadora.",
    "steps": [
      {
        "step": 1,
        "title": "Define el tamaño final (ejemplo",
        "detail": "120 × 80 × 60 mm, material de 3 mm)."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Crea los 5 paneles (base interior de 114 × 74 mm si va embutida: 120 − 2×3, 80 − 2×3)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Dibuja el patrón de dedos (ancho de dedo = 2–4× el grosor; p. ej. borde de 120 mm ÷ 15 = secciones de 8 mm; profundidad del dedo = grosor)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Añade la compensación de kerf (ejemplo de la fuente: kerf 0.16 mm, desplazamiento 0.08 mm; mídelo en tu máquina y material)."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Exporta en SVG/DXF/PDF y revisa duplicados y escala."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Corta primero una unión de prueba pequeña; verifica ajuste, escuadra y que quede al ras."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Corta la caja completa, arma en seco, pega si será permanente y verifica la escuadra."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Define el tamaño final (ejemplo\", \"detail\": \"120 × 80 × 60 mm, material de 3 mm).\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Crea los 5 paneles (base interior de 114 × 74 mm si va embutida: 120 − 2×3, 80 − 2×3).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Dibuja el patrón de dedos (ancho de dedo = 2–4× el grosor; p. ej. borde de 120 mm ÷ 15 = secciones de 8 mm; profundidad del dedo = grosor).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Añade la compensación de kerf (ejemplo de la fuente: kerf 0.16 mm, desplazamiento 0.08 mm; mídelo en tu máquina y material).\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Exporta en SVG/DXF/PDF y revisa duplicados y escala.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Corta primero una unión de prueba pequeña; verifica ajuste, escuadra y que quede al ras.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Corta la caja completa, arma en seco, pega si será permanente y verifica la escuadra.\"}]",
    "result": "Una caja de almacenamiento resistente, a escuadra, a presión o pegada. Aprendes diseño paramétrico/vectorial, kerf, tolerancias y el flujo «primero la prueba»: la habilidad central del corte láser, reutilizable en gabinetes y organizadores.",
    "expectedResult": "Una caja de almacenamiento resistente, a escuadra, a presión o pegada. Aprendes diseño paramétrico/vectorial, kerf, tolerancias y el flujo «primero la prueba»: la habilidad central del corte láser, reutilizable en gabinetes y organizadores.",
    "videos": [
      {
        "youtubeId": "rmFGChEddak",
        "title": "Ultimate Guide to Laser Cut Boxes",
        "channelTitle": "Cuttle",
        "url": "https://www.youtube.com/watch?v=rmFGChEddak",
        "thumbnailUrl": "https://i.ytimg.com/vi/rmFGChEddak/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "9tubMXO9Yo0",
        "title": "CAJA PARA CORTE LASER",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=9tubMXO9Yo0",
        "thumbnailUrl": "https://i.ytimg.com/vi/9tubMXO9Yo0/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(LaserCutProjects, paso a paso con fotos): lasercutprojects.com/how-to-design-finger-joints-for-laser-cut-box\n          Generador gratuito de cajas citado en la fuente: laserburnai.com/tools/box-generator",
      "url": "https://lasercutprojects.com/how-to-design-finger-joints-for-laser-cut-box/"
    },
    "tags": [
      "Corte Láser",
      "MDF",
      "PLA",
      "Inkscape"
    ],
    "whatWillLearn": [
      "Cálculo matemático de la sangría (*kerf*) del láser para lograr uniones dentadas tipo 'finger joint' con ajuste a presión sin pegamento.",
      "Uso de generadores paramétricos de cajas vectoriales (como Boxes.py y extensiones de Inkscape).",
      "Compensación dimensional del espesor real del material medido con vernier/calibrador digital (el MDF de '3 mm' suele medir entre 2.8 y 3.2 mm).",
      "Estrategias de anidado (*nesting*) para optimizar el área de corte y reducir desperdicio de placa."
    ],
    "realWorldApplication": "Cajas de empaque premium, gabinetes para fuentes de poder o consolas de videojuegos retro, organizadores modulares y prototipos de empaque industrial.",
    "beginnerTips": "Mide siempre el espesor de la placa con el calibrador digital en tres puntos distintos antes de generar el archivo vectorial; 0.1 mm de error define si la caja queda floja o no entra.",
    "variantsAndCustomization": "Añade una tapa corrediza superior, divisiones internas modulares extraíbles o bisagras vivas cortadas en la misma pieza de MDF.",
    "advancedChallenges": "Modela el gabinete en Fusion 360 de forma totalmente paramétrica vinculando parámetros de espesor, largo, ancho y alto.",
    "warnings": [
      "Verifica que el extractor de humos y la asistencia de aire estén activos al 100% durante el corte de MDF para evitar pequeñas llamaradas por adhesivos resinosos."
    ],
    "testingChecklist": [
      "Las seis caras de la caja ensamblan a 90 grados exactos.",
      "Las uniones dentadas quedan al ras sin sobresalir ni holgura.",
      "La caja mantiene su rigidez al tomarla con la mano."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  },
  {
    "id": "p8",
    "num": "08",
    "slug": "p8-modelos-moleculares-mdf-corta",
    "title": "Modelos moleculares (MDF cortado a láser)",
    "summary": "Corta cientos de conectores de átomos de una sola tabla de MDF pintada y únelos con popotes como enlaces para construir moléculas: etanol, aspirina, cafeína, fulereno y nanotubos.",
    "content": "Corta cientos de conectores de átomos de una sola tabla de MDF pintada y únelos con popotes como enlaces para construir moléculas: etanol, aspirina, cafeína, fulereno y nanotubos.",
    "description": "Corta cientos de conectores de átomos de una sola tabla de MDF pintada y únelos con popotes como enlaces para construir moléculas: etanol, aspirina, cafeína, fulereno y nanotubos.",
    "extendedDescription": "Este proyecto de Ciencia Maker une la educación STEAM con el diseño vectorial. Permite a escuelas y laboratorios fabricar sus propios sets de modelado molecular tridimensional a una fracción del costo comercial. Mediante discos de MDF grabados con el símbolo del elemento y ranuras calibradas para enlaces simples, dobles y triples, los estudiantes pueden armar desde moléculas de agua (H2O) y metano (CH4) hasta cadenas de ADN y polímeros complejos.",
    "category": {
      "id": "corte-laser",
      "name": "Corte Láser",
      "slug": "corte-laser",
      "color": "#DC2626",
      "icon": "Flame"
    },
    "categoryId": "corte-laser",
    "difficulty": "Intermedio",
    "level": "intermedio",
    "duration": "2–4 h + secado de pintura",
    "estimatedTime": "2–4 h + secado de pintura",
    "imageUrl": "images/projects/p8-modelos-moleculares-mdf-corta.jpg",
    "imageAlt": "Modelo molecular armado con conectores cortados a láser y enlaces transparentes",
    "gallery": [
      "images/projects/p8-modelos-moleculares-mdf-corta.jpg",
      "https://i.ytimg.com/vi/A2MPWESG67A/hqdefault.jpg",
      "https://i.ytimg.com/vi/E8loJsDhxz0/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Tabla de MDF de 3 mm, 60 × 90 cm",
        "quantity": "1"
      },
      {
        "name": "Pintura en aerosol negra, blanca, roja y azul",
        "quantity": "1 lata c/u (C negro, H blanco, O rojo, N azul)"
      },
      {
        "name": "Popotes de plástico de 5 mm con codo",
        "quantity": "1 paquete"
      },
      {
        "name": "Pegamento (una gota pequeña por átomo)",
        "quantity": "1"
      },
      {
        "name": "Cartón no corrugado de 1 mm",
        "quantity": "1 lámina (para el fulereno, plegable)"
      }
    ],
    "materials": "Tabla de MDF de 3 mm, 60 × 90 cm (1), Pintura en aerosol negra, blanca, roja y azul (1 lata c/u (C negro, H blanco, O rojo, N azul)), Popotes de plástico de 5 mm con codo (1 paquete), Pegamento (una gota pequeña por átomo) (1), Cartón no corrugado de 1 mm (1 lámina (para el fulereno, plegable))",
    "tools": "Cortadora láser (cama de 60 × 90 cm en la fuente); Inkscape (gratis) / Illustrator / CorelDRAW; computadora.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Crea los vectores 2D en Inkscape (conector de 120°: rectángulo + círculo, rotar 120°/240°; conector tetraédrico: rotar 109°, ranura = grosor de la tabla, 3 mm) o descarga los archivos de Thingiverse."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Pinta la tabla antes de cortar (divídela en 4, un color a la vez, y deja secar)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Corta los átomos, pega las piezas tetraédricas y corta los popotes (cortos para C–H, largos para C–C/C–O/C–N); usa el codo del popote para enlaces dobles/triples; arma etanol, aspirina, etc."
      },
      {
        "step": 4,
        "title": "Modelos grandes",
        "detail": "fulereno (pentágono + hexágonos, en cartón) y nanotubos de carbono (≥ 10 hexágonos lado a lado)."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Construye a partir de fichas laminadas de fórmulas (moléculas famosas)."
      },
      {
        "step": 6,
        "title": "Extensiones",
        "detail": "modelo de puentes de hidrógeno / hielo, red octaédrica de NaCl, grafito."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Crea los vectores 2D en Inkscape (conector de 120°: rectángulo + círculo, rotar 120°/240°; conector tetraédrico: rotar 109°, ranura = grosor de la tabla, 3 mm) o descarga los archivos de Thingiverse.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Pinta la tabla antes de cortar (divídela en 4, un color a la vez, y deja secar).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Corta los átomos, pega las piezas tetraédricas y corta los popotes (cortos para C–H, largos para C–C/C–O/C–N); usa el codo del popote para enlaces dobles/triples; arma etanol, aspirina, etc.\"}, {\"step\": 4, \"title\": \"Modelos grandes\", \"detail\": \"fulereno (pentágono + hexágonos, en cartón) y nanotubos de carbono (≥ 10 hexágonos lado a lado).\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Construye a partir de fichas laminadas de fórmulas (moléculas famosas).\"}, {\"step\": 6, \"title\": \"Extensiones\", \"detail\": \"modelo de puentes de hidrógeno / hielo, red octaédrica de NaCl, grafito.\"}]",
    "result": "Un set de modelos moleculares para todo el salón: como una tabla produce cientos de átomos, un solo set alcanza para todo el grupo. Aprendes diseño vectorial, producción por lotes en láser y química — geometría, enlaces y la convención de colores — además de divulgación y enseñanza.",
    "expectedResult": "Un set de modelos moleculares para todo el salón: como una tabla produce cientos de átomos, un solo set alcanza para todo el grupo. Aprendes diseño vectorial, producción por lotes en láser y química — geometría, enlaces y la convención de colores — además de divulgación y enseñanza.",
    "videos": [
      {
        "youtubeId": "A2MPWESG67A",
        "title": "Cómo Hacer Un Gato de MDF Con Vinil",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=A2MPWESG67A",
        "thumbnailUrl": "https://i.ytimg.com/vi/A2MPWESG67A/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "E8loJsDhxz0",
        "title": "Las 5 mejores páginas GRATIS para corte láser",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=E8loJsDhxz0",
        "thumbnailUrl": "https://i.ytimg.com/vi/E8loJsDhxz0/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 6 pasos con fotos, 2020): instructables.com/Low-Cost-Molecular-Models-With-Laser-Cutting\n          Archivos: thingiverse.com/thing:4045445",
      "url": "https://www.instructables.com/Low-Cost-Molecular-Models-With-Laser-Cutting/"
    },
    "tags": [
      "Corte Láser",
      "MDF",
      "Inkscape"
    ],
    "whatWillLearn": [
      "Traducción visual de conceptos científicos abstractos (química orgánica e inorgánica) a modelos didácticos manipulables.",
      "Diseño de ensambles macho-hembra con ranuras ortogonales a 90 y 109.5 grados (geometría molecular tetraédrica).",
      "Manejo de códigos de color estándar CPK (Carbono negro, Hidrógeno blanco, Oxígeno rojo, Nitrógeno azul) mediante tintas y selladores.",
      "Producción en serie rápida optimizando trayectorias de corte en la cortadora láser."
    ],
    "realWorldApplication": "Material didáctico para laboratorios de química de bachillerato y licenciatura, museos interactivos de ciencia y visualización espacial de compuestos farmacéuticos.",
    "beginnerTips": "Corta primero una pequeña pieza de prueba tipo 'peineta' con ranuras de 2.9 mm, 3.0 mm, 3.1 mm y 3.2 mm para encontrar el ajuste perfecto con el MDF antes de cortar el lote entero.",
    "variantsAndCustomization": "Pinta los átomos con aerosol de colores antes de cortar la madera, protegiendo con masking tape para que el láser revele las letras grabadas en madera natural.",
    "advancedChallenges": "Modela enlaces magnéticos incrustando pequeños imanes de neodimio de 5×2 mm en las puntas de los enlaces.",
    "warnings": [
      "Retira las piezas pequeñas de la rejilla de corte con pinzas una vez finalizado el trabajo para evitar que caigan en la bandeja de residuos."
    ],
    "testingChecklist": [
      "Las moléculas se ensamblan y desarman sin romper las patillas de unión.",
      "Los ángulos espaciales representan fielmente las geometrías moleculares reales.",
      "Las etiquetas químicas son legibles."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p9",
    "num": "09",
    "slug": "p9-maquina-caminante-cortada-a-la",
    "title": "Máquina caminante cortada a láser (Tinkercad)",
    "summary": "Diseña un robot caminante en Tinkercad, exporta el SVG, córtalo a láser en madera y ármalo con un motor de caja de engranes: el láser es más rápido que imprimir 16 robots para un grupo.",
    "content": "Diseña un robot caminante en Tinkercad, exporta el SVG, córtalo a láser en madera y ármalo con un motor de caja de engranes: el láser es más rápido que imprimir 16 robots para un grupo.",
    "description": "Diseña un robot caminante en Tinkercad, exporta el SVG, córtalo a láser en madera y ármalo con un motor de caja de engranes: el láser es más rápido que imprimir 16 robots para un grupo.",
    "extendedDescription": "La máquina caminante inspirada en los mecanismos de Theo Jansen (Strandbeest) y Klann es una joya de la mecatrónica abierta. A partir de láminas de MDF cortadas a láser y un pequeño motor reductor de corriente directa, se arma un robot cuadrúpedo o hexápodo que convierte el movimiento rotatorio continuo en una marcha fluida y elegante. Es un proyecto de equipo excepcional para aprender tolerancias mecánicas y dinámica de máquinas.",
    "category": {
      "id": "corte-laser",
      "name": "Corte Láser",
      "slug": "corte-laser",
      "color": "#DC2626",
      "icon": "Flame"
    },
    "categoryId": "corte-laser",
    "difficulty": "Intermedio",
    "level": "intermedio",
    "duration": "4–6 h est. (clase de 2 días)",
    "estimatedTime": "4–6 h est. (clase de 2 días)",
    "imageUrl": "images/projects/p9-maquina-caminante-cortada-a-la.png",
    "imageAlt": "Robot caminante de madera cortada a láser con motor y palancas laterales",
    "gallery": [
      "images/projects/p9-maquina-caminante-cortada-a-la.png",
      "https://i.ytimg.com/vi/WvsurojmOSs/hqdefault.jpg",
      "https://i.ytimg.com/vi/wQxEXXAhFk8/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Tabletas de madera 120 × 120 × 3.15 mm",
        "quantity": "5"
      },
      {
        "name": "Motor con caja de engranes / motor amarillo",
        "quantity": "1"
      },
      {
        "name": "Portapilas AA (2 × AA) × 1 y pilas AA",
        "quantity": "2"
      },
      {
        "name": "Pegamento PVA para madera",
        "quantity": "1"
      },
      {
        "name": "Rondanas metálicas",
        "quantity": "2"
      },
      {
        "name": "Liga de hule",
        "quantity": "1"
      },
      {
        "name": "Clips sujetapapeles pequeños",
        "quantity": "4"
      },
      {
        "name": "Opcional: cúter, lima, lija, marcadores, pegamento instantáneo",
        "quantity": "1 unidad"
      }
    ],
    "materials": "Tabletas de madera 120 × 120 × 3.15 mm (5), Motor con caja de engranes / motor amarillo (1), Portapilas AA (2 × AA) × 1 y pilas AA (2), Pegamento PVA para madera (1), Rondanas metálicas (2), Liga de hule (1), Clips sujetapapeles pequeños (4), Opcional: cúter, lima, lija, marcadores, pegamento instantáneo (1 unidad)",
    "tools": "Cortadora láser (Snapmaker 1600 mW en la fuente; sirve cualquier láser del espacio); laptop + Wi-Fi; gafas de seguridad para láser × 1 por persona; calibrador vernier, regla; Tinkercad, Snapmaker Luban, Inkscape.",
    "steps": [
      {
        "step": 1,
        "title": "Antes de la clase",
        "detail": "instala el software, calibra el láser, haz una muestra y mide el grosor de la madera con el calibrador (3.15 mm define todas las ranuras)."
      },
      {
        "step": 2,
        "title": "En Tinkercad (pasos 2–8)",
        "detail": "panel lateral + caja de engranes, portapilas, paneles frontal/trasero/inferior y rondanas — las ranuras = grosor del material."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Exporta el cuerpo como SVG (paso 9)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Diseña ruedas, seguros, eje, patas delanteras/traseras y la varilla de transmisión (pasos 10–14)."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Prepara el SVG en Inkscape para el software del láser (paso 15)."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Corta a láser con las gafas puestas y retira las piezas (pasos 16–19)."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Arma el cuerpo, inserta la caja de engranes, ejes y patas, conecta pilas y motor, y prueba que camine (pasos 20–27)."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Antes de la clase\", \"detail\": \"instala el software, calibra el láser, haz una muestra y mide el grosor de la madera con el calibrador (3.15 mm define todas las ranuras).\"}, {\"step\": 2, \"title\": \"En Tinkercad (pasos 2–8)\", \"detail\": \"panel lateral + caja de engranes, portapilas, paneles frontal/trasero/inferior y rondanas — las ranuras = grosor del material.\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Exporta el cuerpo como SVG (paso 9).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Diseña ruedas, seguros, eje, patas delanteras/traseras y la varilla de transmisión (pasos 10–14).\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Prepara el SVG en Inkscape para el software del láser (paso 15).\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Corta a láser con las gafas puestas y retira las piezas (pasos 16–19).\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Arma el cuerpo, inserta la caja de engranes, ejes y patas, conecta pilas y motor, y prueba que camine (pasos 20–27).\"}]",
    "result": "Un robot de madera que camina. Aprendes el flujo CAD → CAM, el balance láser vs. impresión 3D, mecanismos, medición y tolerancias, y robótica: excelente proyecto de equipo para todo un grupo.",
    "expectedResult": "Un robot de madera que camina. Aprendes el flujo CAD → CAM, el balance láser vs. impresión 3D, mecanismos, medición y tolerancias, y robótica: excelente proyecto de equipo para todo un grupo.",
    "videos": [
      {
        "youtubeId": "WvsurojmOSs",
        "title": "More laser cut and 3D printed vehicles!",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=WvsurojmOSs",
        "thumbnailUrl": "https://i.ytimg.com/vi/WvsurojmOSs/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "wQxEXXAhFk8",
        "title": "Teaching with Tinkercad Season 7 Ep 3",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=wQxEXXAhFk8",
        "thumbnailUrl": "https://i.ytimg.com/vi/wQxEXXAhFk8/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 27 pasos con fotos): instructables.com/Tinkercad-Robotics-for-School-Laser-cut-Walking-Ma",
      "url": "https://www.instructables.com/Tinkercad-Robotics-for-School-Laser-cut-Walking-Ma/"
    },
    "tags": [
      "Corte Láser",
      "Tinkercad",
      "Inkscape"
    ],
    "whatWillLearn": [
      "Cinemática de mecanismos planos y transmisión de potencia mediante engranes, levas y bielas articuladas.",
      "Diseño de ensambles mecánicos con partes móviles en corte láser: tolerancia de holgura (clearance) para bujes y ejes sin fricción.",
      "Integración de micromotores DC y cajas reductoras comerciales con estructuras de madera MDF.",
      "Metodología de diseño y ensamble paso a paso con Tinkercad e Inkscape para brazos robóticos mecánicos."
    ],
    "realWorldApplication": "Robótica de exploración todoterreno, prótesis mecánicas de marcha, cinemática de maquinaria industrial y diseño de autómatas cinéticos.",
    "beginnerTips": "Lija suavemente los orificios de los ejes y aplica una pequeña gota de cera de vela o grafito en polvo para lubricar las uniones móviles de madera sin inflar el MDF.",
    "variantsAndCustomization": "Añade un portapilas con interruptor de palanca e incorpora un sensor ultrasónico para que el caminante esquive obstáculos mecánicamente.",
    "advancedChallenges": "Diseña un chasis doble con dos motores independientes para permitir que la máquina camine hacia adelante, hacia atrás y pueda virar a izquierda y derecha.",
    "warnings": [
      "Asegúrate de que la polaridad de las pilas sea correcta para que las patas avancen en el sentido previsto y no retrocedan."
    ],
    "testingChecklist": [
      "Los engranes y levas giran libremente sin atascarse al girar manualmente el eje primario.",
      "Al encender el motor, las patas coordinan su ciclo de elevación y apoyo avanzando en línea recta.",
      "El centro de gravedad mantiene el robot estable sin volcarse."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p10",
    "num": "10",
    "slug": "p10-semaforo-arduino-con-boton-pea",
    "title": "Semáforo Arduino con botón peatonal",
    "summary": "Un semáforo que funciona como un cruce real: rojo-amarillo-verde para autos, rojo-verde para peatones, y un botón que dispara la secuencia de cruce. La foto muestra el diagrama de conexión.",
    "content": "Un semáforo que funciona como un cruce real: rojo-amarillo-verde para autos, rojo-verde para peatones, y un botón que dispara la secuencia de cruce. La foto muestra el diagrama de conexión.",
    "description": "Un semáforo que funciona como un cruce real: rojo-amarillo-verde para autos, rojo-verde para peatones, y un botón que dispara la secuencia de cruce. La foto muestra el diagrama de conexión.",
    "extendedDescription": "El semáforo inteligente con solicitud de paso peatonal es el proyecto fundamental para iniciarse en la computación física con Arduino. Modela una situación del mundo real donde el sistema vehicular opera en secuencia normal (Verde, Amarillo, Rojo), pero al presionar el botón peatonal, el sistema atiende la solicitud de forma segura, cambiando los estados de los LEDs y activando un zumbador intermitente de cruce accesible.",
    "category": {
      "id": "electronica",
      "name": "Electrónica y Robótica",
      "slug": "electronica",
      "color": "#059669",
      "icon": "Cpu"
    },
    "categoryId": "electronica",
    "difficulty": "Inicial",
    "level": "inicial",
    "duration": "~40 min (según la fuente)",
    "estimatedTime": "~40 min (según la fuente)",
    "imageUrl": "images/projects/p10-semaforo-arduino-con-boton-pea.png",
    "imageAlt": "Diagrama de conexión de un Arduino Uno a una protoboard con LED rojo, amarillo y verde",
    "gallery": [
      "images/projects/p10-semaforo-arduino-con-boton-pea.png",
      "https://i.ytimg.com/vi/1S7d_saUN0M/hqdefault.jpg",
      "https://i.ytimg.com/vi/tYZ9CHnPkPM/hqdefault.jpg",
      "https://i.ytimg.com/vi/KMeBsHA6Uus/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Arduino Uno (o compatible)",
        "quantity": "1"
      },
      {
        "name": "LED: rojos × 2, amarillo × 1, verdes",
        "quantity": "2 (5 en total)"
      },
      {
        "name": "Resistencias de 220 Ω",
        "quantity": "5"
      },
      {
        "name": "Botón pulsador",
        "quantity": "1"
      },
      {
        "name": "Protoboard",
        "quantity": "1"
      },
      {
        "name": "Cables jumper macho–macho",
        "quantity": "~12"
      },
      {
        "name": "Cable USB",
        "quantity": "1"
      }
    ],
    "materials": "Arduino Uno (o compatible) (1), LED: rojos × 2, amarillo × 1, verdes (2 (5 en total)), Resistencias de 220 Ω (5), Botón pulsador (1), Protoboard (1), Cables jumper macho–macho (~12), Cable USB (1)",
    "tools": "Computadora + Arduino IDE; (opcional) simulador Wokwi en el navegador — puedes empezar sin hardware. La fuente incluye simulación gratuita en Wokwi y ficha de actividad para docentes.",
    "steps": [
      {
        "step": 1,
        "title": "Arma el circuito",
        "detail": "autos — rojo D8, amarillo D9, verde D10; peatones — rojo D11, verde D12 (cada LED vía 220 Ω, pata larga al pin); todas las patas cortas → GND; botón de D2 → GND (con INPUT_PULLUP, sin resistencia externa)."
      },
      {
        "step": 2,
        "title": "Sube el código (sketch completo en la fuente",
        "detail": "temporización con millis(), función lights(), verde 10 s, amarillo 2 s, verde peatonal 5 s + parpadeo, rojo+amarillo 1.5 s)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Arma y prueba en la protoboard (riel GND, coloca los LED, el botón cruzando la canaleta central, prueba la pulsación)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Depura (patas del botón en diagonal; polaridad de los LED) y añade extensiones: modo nocturno, zumbador."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Arma el circuito\", \"detail\": \"autos — rojo D8, amarillo D9, verde D10; peatones — rojo D11, verde D12 (cada LED vía 220 Ω, pata larga al pin); todas las patas cortas → GND; botón de D2 → GND (con INPUT_PULLUP, sin resistencia externa).\"}, {\"step\": 2, \"title\": \"Sube el código (sketch completo en la fuente\", \"detail\": \"temporización con millis(), función lights(), verde 10 s, amarillo 2 s, verde peatonal 5 s + parpadeo, rojo+amarillo 1.5 s).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Arma y prueba en la protoboard (riel GND, coloca los LED, el botón cruzando la canaleta central, prueba la pulsación).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Depura (patas del botón en diagonal; polaridad de los LED) y añade extensiones: modo nocturno, zumbador.\"}]",
    "result": "Un cruce peatonal funcional. Aprendes LED, entrada digital con pull-up, temporización no bloqueante con millis() y funciones: el primer proyecto canónico de Arduino. Edad 9+ según la fuente.",
    "expectedResult": "Un cruce peatonal funcional. Aprendes LED, entrada digital con pull-up, temporización no bloqueante con millis() y funciones: el primer proyecto canónico de Arduino. Edad 9+ según la fuente.",
    "videos": [
      {
        "youtubeId": "1S7d_saUN0M",
        "title": "SEMÁFORO con ARDUINO (Tinkercad)",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=1S7d_saUN0M",
        "thumbnailUrl": "https://i.ytimg.com/vi/1S7d_saUN0M/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "tYZ9CHnPkPM",
        "title": "Traffic Light System Using Arduino",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=tYZ9CHnPkPM",
        "thumbnailUrl": "https://i.ytimg.com/vi/tYZ9CHnPkPM/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "KMeBsHA6Uus",
        "title": "Short extra — Semáforo Arduino",
        "channelTitle": "YouTube Shorts",
        "url": "https://www.youtube.com/shorts/KMeBsHA6Uus",
        "thumbnailUrl": "https://i.ytimg.com/vi/KMeBsHA6Uus/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 4 pasos, publicada el 18 de noviembre de 2026): instructables.com/Arduino-Traffic-Light-With-Pedestrian-Button",
      "url": "https://www.instructables.com/Arduino-Traffic-Light-With-Pedestrian-Button"
    },
    "tags": [
      "Electrónica y Robótica",
      "Arduino"
    ],
    "whatWillLearn": [
      "Fundamentos de electrónica digital: circuitos de lazo cerrado, resistencias pull-down/pull-up y cálculo de resistencia limitadora para LEDs.",
      "Programación estructurada en C++ para Arduino: máquinas de estados finitos, temporización con `millis()` sin bloquear el hilo (`delay`).",
      "Manejo de entradas digitales (pulsador peatonal) con desparasitado por software (*debouncing*).",
      "Buenas prácticas de cableado en protoboard y lectura de diagramas esquemáticos."
    ],
    "realWorldApplication": "Automatización vial urbana, sistemas de seguridad en cruces ferroviarios, interfaces humano-máquina y control secuencial en líneas industriales.",
    "beginnerTips": "Utiliza siempre una resistencia de 220 o 330 ohmios en serie con cada LED para proteger tanto el diodo emisor de luz como el pin de salida digital del Arduino.",
    "variantsAndCustomization": "Crea una maqueta a escala en cartón o corte láser para montar los LEDs dentro de una torre de semáforo realista con un cruce de avenidas.",
    "advancedChallenges": "Reescribe el código eliminando por completo la función `delay()` para que el sistema pueda recibir múltiples eventos concurrentes y añade un display de 7 segmentos con cuenta regresiva de cruce.",
    "warnings": [
      "Desconecta el cable USB del Arduino mientras conectas cables en la protoboard para evitar cortocircuitos accidentales."
    ],
    "testingChecklist": [
      "La secuencia vehicular cambia de Verde a Amarillo y a Rojo respetando los tiempos programados.",
      "Al presionar el botón peatonal, el sistema registra el cruce y detiene el tráfico tras el ciclo de advertencia.",
      "El botón no produce lecturas falsas al presionarlo una sola vez."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  },
  {
    "id": "p11",
    "num": "11",
    "slug": "p11-estacion-meteorologica-con-dht",
    "title": "Estación meteorológica con DHT11 y LCD",
    "summary": "Lee temperatura y humedad con un sensor DHT11 (o DHT22), muéstralas en el monitor serial y después añade una LCD 16×2 I2C para una estación autónoma.",
    "content": "Lee temperatura y humedad con un sensor DHT11 (o DHT22), muéstralas en el monitor serial y después añade una LCD 16×2 I2C para una estación autónoma.",
    "description": "Lee temperatura y humedad con un sensor DHT11 (o DHT22), muéstralas en el monitor serial y después añade una LCD 16×2 I2C para una estación autónoma.",
    "extendedDescription": "La estación meteorológica personal te permite medir y visualizar en tiempo real las condiciones ambientales de tu habitación, aula o invernadero. Aprendes a interconectar el sensor digital DHT11 con una placa Arduino y a comunicar la información a través de una pantalla de cristal líquido LCD 16×2 con mochila I2C, visualizando temperatura en grados Celsius y porcentaje de humedad con actualización periódica.",
    "category": {
      "id": "electronica",
      "name": "Electrónica y Robótica",
      "slug": "electronica",
      "color": "#059669",
      "icon": "Cpu"
    },
    "categoryId": "electronica",
    "difficulty": "Principiante–Intermedio",
    "level": "intermedio",
    "duration": "1–2 h est.",
    "estimatedTime": "1–2 h est.",
    "imageUrl": "images/projects/p11-estacion-meteorologica-con-dht.webp",
    "imageAlt": "Estación meteorológica Arduino con sensor DHT11 y pantalla LCD mostrando temperatura y humedad",
    "gallery": [
      "images/projects/p11-estacion-meteorologica-con-dht.webp",
      "https://i.ytimg.com/vi/38aR0GAkX-k/hqdefault.jpg",
      "https://i.ytimg.com/vi/os1Sbix9gRk/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Arduino Uno Rev3",
        "quantity": "1"
      },
      {
        "name": "Sensor DHT11 × 1 (se recomienda el módulo de 3 pines; la versión de 4 pines necesita resistencia pull-up de 5–10 kΩ",
        "quantity": "1)"
      },
      {
        "name": "Protoboard",
        "quantity": "1"
      },
      {
        "name": "Cables jumper",
        "quantity": "~10"
      },
      {
        "name": "Cable USB A/B",
        "quantity": "1"
      },
      {
        "name": "LCD 16×2 I2C",
        "quantity": "1 (opcional, para la versión estación)"
      },
      {
        "name": "DHT22/AM2302",
        "quantity": "1 como opción de mejora"
      }
    ],
    "materials": "Arduino Uno Rev3 (1), Sensor DHT11 × 1 (se recomienda el módulo de 3 pines; la versión de 4 pines necesita resistencia pull-up de 5–10 kΩ (1)), Protoboard (1), Cables jumper (~10), Cable USB A/B (1), LCD 16×2 I2C (1 (opcional, para la versión estación)), DHT22/AM2302 (1 como opción de mejora)",
    "tools": "Computadora + Arduino IDE; librerías Adafruit DHT Sensor y Adafruit Unified Sensor (desde el Gestor de librerías).",
    "steps": [
      {
        "step": 1,
        "title": "Conecta el sensor",
        "detail": "módulo de 3 pines — S → D2, + → 5 V, − → GND (4 pines: pin 1 → 5 V, pin 2 → D2 + 10 kΩ a 5 V, pin 3 sin conexión, pin 4 → GND)."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Instala las librerías (Herramientas → Gestionar librerías: «DHT sensor library» de Adafruit + dependencias)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Sube el sketch de ejemplo (#define DHTPIN 2, DHTTYPE DHT11, readHumidity() / readTemperature(), pausa de 2 s, verificación isnan)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Verifica en el monitor serial (9600 baudios)."
      },
      {
        "step": 5,
        "title": "Extensión",
        "detail": "conecta la LCD I2C (SDA → A4, SCL → A5 en el Uno) y muestra °C/°F y % de humedad; opcional: registro de datos o monitor para invernadero o para el cuarto de impresión 3D."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Conecta el sensor\", \"detail\": \"módulo de 3 pines — S → D2, + → 5 V, − → GND (4 pines: pin 1 → 5 V, pin 2 → D2 + 10 kΩ a 5 V, pin 3 sin conexión, pin 4 → GND).\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Instala las librerías (Herramientas → Gestionar librerías: «DHT sensor library» de Adafruit + dependencias).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Sube el sketch de ejemplo (#define DHTPIN 2, DHTTYPE DHT11, readHumidity() / readTemperature(), pausa de 2 s, verificación isnan).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Verifica en el monitor serial (9600 baudios).\"}, {\"step\": 5, \"title\": \"Extensión\", \"detail\": \"conecta la LCD I2C (SDA → A4, SCL → A5 en el Uno) y muestra °C/°F y % de humedad; opcional: registro de datos o monitor para invernadero o para el cuarto de impresión 3D.\"}]",
    "result": "Una pantalla en vivo de temperatura y humedad. Aprendes sensores, el protocolo 1-Wire, librerías, monitor serial, pantallas I2C y registro de datos: la base para proyectos de plantas, invernaderos e IoT.",
    "expectedResult": "Una pantalla en vivo de temperatura y humedad. Aprendes sensores, el protocolo 1-Wire, librerías, monitor serial, pantallas I2C y registro de datos: la base para proyectos de plantas, invernaderos e IoT.",
    "videos": [
      {
        "youtubeId": "38aR0GAkX-k",
        "title": "Arduino Weather Station DHT22 + I2C LCD",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=38aR0GAkX-k",
        "thumbnailUrl": "https://i.ytimg.com/vi/38aR0GAkX-k/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "os1Sbix9gRk",
        "title": "Smart Greenhouse with Arduino",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=os1Sbix9gRk",
        "thumbnailUrl": "https://i.ytimg.com/vi/os1Sbix9gRk/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(MakerGuides, diagramas de conexión + código de ejemplo + extensión con LCD): makerguides.com/dht11-dht22-arduino-tutorial",
      "url": "https://www.makerguides.com/dht11-dht22-arduino-tutorial/"
    },
    "tags": [
      "Electrónica y Robótica",
      "Arduino"
    ],
    "whatWillLearn": [
      "Adquisición de datos y calibración de sensores ambientales digitales (temperatura y humedad relativa DHT11).",
      "Comunicación por bus I2C (Inter-Integrated Circuit) para controlar pantallas LCD 16×2 utilizando solo dos líneas de datos (SDA y SCL).",
      "Manejo de librerías en Arduino IDE y formateo de texto/gráficos en displays alfanuméricos.",
      "Cálculo de índice de confort térmico y sensación térmica a partir de variables microclimáticas."
    ],
    "realWorldApplication": "Monitoreo de invernaderos automatizados, sistemas de climatización HVAC inteligente, prevención de humedad en talleres de impresión 3D y meteorología escolar.",
    "beginnerTips": "Si la pantalla LCD enciende pero no muestra texto, ajusta con un destornillador plano el pequeño potenciómetro azul de contraste que se encuentra detrás del módulo I2C.",
    "variantsAndCustomization": "Añade un sensor de presión barométrica BMP280 para predecir lluvia o un sensor de luz LDR para medir radiación solar ambiental.",
    "advancedChallenges": "Conecta un módulo Wi-Fi ESP8266 o ESP32 para subir las lecturas ambientales a la nube cada 5 minutos mediante MQTT o plataformas IoT como ThingSpeak o Home Assistant.",
    "warnings": [
      "El sensor DHT11 requiere al menos 2 segundos entre lecturas consecutivas para entregar valores estables y evitar lecturas erráticas."
    ],
    "testingChecklist": [
      "La pantalla LCD muestra las lecturas de Temperatura (°C) y Humedad (%) de forma clara y sin parpadeos.",
      "Al soplar suavemente sobre el sensor, se aprecia un incremento inmediato en el valor de humedad relativa.",
      "El sistema opera de forma continua sin congelar el display."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p12",
    "num": "12",
    "slug": "p12-robot-laberinto-con-arduino-j",
    "title": "Robot laberinto con Arduino (joystick + servos)",
    "summary": "Un laberinto impreso en 3D que se inclina: un joystick controla dos servos SG90 que mueven la plataforma para guiar una bola de acero por el laberinto. Diseñado para quienes programan por primera vez.",
    "content": "Un laberinto impreso en 3D que se inclina: un joystick controla dos servos SG90 que mueven la plataforma para guiar una bola de acero por el laberinto. Diseñado para quienes programan por primera vez.",
    "description": "Un laberinto impreso en 3D que se inclina: un joystick controla dos servos SG90 que mueven la plataforma para guiar una bola de acero por el laberinto. Diseñado para quienes programan por primera vez.",
    "extendedDescription": "El robot laberinto es un proyecto mecatrónico e interactivo de gran atractivo. Consiste en una plataforma de laberinto suspendida sobre un mecanismo gimbal de dos ejes, controlada mediante dos servomotores SG90 y un joystick analógico. El jugador mueve la palanca para inclinar la mesa y guiar una canica de acero a través de un circuito de obstáculos y trampas sin que caiga por los agujeros.",
    "category": {
      "id": "electronica",
      "name": "Electrónica y Robótica",
      "slug": "electronica",
      "color": "#059669",
      "icon": "Cpu"
    },
    "categoryId": "electronica",
    "difficulty": "Intermedio",
    "level": "intermedio",
    "duration": "6–10 h alumnos; ~15 h de impresión previa del docente",
    "estimatedTime": "6–10 h alumnos; ~15 h de impresión previa del docente",
    "imageUrl": "images/projects/p12-robot-laberinto-con-arduino-j.jpg",
    "imageAlt": "Laberinto inclinable con Arduino y joystick: la bola de acero se guía moviendo la plataforma",
    "gallery": [
      "images/projects/p12-robot-laberinto-con-arduino-j.jpg",
      "https://i.ytimg.com/vi/kK2BW7Oyrkw/hqdefault.jpg",
      "https://i.ytimg.com/vi/ZTL322COCvY/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Piezas impresas en 3D (PLA, capa 0.2 mm o menor, 20% de relleno giroide, 2 perímetros)",
        "quantity": "1 set"
      },
      {
        "name": "Tarjeta UNO R3 (equivalente a Arduino Uno)",
        "quantity": "1"
      },
      {
        "name": "Microservos SG90 con brazos y tornillos",
        "quantity": "2"
      },
      {
        "name": "Joystick KY023",
        "quantity": "1"
      },
      {
        "name": "Tornillos autorroscantes Phillips M2 × 8 mm, cabeza plana",
        "quantity": "13 (evita los negros: se barren fácil, según la fuente)"
      },
      {
        "name": "Cables jumper macho–macho × 4 y macho–hembra",
        "quantity": "4"
      },
      {
        "name": "Bola de acero de 1/4″",
        "quantity": "1"
      },
      {
        "name": "Remaches de 1/8 × 5/16 (solo la cabeza)",
        "quantity": "2"
      },
      {
        "name": "Tornillos de máquina 4-40 × 1/2″ × 2 + tuercas",
        "quantity": "2"
      },
      {
        "name": "Arduino IDE y computadora por estudiante",
        "quantity": "1 unidad"
      }
    ],
    "materials": "Piezas impresas en 3D (PLA, capa 0.2 mm o menor, 20% de relleno giroide, 2 perímetros) (1 set), Tarjeta UNO R3 (equivalente a Arduino Uno) (1), Microservos SG90 con brazos y tornillos (2), Joystick KY023 (1), Tornillos autorroscantes Phillips M2 × 8 mm, cabeza plana (13 (evita los negros: se barren fácil, según la fuente)), Cables jumper macho–macho × 4 y macho–hembra (4), Bola de acero de 1/4″ (1), Remaches de 1/8 × 5/16 (solo la cabeza) (2), Tornillos de máquina 4-40 × 1/2″ × 2 + tuercas (2), Arduino IDE y computadora por estudiante (1 unidad)",
    "tools": "Impresora 3D (Bambu Lab A1); cautín o cinta (el docente prepara los cables de poder divididos, paso 2); desarmador. Incluye guía del estudiante en PDF; la impresión previa del docente toma ~15 h a 0.16 mm en una Ender 3, según la fuente.",
    "steps": [
      {
        "step": 1,
        "title": "Preparación del docente (pasos 1–3)",
        "detail": "imprime las piezas, fabrica los cables jumper de poder (empalma macho–macho + macho–hembra, suelda o encinta) y prepara los kits con la guía del estudiante."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Los alumnos atornillan el Arduino, la tapa de la base y el joystick (paso 4)."
      },
      {
        "step": 3,
        "title": "Paso 3",
        "detail": "Conecta la alimentación (GND/5 V divididos a joystick + servos, paso 5)."
      },
      {
        "step": 4,
        "title": "Código, partes 1–2 (pasos 6–7)",
        "detail": "#include &lt;Servo.h&gt;, variables (VRXpin=A0, VRYpin=A1, XServoPin=9, YServoPin=10), setup() y loop() mapeando el joystick (0–1023) al ángulo del servo."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Cablea el joystick (VRx → A0, VRy → A1) y los servos (X → D9, Y → D10, paso 8)."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Prepara los servos, sube el código y centra los brazos (ajusta adjustX/adjustY, pasos 9–10)."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Prueba, calibra, juega y personaliza el laberinto (pasos 11–14)."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Preparación del docente (pasos 1–3)\", \"detail\": \"imprime las piezas, fabrica los cables jumper de poder (empalma macho–macho + macho–hembra, suelda o encinta) y prepara los kits con la guía del estudiante.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Los alumnos atornillan el Arduino, la tapa de la base y el joystick (paso 4).\"}, {\"step\": 3, \"title\": \"Paso 3\", \"detail\": \"Conecta la alimentación (GND/5 V divididos a joystick + servos, paso 5).\"}, {\"step\": 4, \"title\": \"Código, partes 1–2 (pasos 6–7)\", \"detail\": \"#include &lt;Servo.h&gt;, variables (VRXpin=A0, VRYpin=A1, XServoPin=9, YServoPin=10), setup() y loop() mapeando el joystick (0–1023) al ángulo del servo.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Cablea el joystick (VRx → A0, VRy → A1) y los servos (X → D9, Y → D10, paso 8).\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Prepara los servos, sube el código y centra los brazos (ajusta adjustX/adjustY, pasos 9–10).\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Prueba, calibra, juega y personaliza el laberinto (pasos 11–14).\"}]",
    "result": "Un juego de laberinto con joystick totalmente jugable. Aprendes entradas analógicas, mapeo de valores, servos, sintaxis y depuración, con aprendizaje basado en proyectos — probado en campamentos de tecnología desde 2019.",
    "expectedResult": "Un juego de laberinto con joystick totalmente jugable. Aprendes entradas analógicas, mapeo de valores, servos, sintaxis y depuración, con aprendizaje basado en proyectos — probado en campamentos de tecnología desde 2019.",
    "videos": [
      {
        "youtubeId": "kK2BW7Oyrkw",
        "title": "How to make Joystick Controlled Goal Keeper",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=kK2BW7Oyrkw",
        "thumbnailUrl": "https://i.ytimg.com/vi/kK2BW7Oyrkw/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "ZTL322COCvY",
        "title": "SERVOMOTOR SG90 con Arduino",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=ZTL322COCvY",
        "thumbnailUrl": "https://i.ytimg.com/vi/ZTL322COCvY/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Instructables, 14 pasos con fotos + guía del estudiante en PDF): instructables.com/Simple-Arduino-Maze-Robot-for-Project-Based-Learni",
      "url": "https://www.instructables.com/Simple-Arduino-Maze-Robot-for-Project-Based-Learni/"
    },
    "tags": [
      "Electrónica y Robótica",
      "Arduino",
      "PLA"
    ],
    "whatWillLearn": [
      "Control analógico y servomotores: lectura de potenciómetros biaxiales (joystick analógico X/Y) con pines ADC de 10 bits.",
      "Mapeo de señales analógicas (0–1023) a ángulos angulares de servomotor (0–180°) mediante la función `map()` y amortiguación por software.",
      "Alimentación y corrientes pico de servomotores: cómo aislar la línea de alimentación de los servos para evitar reinicios del microcontrolador.",
      "Ensamble de cardanes mecánicos bi-axiales (inclinación Roll y Pitch) para plataformas lúdicas de destreza."
    ],
    "realWorldApplication": "Plataformas estabilizadoras de cámaras en drones (gimbals), simuladores de vuelo y movimiento, actuadores robóticos quirúrgicos y videojuegos mecánicos.",
    "beginnerTips": "Alimentar los dos servomotores directamente desde el pin de 5V del Arduino puede provocar caídas de tensión y reinicios. Conecta los servos a una fuente externa de 5V o a un portapilas compartiendo la tierra común (GND) con el Arduino.",
    "variantsAndCustomization": "Diseña laberintos modulares intercambiables cortados a láser o impresos en 3D que puedan colocarse sobre el mismo soporte motriz.",
    "advancedChallenges": "Coloca una cámara cenital con OpenCV o sensores de efecto Hall debajo de los agujeros para detectar automáticamente el tiempo de juego y proyectar rutas en el laberinto.",
    "warnings": [
      "Antes de atornillar las aspas a los servos, sube el código y calibra la posición central (90 grados) para que el rango de inclinación sea equilibrado hacia ambos lados."
    ],
    "testingChecklist": [
      "Mover el joystick a la izquierda o derecha inclina suavemente la bandeja en ese eje.",
      "Mover el joystick arriba o abajo inclina la bandeja en el eje longitudinal.",
      "La canica rueda con suavidad sobre la superficie sin tropezar en rebabas."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  },
  {
    "id": "p13",
    "num": "13",
    "slug": "p13-calcomania-de-pared-en-vinil",
    "title": "Calcomanía de pared en vinil (Silhouette Cameo)",
    "summary": "Tu primer corte en vinil: elige un diseño gratuito de la biblioteca, corta vinil removible Oracal 631, depílalo y transfiérelo a una pared, letrero o vidrio.",
    "content": "Tu primer corte en vinil: elige un diseño gratuito de la biblioteca, corta vinil removible Oracal 631, depílalo y transfiérelo a una pared, letrero o vidrio.",
    "description": "Tu primer corte en vinil: elige un diseño gratuito de la biblioteca, corta vinil removible Oracal 631, depílalo y transfiérelo a una pared, letrero o vidrio.",
    "extendedDescription": "El corte de vinil adhesivo es una de las tecnologías de fabricación digital más accesibles y de aplicación inmediata en diseño gráfico, rotulación y decoración de interiores. Este proyecto te enseña el proceso completo para transformar una silueta o ilustración vectorial en una calcomanía de pared de gran formato utilizando vinil mate Oracal 631, el cual puede retirarse posteriormente sin dañar la pintura ni dejar residuos adhesivos.",
    "category": {
      "id": "vinil",
      "name": "Corte en Vinil",
      "slug": "vinil",
      "color": "#D97706",
      "icon": "Palette"
    },
    "categoryId": "vinil",
    "difficulty": "Inicial",
    "level": "inicial",
    "duration": "1–1.5 h est.",
    "estimatedTime": "1–1.5 h est.",
    "imageUrl": "images/projects/p13-calcomania-de-pared-en-vinil.jpg",
    "imageAlt": "Calcomanía de vinil con silueta ornamental aplicada como decoración",
    "gallery": [
      "images/projects/p13-calcomania-de-pared-en-vinil.jpg",
      "https://i.ytimg.com/vi/pJuXC2qsarY/hqdefault.jpg",
      "https://i.ytimg.com/vi/J8gdBaDe_fQ/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Vinil adhesivo Oracal 631 (removible, para paredes)",
        "quantity": "1 hoja — Oracal 651 (permanente/brillante) para tazas y termos"
      },
      {
        "name": "Cinta de transferencia (Oracal)",
        "quantity": "1 hoja"
      },
      {
        "name": "Tapete de corte",
        "quantity": "1"
      }
    ],
    "materials": "Vinil adhesivo Oracal 631 (removible, para paredes) (1 hoja — Oracal 651 (permanente/brillante) para tazas y termos), Cinta de transferencia (Oracal) (1 hoja), Tapete de corte (1)",
    "tools": "Silhouette Cameo (o Portrait); Silhouette Studio (gratis); gancho de depilado × 1, espátula × 1, raspador × 1, tapete de corte. Recuerda: el vinil nunca va en la cortadora láser.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Elige el tipo de vinil (631 pared / 651 permanente) y la cinta de transferencia."
      },
      {
        "step": 2,
        "title": "Paso 2",
        "detail": "Abre Silhouette Studio → Biblioteca → diseño gratuito, doble clic, redimensiona desde las esquinas (las líneas rojas son las de corte)."
      },
      {
        "step": 3,
        "title": "Panel de envío",
        "detail": "material «Vinyl, Matte» (631) o «Vinyl, Glossy» (651); verifica herramienta = Autoblade / cuchilla Ratchet y corte activado (rojo intenso)."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Coloca el vinil con el papel hacia abajo en el tapete, carga el tapete (Cameo 3: botón Load; alinea el borde izquierdo con las flechas) y ajusta la profundidad de la cuchilla."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Envía el corte, descarga y recorta."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Depila el excedente con el gancho."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Aplica la cinta de transferencia, frota con el raspador, despega, coloca sobre la pared o letrero, frota de nuevo y retira la cinta lentamente."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Elige el tipo de vinil (631 pared / 651 permanente) y la cinta de transferencia.\"}, {\"step\": 2, \"title\": \"Paso 2\", \"detail\": \"Abre Silhouette Studio → Biblioteca → diseño gratuito, doble clic, redimensiona desde las esquinas (las líneas rojas son las de corte).\"}, {\"step\": 3, \"title\": \"Panel de envío\", \"detail\": \"material «Vinyl, Matte» (631) o «Vinyl, Glossy» (651); verifica herramienta = Autoblade / cuchilla Ratchet y corte activado (rojo intenso).\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Coloca el vinil con el papel hacia abajo en el tapete, carga el tapete (Cameo 3: botón Load; alinea el borde izquierdo con las flechas) y ajusta la profundidad de la cuchilla.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Envía el corte, descarga y recorta.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Depila el excedente con el gancho.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Aplica la cinta de transferencia, frota con el raspador, despega, coloca sobre la pared o letrero, frota de nuevo y retira la cinta lentamente.\"}]",
    "result": "Una calcomanía de pared limpia y bien aplicada. Aprendes líneas de corte vectoriales, ajustes por material y la técnica de depilado y transferencia: la habilidad base de todo el trabajo en vinil.",
    "expectedResult": "Una calcomanía de pared limpia y bien aplicada. Aprendes líneas de corte vectoriales, ajustes por material y la técnica de depilado y transferencia: la habilidad base de todo el trabajo en vinil.",
    "videos": [
      {
        "youtubeId": "pJuXC2qsarY",
        "title": "Guía completa para cortar vinilo adhesivo con Silhouette Cameo 5",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=pJuXC2qsarY",
        "thumbnailUrl": "https://i.ytimg.com/vi/pJuXC2qsarY/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "J8gdBaDe_fQ",
        "title": "Primer corte con tu Silhouette Cameo 4",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=J8gdBaDe_fQ",
        "thumbnailUrl": "https://i.ytimg.com/vi/J8gdBaDe_fQ/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Silhouette School, actualizado para Silhouette Studio V4, con fotos): silhouetteschoolblog.com/2014/01/cutting-vinyl-with-silhouette-101",
      "url": "https://www.silhouetteschoolblog.com/2014/01/cutting-vinyl-with-silhouette-101.html"
    },
    "tags": [
      "Corte en Vinil",
      "Silhouette Studio"
    ],
    "whatWillLearn": [
      "Fundamentos del corte por cuchilla arrastrada en plotter: ajuste de presión, velocidad y exposición de cuchilla según grosor del liner.",
      "Diferenciación de materiales de vinil: vinil calandrado removible (Oracal 631 con acabado mate) vs. vinil permanente para exteriores (Oracal 651).",
      "Manejo de software de trazado vectorial Silhouette Studio: trazado de mapa de bits a vectores, sangría y líneas de contorno.",
      "Técnicas profesionales de depilado (*weeding*) y transferencia con cinta de papel o película transparente con espátula."
    ],
    "realWorldApplication": "Señalización en edificios públicos y museos, rotulación vehicular, personalización de computadoras y termos, y decoración arquitectónica moderna.",
    "beginnerTips": "Realiza siempre un corte de prueba (pequeño triángulo dentro de un cuadrado) en una esquina del material antes de mandar el trabajo grande; el corte debe atravesar el vinil pero sin marcar el papel encerado de soporte.",
    "variantsAndCustomization": "Crea calcomanías multicolores por capas alineando marcas de registro (cruces de corte) para ensamblar ilustraciones complejas.",
    "advancedChallenges": "Utiliza el vinil cortado como plantilla (*stencil*) negativa para grabado en vidrio con ácido químico o para serigrafía textil artesanal.",
    "warnings": [
      "Limpia la superficie de la pared con alcohol y deja secar por completo antes de aplicar el vinil; el polvo y la grasa impiden la adhesión correcta."
    ],
    "testingChecklist": [
      "El depilado retira los sobrantes de vinil con facilidad sin levantar los detalles finos.",
      "La cinta de transferencia levanta el diseño completo sin arrugas ni burbujas.",
      "Al adherir a la pared y retirar la cinta de transferencia en ángulo agudo (180°), el vinil permanece firme."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p14",
    "num": "14",
    "slug": "p14-playera-con-vinil-termotransfe",
    "title": "Playera con vinil termotransferible (HTV)",
    "summary": "El primer proyecto que la autora recomienda para la Cameo: HTV liso de un solo color, espejado, cortado y planchado sobre una playera. Muy tolerante para principiantes.",
    "content": "El primer proyecto que la autora recomienda para la Cameo: HTV liso de un solo color, espejado, cortado y planchado sobre una playera. Muy tolerante para principiantes.",
    "description": "El primer proyecto que la autora recomienda para la Cameo: HTV liso de un solo color, espejado, cortado y planchado sobre una playera. Muy tolerante para principiantes.",
    "extendedDescription": "La personalización textil con vinil termotransferible (HTV) permite fabricar playeras, bolsas ecológicas de manta y sudaderas con acabados gráficos de durabilidad profesional. Aprenderás a configurar el plotter de corte para cortar únicamente la película de poliuretano respetando el plástico transportador transparente, y a transferirlo mediante calor y presión con una plancha térmica o plancha doméstica, logrando prendas lavables resistentes al desgaste.",
    "category": {
      "id": "vinil",
      "name": "Corte en Vinil",
      "slug": "vinil",
      "color": "#D97706",
      "icon": "Palette"
    },
    "categoryId": "vinil",
    "difficulty": "Inicial",
    "level": "inicial",
    "duration": "1–2 h est.",
    "estimatedTime": "1–2 h est.",
    "imageUrl": "images/projects/p14-playera-con-vinil-termotransfe.jpg",
    "imageAlt": "Playera blanca recibiendo un diseño de vinil termotransferible junto a la cortadora Silhouette",
    "gallery": [
      "images/projects/p14-playera-con-vinil-termotransfe.jpg",
      "https://i.ytimg.com/vi/OmuXsONpDvI/hqdefault.jpg",
      "https://i.ytimg.com/vi/pIcyV_9nhjc/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "Vinil termotransferible (HTV) liso",
        "quantity": "1 hoja"
      },
      {
        "name": "Playera lisa o prenda de tela",
        "quantity": "1"
      },
      {
        "name": "Diseño gratuito «Little Hipster» (.Studio)",
        "quantity": "1 (descarga en la fuente)"
      },
      {
        "name": "Tapete de corte",
        "quantity": "1"
      },
      {
        "name": "Tela delgada o lámina de teflón para planchar",
        "quantity": "1"
      }
    ],
    "materials": "Vinil termotransferible (HTV) liso (1 hoja), Playera lisa o prenda de tela (1), Diseño gratuito «Little Hipster» (.Studio) (1 (descarga en la fuente)), Tapete de corte (1), Tela delgada o lámina de teflón para planchar (1)",
    "tools": "Silhouette Cameo 3/4 (o Portrait); Silhouette Studio; Autoblade; gancho de depilado; plancha casera (modo algodón) o prensa de calor.",
    "steps": [
      {
        "step": 1,
        "title": "Paso 1",
        "detail": "Descarga y abre el diseño gratuito en Silhouette Studio."
      },
      {
        "step": 2,
        "title": "Panel de diseño",
        "detail": "redimensiona proporcionalmente, voltea horizontalmente (espejo) — obligatorio en HTV — y mueve el diseño a una esquina del tapete."
      },
      {
        "step": 3,
        "title": "Panel de envío",
        "detail": "material «Heat Transfer Vinyl, Smooth» y revisa los ajustes recomendados."
      },
      {
        "step": 4,
        "title": "Paso 4",
        "detail": "Coloca el HTV con el lado brillante hacia abajo en el tapete, carga el tapete y coloca el Autoblade en el carro izquierdo/rojo."
      },
      {
        "step": 5,
        "title": "Paso 5",
        "detail": "Haz un corte de prueba (triángulo dentro de un cuadrado), depila la prueba para validar los ajustes, y luego envía el corte completo y descarga."
      },
      {
        "step": 6,
        "title": "Paso 6",
        "detail": "Depila el excedente y los cortes interiores (p. ej. los lentes), dejando el diseño en su portador transparente."
      },
      {
        "step": 7,
        "title": "Paso 7",
        "detail": "Pre-plancha la playera (algodón, para quitar arrugas y humedad), coloca el HTV con el portador hacia arriba, cubre con la tela o teflón, presiona la plancha en un solo punto 30 s por zona del tamaño de la plancha (sin deslizar) y despega el portador."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Paso 1\", \"detail\": \"Descarga y abre el diseño gratuito en Silhouette Studio.\"}, {\"step\": 2, \"title\": \"Panel de diseño\", \"detail\": \"redimensiona proporcionalmente, voltea horizontalmente (espejo) — obligatorio en HTV — y mueve el diseño a una esquina del tapete.\"}, {\"step\": 3, \"title\": \"Panel de envío\", \"detail\": \"material «Heat Transfer Vinyl, Smooth» y revisa los ajustes recomendados.\"}, {\"step\": 4, \"title\": \"Paso 4\", \"detail\": \"Coloca el HTV con el lado brillante hacia abajo en el tapete, carga el tapete y coloca el Autoblade en el carro izquierdo/rojo.\"}, {\"step\": 5, \"title\": \"Paso 5\", \"detail\": \"Haz un corte de prueba (triángulo dentro de un cuadrado), depila la prueba para validar los ajustes, y luego envía el corte completo y descarga.\"}, {\"step\": 6, \"title\": \"Paso 6\", \"detail\": \"Depila el excedente y los cortes interiores (p. ej. los lentes), dejando el diseño en su portador transparente.\"}, {\"step\": 7, \"title\": \"Paso 7\", \"detail\": \"Pre-plancha la playera (algodón, para quitar arrugas y humedad), coloca el HTV con el portador hacia arriba, cubre con la tela o teflón, presiona la plancha en un solo punto 30 s por zona del tamaño de la plancha (sin deslizar) y despega el portador.\"}]",
    "result": "Una playera personalizada lista para usar. Aprendes el espejado, los ajustes de HTV, los cortes de prueba, el depilado y la aplicación con calor — y te llevas un objeto que los estudiantes sí usan.",
    "expectedResult": "Una playera personalizada lista para usar. Aprendes el espejado, los ajustes de HTV, los cortes de prueba, el depilado y la aplicación con calor — y te llevas un objeto que los estudiantes sí usan.",
    "videos": [
      {
        "youtubeId": "OmuXsONpDvI",
        "title": "How To Make T-Shirts with Full Color Print &amp; Cut HTV",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=OmuXsONpDvI",
        "thumbnailUrl": "https://i.ytimg.com/vi/OmuXsONpDvI/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "pIcyV_9nhjc",
        "title": "¿Cómo usar Vinil Textil Sublimable en Algodón Oscuro?",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=pIcyV_9nhjc",
        "thumbnailUrl": "https://i.ytimg.com/vi/pIcyV_9nhjc/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Silhouette School, diseño gratuito «Little Hipster», con fotos paso a paso): silhouetteschoolblog.com/2018/12/best-first-silhouette-cameo-project-and",
      "url": "https://www.silhouetteschoolblog.com/2018/12/best-first-silhouette-cameo-project-and.html"
    },
    "tags": [
      "Corte en Vinil",
      "Silhouette Studio",
      "HTV",
      "PLA"
    ],
    "whatWillLearn": [
      "Corte y aplicación de vinil termotransferible textil (HTV - Heat Transfer Vinyl) para personalización de prendas.",
      "Regla de oro del vinil textil: colocación con el lado brillante hacia abajo y aplicación de efecto espejo (*mirror*) obligatorio en software.",
      "Parámetros de termotransferencia: temperatura de planchado (150–160 °C), presión uniforme y tiempo de exposición (10–15 s).",
      "Técnicas de despegado en caliente (*hot peel*) vs. despegado en frío (*cold peel*) según especificación del fabricante."
    ],
    "realWorldApplication": "Diseño de moda independiente, uniformes para brigadas y equipos universitarios, merchandising de eventos y prototipado rápido de líneas de ropa.",
    "beginnerTips": "Precalienta la prenda con la plancha durante 5 segundos antes de colocar el diseño para eliminar la humedad de las fibras textiles y asegurar una adherencia perfecta del adhesivo térmico.",
    "variantsAndCustomization": "Experimenta con vinilos textiles de efectos especiales: reflectante de seguridad nocturna, glitter brillante, fotoluminiscente (brilla en la oscuridad) o flock terciopelo.",
    "advancedChallenges": "Diseña un estampado textil geométrico combinando dos capas de vinil termotransferible sin superponer adhesivos gruesos.",
    "warnings": [
      "Nunca planches directamente sobre el plástico transportador sin colocar papel teflonado o papel encerado protector para evitar que el calor excesivo queme la tela."
    ],
    "testingChecklist": [
      "El corte fue realizado en modo espejo y se depiló limpiamente.",
      "La textura del tejido de la playera se aprecia ligeramente a través del vinil (indicador de penetración correcta del adhesivo).",
      "Los bordes no se levantan al estirar suavemente la tela."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": false
  },
  {
    "id": "p15",
    "num": "15",
    "slug": "p15-ia-para-todos-teachable-machi",
    "title": "IA para todos: Teachable Machine + micro:bit",
    "summary": "Entrena un clasificador de imágenes con la webcam en Google Teachable Machine (sin código) para reconocer vehículos de cartón, y haz que una micro:bit toque un sonido distinto para cada vehículo.",
    "content": "Entrena un clasificador de imágenes con la webcam en Google Teachable Machine (sin código) para reconocer vehículos de cartón, y haz que una micro:bit toque un sonido distinto para cada vehículo.",
    "description": "Entrena un clasificador de imágenes con la webcam en Google Teachable Machine (sin código) para reconocer vehículos de cartón, y haz que una micro:bit toque un sonido distinto para cada vehículo.",
    "extendedDescription": "Publicado originalmente en la prestigiosa revista Make: Magazine (Vol. 84), este proyecto democratiza el aprendizaje de la inteligencia artificial y el internet de las cosas. Utiliza la cámara web de tu computadora para entrenar un modelo de visión artificial en Google Teachable Machine capaz de reconocer objetos (por ejemplo, vehículos de juguete o gestos con las manos) y transmite las predicciones en tiempo real vía USB Serial a una placa micro:bit, la cual reacciona reproduciendo melodías y animaciones LED según el objeto detectado.",
    "category": {
      "id": "inteligencia-artificial",
      "name": "IA y Colaborativo",
      "slug": "inteligencia-artificial",
      "color": "#7C3AED",
      "icon": "Sparkles"
    },
    "categoryId": "inteligencia-artificial",
    "difficulty": "Principiante–Intermedio",
    "level": "intermedio",
    "duration": "Taller de 90 min – 2 h est.",
    "estimatedTime": "Taller de 90 min – 2 h est.",
    "imageUrl": "images/projects/p15-ia-para-todos-teachable-machi.webp",
    "imageAlt": "Dos robots con tarjeta micro:bit sobre una mesa de madera",
    "gallery": [
      "images/projects/p15-ia-para-todos-teachable-machi.webp",
      "https://i.ytimg.com/vi/3nXtPIUlMKM/hqdefault.jpg",
      "https://i.ytimg.com/vi/J_7f-I7vb1c/hqdefault.jpg",
      "https://i.ytimg.com/vi/DQxgv1ZCAgM/hqdefault.jpg"
    ],
    "materialsList": [
      {
        "name": "micro:bit",
        "quantity": "1 (reutilizable)"
      },
      {
        "name": "Cable USB",
        "quantity": "1"
      },
      {
        "name": "Computadora con webcam",
        "quantity": "1"
      },
      {
        "name": "Vehículos de cartón",
        "quantity": "3 (p. ej. excavadora, camión de helados, ambulancia — o cualquier objeto)"
      },
      {
        "name": "Teachable Machine (gratis, en el navegador) + AI Robots (gratis) + MakeCode (gratis)",
        "quantity": "1 unidad"
      }
    ],
    "materials": "micro:bit (1 (reutilizable)), Cable USB (1), Computadora con webcam (1), Vehículos de cartón (3 (p. ej. excavadora, camión de helados, ambulancia — o cualquier objeto)), Teachable Machine (gratis, en el navegador) + AI Robots (gratis) + MakeCode (gratis) (1 unidad)",
    "tools": "Computadora con webcam; micro:bit; MakeCode (navegador). La fuente (Make:, vol. 84) lo clasifica como dificultad «Easy».",
    "steps": [
      {
        "step": 1,
        "title": "Entrena la IA",
        "detail": "en Teachable Machine → Proyecto de imagen → modelo estándar; añade primero una clase «Fondo» (vacía) y luego una clase por vehículo; graba con «Hold to Record» 20–25+ fotos variadas por clase (distintos lados, ángulos y posiciones); entrena el modelo, pruébalo en la vista previa, expórtalo con «Upload My Model» y guarda el enlace."
      },
      {
        "step": 2,
        "title": "Programa en MakeCode",
        "detail": "en «on start», redirige el serial a USB_TX/USB_RX a 115200; en «serial on data received», guarda en la variable SerialData lo leído hasta el salto de línea; crea ramas if SerialData = [clase] por cada clase; añade play tone / play melody con loop (la excavadora pita, el camión de helados toca su melodía, la ambulancia suena con dos tonos cercanos); descarga el programa a la micro:bit."
      },
      {
        "step": 3,
        "title": "Conecta",
        "detail": "en el sitio AI Robots pega el enlace de tu modelo de Teachable Machine y conecta la micro:bit por serial USB; ajusta el umbral de confianza y la pausa; pon un vehículo frente a la cámara: la micro:bit toca su sonido."
      }
    ],
    "stepsJson": "[{\"step\": 1, \"title\": \"Entrena la IA\", \"detail\": \"en Teachable Machine → Proyecto de imagen → modelo estándar; añade primero una clase «Fondo» (vacía) y luego una clase por vehículo; graba con «Hold to Record» 20–25+ fotos variadas por clase (distintos lados, ángulos y posiciones); entrena el modelo, pruébalo en la vista previa, expórtalo con «Upload My Model» y guarda el enlace.\"}, {\"step\": 2, \"title\": \"Programa en MakeCode\", \"detail\": \"en «on start», redirige el serial a USB_TX/USB_RX a 115200; en «serial on data received», guarda en la variable SerialData lo leído hasta el salto de línea; crea ramas if SerialData = [clase] por cada clase; añade play tone / play melody con loop (la excavadora pita, el camión de helados toca su melodía, la ambulancia suena con dos tonos cercanos); descarga el programa a la micro:bit.\"}, {\"step\": 3, \"title\": \"Conecta\", \"detail\": \"en el sitio AI Robots pega el enlace de tu modelo de Teachable Machine y conecta la micro:bit por serial USB; ajusta el umbral de confianza y la pausa; pon un vehículo frente a la cámara: la micro:bit toca su sonido.\"}]",
    "result": "Una micro:bit que «ve» y reacciona, con una melodía distinta por vehículo. Aprendes qué son los datos de entrenamiento, las clases y el sesgo, por qué importan las fotos variadas, la comunicación serial, la programación por bloques y la ética de la IA (prueba con otras personas, luces y fondos, y reentrena). Cierre colaborativo ideal: cada equipo entrena un clasificador distinto y lo demuestra al grupo.",
    "expectedResult": "Una micro:bit que «ve» y reacciona, con una melodía distinta por vehículo. Aprendes qué son los datos de entrenamiento, las clases y el sesgo, por qué importan las fotos variadas, la comunicación serial, la programación por bloques y la ética de la IA (prueba con otras personas, luces y fondos, y reentrena). Cierre colaborativo ideal: cada equipo entrena un clasificador distinto y lo demuestra al grupo.",
    "videos": [
      {
        "youtubeId": "3nXtPIUlMKM",
        "title": "Google Teachable Machine Tutorial",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=3nXtPIUlMKM",
        "thumbnailUrl": "https://i.ytimg.com/vi/3nXtPIUlMKM/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "J_7f-I7vb1c",
        "title": "Train Your First AI Model with Teachable Machine",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=J_7f-I7vb1c",
        "thumbnailUrl": "https://i.ytimg.com/vi/J_7f-I7vb1c/hqdefault.jpg",
        "note": ""
      },
      {
        "youtubeId": "DQxgv1ZCAgM",
        "title": "How to Use Micro Bit",
        "channelTitle": "YouTube",
        "url": "https://www.youtube.com/watch?v=DQxgv1ZCAgM",
        "thumbnailUrl": "https://i.ytimg.com/vi/DQxgv1ZCAgM/hqdefault.jpg",
        "note": ""
      }
    ],
    "source": {
      "text": "(Make: magazine, vol. 84, con fotos; publicada 2024, act. 2026): makezine.com/projects/anyone-can-use-ai\n          Herramientas: teachablemachine.withgoogle.com · makeairobots.com",
      "url": "https://makezine.com/projects/anyone-can-use-ai/"
    },
    "tags": [
      "IA y Colaborativo",
      "micro:bit",
      "Teachable Machine"
    ],
    "whatWillLearn": [
      "Entrenamiento de redes neuronales de visión por computadora sin código mediante Google Teachable Machine.",
      "Recolección, etiquetado y curaduría de datasets fotográficos: importancia de la clase de fondo (background) y prevención de sesgos en IA.",
      "Comunicación serial en tiempo real entre un navegador web y hardware embebido (BBC micro:bit) a 115,200 baudios.",
      "Interacción física basada en inferencia de inteligencia artificial: activación de alertas sonoras y gráficos según clasificación visual."
    ],
    "realWorldApplication": "Sistemas de clasificación automatizada de residuos en reciclaje, visión artificial para inspección de calidad en fábricas, interfaces accesibles para personas con discapacidad motriz y domótica reactiva.",
    "beginnerTips": "Entrena siempre una clase llamada 'Fondo Vacío' con 30 fotos de tu habitación sin ningún objeto enfrente; esto evita que el modelo confunda la pared o tu rostro con los objetos a clasificar.",
    "variantsAndCustomization": "Entrena el modelo para reconocer lenguaje de señas básico o posturas corporales (pose estimation) para controlar un videojuego en Scratch o MakeCode.",
    "advancedChallenges": "Conecta un servomotor a la micro:bit para que clasifique físicamente objetos desviándolos por una rampa según su categoría reconocida por la IA.",
    "warnings": [
      "Asegúrate de que la iluminación ambiental sea constante durante el entrenamiento y la prueba del modelo para evitar caídas en la precisión de inferencia."
    ],
    "testingChecklist": [
      "El modelo de Teachable Machine alcanza más del 90% de confianza al mostrarle cada objeto ante la webcam.",
      "El puerto serial transmite las etiquetas de texto sin interrupciones a la micro:bit.",
      "La micro:bit reacciona instantáneamente cambiando su sonido o pantalla LED según el objeto mostrado."
    ],
    "license": "CC-BY-NC-SA 4.0 (Uso Educativo)",
    "featured": true
  }
];
