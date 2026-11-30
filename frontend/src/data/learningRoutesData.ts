// Datos estructurados de las 8 Rutas de Aprendizaje Oficiales PUMAKER
// Extraídos fielmente de portal-pumaker.html con toda su información pedagógica

export interface RouteModule {
  id: string;
  index: number;
  title: string;
  objective: string;
  concepts: string;
  challenge: string;
  criterion: string;
  tools: string[];
}

export interface FinalProjectRubric {
  description: string;
  rubric: string[];
}

export interface LearningRoute {
  id: string;
  number: number;
  numLabel: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  level: string;
  duration: string;
  modulesCount: string;
  prerequisites: string;
  order: string;
  objectives: string[];
  skillsAcquired: string[];
  readings: string[];
  finalProject: FinalProjectRubric;
  modules: RouteModule[];
  image: string;
  skills: string[];
}

export const LEARNING_ROUTES: LearningRoute[] = [
  {
    "id": "ruta-1",
    "number": 1,
    "numLabel": "Ruta 1",
    "title": "Mi Primer Objeto 3D",
    "description": "Aprende los principios del diseño espacial, geometría básica y laminación para imprimir tu primera pieza física.",
    "category": "Fabricación e Impresión 3D",
    "categorySlug": "impresion-3d",
    "level": "Principiante",
    "duration": "~8 hrs",
    "modulesCount": "4 módulos",
    "prerequisites": "ninguno, es el punto de partida",
    "order": "módulos 1 → 4, en secuencia",
    "objectives": [
      "Explicar cómo una impresora FDM construye una pieza capa por capa.",
      "Modelar una pieza sencilla con medidas exactas en milímetros.",
      "Configurar un laminado básico y anticipar si una pieza imprimirá bien."
    ],
    "skillsAcquired": [
      "Pasar de una idea a un archivo listo para imprimir y a la pieza física terminada, cuidando adhesión y primera capa."
    ],
    "readings": [
      "La guía «Tu primera impresión 3D en la Bambu Lab A1» de este portal (sección Guías).",
      "Bambu Lab Wiki: mantenimiento y solución de problemas (sección Recursos).",
      "Bancos de modelos para practicar: Printables, MakerWorld y Thingiverse (sección Recursos)."
    ],
    "finalProject": {
      "description": "Imprimir tu primera pieza física: un objeto modelado por ti, laminado con parámetros que puedas justificar e impreso sin ayuda directa.",
      "rubric": [
        "<b>Modelo:</b> medidas correctas en mm y un solo cuerpo sólido.",
        "<b>Laminado:</b> altura de capa y relleno adecuados al uso de la pieza.",
        "<b>Impresión:</b> primera capa adherida y pieza completa, sin despegues.",
        "<b>Acabado:</b> soportes o brim retirados y bordes limpios."
      ]
    },
    "modules": [
      {
        "id": "mod-1-1",
        "index": 1,
        "title": "Módulo 1 · ¿Qué es y cómo funciona la impresión 3D?",
        "objective": "entender el flujo idea → modelo → laminado → pieza y el papel de cada parte de la máquina.",
        "concepts": "tecnología FDM, boquilla (nozzle), filamento PLA, cama caliente, coordenadas X-Y-Z.",
        "challenge": "señala en la impresora (o en un diagrama) la boquilla, la cama y los tres ejes, y explica qué pasa si la cama está fría.",
        "criterion": "identificas las 3 partes sin ayuda y explicas la función de cada una.",
        "tools": [
          "Impresora 3D FDM",
          "Filamento PLA"
        ]
      },
      {
        "id": "mod-1-2",
        "index": 2,
        "title": "Módulo 2 · Modelado 3D en Tinkercad",
        "objective": "construir una pieza combinando formas básicas con medidas reales.",
        "concepts": "primitivas geométricas, alineación, agrupación, medidas en milímetros.",
        "challenge": "modela un llavero o placa con tu nombre que mida exactamente 60 × 30 × 4 mm.",
        "criterion": "la pieza mide lo pedido al verificarla en el editor y es un solo cuerpo agrupado.",
        "tools": [
          "Tinkercad",
          "Regla o calibrador"
        ]
      },
      {
        "id": "mod-1-3",
        "index": 3,
        "title": "Módulo 3 · Laminación con UltiMaker Cura / PrusaSlicer",
        "objective": "convertir el modelo en capas e instrucciones de máquina con parámetros adecuados para PLA.",
        "concepts": "altura de capa (layer height), densidad de relleno (infill), velocidad y temperatura.",
        "challenge": "lamina tu pieza con capa de 0.2 mm y relleno del 15 %, y compara el tiempo estimado con relleno del 50 %.",
        "criterion": "explicas por qué cambia el tiempo y eliges el relleno adecuado para una pieza decorativa.",
        "tools": [
          "UltiMaker Cura",
          "PrusaSlicer"
        ]
      },
      {
        "id": "mod-1-4",
        "index": 4,
        "title": "Módulo 4 · Impresión y postprocesado",
        "objective": "imprimir vigilando la primera capa y terminar la pieza lista para usar.",
        "concepts": "brim, skirt, adhesión con pegamento en barra, enfriamiento de capa.",
        "challenge": "imprime tu pieza usando brim y verifica la primera capa antes de dejarla trabajar.",
        "criterion": "la pieza termina pegada a la cama, sin despegues ni hilos sueltos graves, y se retira sin romperse.",
        "tools": [
          "Impresora 3D FDM",
          "Pegamento en barra",
          "Espátula"
        ]
      }
    ],
    "skills": [
      "Modelado 3D",
      "FDM",
      "Tinkercad",
      "Cura / PrusaSlicer",
      "Laminación"
    ],
    "image": "images/routes/ruta-1-objeto-3d.webp"
  },
  {
    "id": "ruta-2",
    "number": 2,
    "numLabel": "Ruta 2",
    "title": "Mi Primer Proyecto Electrónico",
    "description": "Domina los conceptos de voltaje, corriente y señales digitales controlando circuitos con Arduino.",
    "category": "Robótica & Electrónica",
    "categorySlug": "electronica",
    "level": "Principiante",
    "duration": "~10 hrs",
    "modulesCount": "4 módulos",
    "prerequisites": "ninguno; ayuda haber hecho la Ruta 1 si quieres imprimir una base para tu circuito",
    "order": "módulos 1 → 4, en secuencia",
    "objectives": [
      "Aplicar la Ley de Ohm para predecir qué pasa en un circuito sencillo.",
      "Armar circuitos en protoboard sin dañar componentes.",
      "Programar un Arduino que reaccione a un sensor."
    ],
    "skillsAcquired": [
      "Construir y programar un circuito que lee el mundo (un sensor) y actúa (un LED), depurando conexiones con un multímetro."
    ],
    "readings": [
      "Adafruit Learning System: guías de electrónica básica (sección Recursos de este portal).",
      "Simula tus circuitos en Tinkercad antes de armarlos en físico.",
      "La sección de equipamiento de este portal: multímetro y estación de soldadura del área de herramientas."
    ],
    "finalProject": {
      "description": "Un circuito con Arduino que lea un sensor y encienda un LED en respuesta: montado en protoboard, programado por ti y funcionando de forma repetible.",
      "rubric": [
        "<b>Circuito:</b> conexiones correctas, sin cortos, con su resistencia de protección.",
        "<b>Código:</b> usa lecturas y condicionales; se entiende qué hace cada bloque.",
        "<b>Respuesta:</b> el LED reacciona al sensor sin fallos en 5 pruebas seguidas.",
        "<b>Explicación:</b> puedes decir qué mide el sensor y por qué el LED enciende."
      ]
    },
    "modules": [
      {
        "id": "mod-2-1",
        "index": 1,
        "title": "Módulo 1 · Fundamentos de electricidad y Ley de Ohm",
        "objective": "relacionar voltaje, corriente y resistencia para trabajar con seguridad.",
        "concepts": "voltaje, corriente, resistencia, masa (GND), continuidad.",
        "challenge": "calcula la resistencia que necesita un LED alimentado a 5 V y verifica continuidad de tres cables con el multímetro.",
        "criterion": "el cálculo es correcto y distingues un cable roto de uno sano solo con la medición.",
        "tools": [
          "Multímetro",
          "LED y resistencias",
          "Fuente de 5 V"
        ]
      },
      {
        "id": "mod-2-2",
        "index": 2,
        "title": "Módulo 2 · Uso de la protoboard y circuitos básicos",
        "objective": "montar circuitos temporales entendiendo cómo se conecta la protoboard por dentro.",
        "concepts": "buses de alimentación, pistas terminales, circuitos serie y paralelo.",
        "challenge": "arma el mismo par de LEDs primero en serie y luego en paralelo.",
        "criterion": "ambos circuitos encienden y explicas la diferencia de brillo entre una conexión y otra.",
        "tools": [
          "Protoboard",
          "Cables puente",
          "LEDs"
        ]
      },
      {
        "id": "mod-2-3",
        "index": 3,
        "title": "Módulo 3 · Introducción a Arduino y programación C++",
        "objective": "escribir y subir tu primer programa que controle un pin digital.",
        "concepts": "setup(), loop(), pinMode(), digitalWrite(), delay().",
        "challenge": "programa un LED que parpadee con un patrón de dos tiempos distintos (corto-largo).",
        "criterion": "el patrón se repite estable y puedes cambiar los tiempos editando el código.",
        "tools": [
          "Placa Arduino",
          "IDE de Arduino",
          "Cable USB"
        ]
      },
      {
        "id": "mod-2-4",
        "index": 4,
        "title": "Módulo 4 · Lectura de entradas y sensores",
        "objective": "hacer que el programa tome decisiones según lo que mide un sensor.",
        "concepts": "digitalRead(), analogRead(), condicionales if-else.",
        "challenge": "lee un sensor (luz, temperatura o un botón) y enciende un LED solo cuando el valor cruce un umbral que tú definas.",
        "criterion": "el LED responde al sensor en tiempo real y el umbral se puede ajustar en una sola línea.",
        "tools": [
          "Sensor analógico o botón",
          "Placa Arduino",
          "Protoboard"
        ]
      }
    ],
    "skills": [
      "Arduino",
      "Protoboard",
      "Circuitos",
      "Sensores",
      "C++ / IDE"
    ],
    "image": "images/routes/ruta-2-proyecto-electronico.webp"
  },
  {
    "id": "ruta-3",
    "number": 3,
    "numLabel": "Ruta 3",
    "title": "Mi Primer Producto con Corte Láser",
    "description": "Domina el diseño vectorial y los parámetros de máquina para fabricar objetos de madera y acrílico.",
    "category": "Corte y Grabado Láser",
    "categorySlug": "corte-laser",
    "level": "Principiante",
    "duration": "~6 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "ninguno; obligatorio leer la guía de corte láser y la sección de seguridad antes de cortar",
    "order": "módulos 1 → 3, en secuencia",
    "objectives": [
      "Operar el flujo del láser con seguridad: material autorizado, extracción y supervisión.",
      "Preparar archivos vectoriales listos para cortar, sin líneas duplicadas.",
      "Diseñar uniones a presión compensando el kerf del corte."
    ],
    "skillsAcquired": [
      "Pasar de un dibujo vectorial a un producto físico de madera o acrílico que se ensambla a presión, sin pegamento."
    ],
    "readings": [
      "La guía «Corte y grabado láser en MDF y acrílico» de este portal (sección Guías).",
      "Boxes.py: generador de cajas con ensambles para láser (sección Recursos).",
      "Inkscape: editor vectorial gratuito usado en el espacio (sección Recursos)."
    ],
    "finalProject": {
      "description": "Un producto de madera o acrílico cortado en láser, diseñado por ti con al menos una unión a presión: por ejemplo, una caja, un soporte o una lámpara sencilla.",
      "rubric": [
        "<b>Archivo:</b> vector en mm, trazo de corte correcto y sin duplicados.",
        "<b>Corte:</b> limpio, sin quemaduras graves ni piezas incompletas.",
        "<b>Ensamble:</b> las piezas encajan a presión y el producto se sostiene solo.",
        "<b>Seguridad:</b> material autorizado y proceso supervisado de principio a fin."
      ]
    },
    "modules": [
      {
        "id": "mod-3-1",
        "index": 1,
        "title": "Módulo 1 · El rayo láser y las normas de seguridad en el taller",
        "objective": "conocer cómo corta el láser CO2 y qué reglas hacen seguro el trabajo.",
        "concepts": "láser CO2, extracción de humos, materiales prohibidos como PVC, asistencia de aire.",
        "challenge": "de una lista de 6 materiales, clasifica cuáles se pueden cortar y cuáles están prohibidos, justificando cada uno.",
        "criterion": "aciertas los 6 y explicas por qué el PVC es peligroso.",
        "tools": [
          "Cortadora láser CO2",
          "Extractor de humos",
          "Lentes de seguridad"
        ]
      },
      {
        "id": "mod-3-2",
        "index": 2,
        "title": "Módulo 2 · Diseño vectorial con Inkscape",
        "objective": "crear un archivo SVG con trazos de corte y áreas de grabado bien diferenciados.",
        "concepts": "trazados SVG, relleno vs trazo, unión, diferencia, grosor de línea de corte 0.01 mm.",
        "challenge": "diseña una placa con tu nombre grabado y el contorno listo para cortar, usando unión y diferencia.",
        "criterion": "el archivo está en milímetros, sin líneas duplicadas, y el personal del espacio lo valida sin correcciones.",
        "tools": [
          "Inkscape",
          "Computadora del espacio"
        ]
      },
      {
        "id": "mod-3-3",
        "index": 3,
        "title": "Módulo 3 · Uniones a presión y compensación de kerf",
        "objective": "diseñar piezas que encajen entre sí descontando el material que el láser se «come».",
        "concepts": "kerf, uniones finger joint, ensamble T-slot.",
        "challenge": "corta una caja de prueba pequeña con finger joint y ajusta el diseño según cómo encajó.",
        "criterion": "la caja se sostiene armada sin pegamento y sin forzar las piezas.",
        "tools": [
          "MDF o acrílico de 3 mm",
          "Calibrador",
          "Boxes.py (generador de cajas)"
        ]
      }
    ],
    "skills": [
      "Diseño Vectorial",
      "Corte Láser",
      "Inkscape",
      "Kerf",
      "Madera & Acrílico"
    ],
    "image": "images/routes/ruta-3-corte-laser.webp"
  },
  {
    "id": "ruta-4",
    "number": 4,
    "numLabel": "Ruta 4",
    "title": "Mi Primer Robot",
    "description": "Integra motores, sensores y lógica de navegación para dar vida a un vehículo robótico móvil.",
    "category": "Robótica & Electrónica",
    "categorySlug": "robotica",
    "level": "Principiante",
    "duration": "~12 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "Ruta 2 completa (Arduino, sensores y condicionales)",
    "order": "módulos 1 → 3, en secuencia",
    "objectives": [
      "Entender cómo se mueve un robot de tracción diferencial y qué lo hace estable.",
      "Controlar velocidad y sentido de motores DC de forma segura para la electrónica.",
      "Programar una conducta de evasión a partir de mediciones de distancia."
    ],
    "skillsAcquired": [
      "Integrar mecánica, electrónica y código en un vehículo que se desplaza y decide su rumbo según lo que «ve» su sensor."
    ],
    "readings": [
      "Repaso de la Ruta 2: entradas, sensores y condicionales (esta misma sección).",
      "Adafruit Learning System: guías de motores y sensores (sección Recursos).",
      "Si diseñas piezas del chasis, combina con la Ruta 1 (impresión 3D) o la Ruta 3 (láser)."
    ],
    "finalProject": {
      "description": "Un vehículo robótico móvil que evada obstáculos: avanza solo, detecta lo que tiene enfrente y cambia de dirección sin que lo toques.",
      "rubric": [
        "<b>Movimiento:</b> avanza, gira y retrocede con control, sin desviarse solo.",
        "<b>Percepción:</b> detecta obstáculos a una distancia definida y consistente.",
        "<b>Conducta:</b> evade 8 de 10 obstáculos en una pista de prueba.",
        "<b>Construcción:</b> cableado ordenado y batería segura; nada suelto."
      ]
    },
    "modules": [
      {
        "id": "mod-4-1",
        "index": 1,
        "title": "Módulo 1 · Mecánica de robots y chasis diferencial",
        "objective": "armar un chasis que avance derecho y gire sobre su propio eje.",
        "concepts": "cinemática diferencial, reducción de engranes, centro de masa.",
        "challenge": "monta el chasis con la batería en distintas posiciones y compara la estabilidad al girar.",
        "criterion": "eliges la posición con el centro de masa bajo y centrado, y el robot gira sin volcarse.",
        "tools": [
          "Chasis y ruedas",
          "Motorreductores",
          "Desarmadores"
        ]
      },
      {
        "id": "mod-4-2",
        "index": 2,
        "title": "Módulo 2 · Control de motores con puente H",
        "objective": "mover cada motor hacia adelante, atrás y a distintas velocidades desde el código.",
        "concepts": "puente H, señales PWM, control de potencia, consumo de corriente.",
        "challenge": "programa las cuatro maniobras básicas: avanzar, retroceder, girar a la izquierda y a la derecha.",
        "criterion": "las 4 maniobras responden al comando correcto y ningún componente se calienta al tacto.",
        "tools": [
          "Puente H",
          "Placa Arduino",
          "Baterías",
          "Multímetro"
        ]
      },
      {
        "id": "mod-4-3",
        "index": 3,
        "title": "Módulo 3 · Percepción con sensores y evasión",
        "objective": "medir distancia con ultrasonido y convertir la medición en decisiones de movimiento.",
        "concepts": "eco, tiempo de vuelo, cálculo de distancia d = v·t/2.",
        "challenge": "calibra el sensor contra una regla a 10, 20 y 30 cm y anota el error de cada medición.",
        "criterion": "el error es menor a 2 cm en las tres distancias y tu código usa ese dato para detenerse o girar.",
        "tools": [
          "Sensor ultrasónico",
          "Regla",
          "Placa Arduino"
        ]
      }
    ],
    "skills": [
      "Robótica Móvil",
      "Motores DC",
      "Ultrasonido",
      "Control Autónomo",
      "Chasis Maker"
    ],
    "image": "images/routes/ruta-4-primer-robot.webp"
  },
  {
    "id": "ruta-5",
    "number": 5,
    "numLabel": "Ruta 5",
    "title": "Mi Primer Video Maker",
    "description": "Documenta audiovisualmente tus creaciones tecnológicas para inspirar y compartir con la comunidad.",
    "category": "Medios & Contenido",
    "categorySlug": "audiovisual",
    "level": "Principiante",
    "duration": "~8 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "un celular con cámara y un proyecto maker que documentar (sirve el de cualquier ruta)",
    "order": "módulos 1 → 3, en secuencia",
    "objectives": [
      "Grabar imágenes claras y estables controlando luz y encuadre con el celular.",
      "Captar audio limpio y con nivel correcto.",
      "Montar una historia corta con ritmo, en un editor profesional gratuito."
    ],
    "skillsAcquired": [
      "Producir un video corto completo —grabación, sonido y edición— que documente un proyecto maker de principio a fin."
    ],
    "readings": [
      "Los proyectos de la sección «Proyectos para practicar» de este portal son material ideal para documentar.",
      "Instructables: proyectos paso a paso para practicar el formato «antes, proceso, resultado» (sección Recursos)."
    ],
    "finalProject": {
      "description": "Un video corto (1 a 3 minutos) documentando una creación maker: qué es, cómo se hizo y el resultado funcionando.",
      "rubric": [
        "<b>Imagen:</b> tomas estables, bien iluminadas y con al menos un plano de detalle.",
        "<b>Audio:</b> voz o ambiente claro, dentro del rango −12 dB a −6 dB.",
        "<b>Montaje:</b> inicio que engancha, proceso ordenado y cierre con el resultado.",
        "<b>Historia:</b> alguien que no conoce el proyecto entiende qué es al terminar el video."
      ]
    },
    "modules": [
      {
        "id": "mod-5-1",
        "index": 1,
        "title": "Módulo 1 · Iluminación y encuadre con celular",
        "objective": "lograr tomas nítidas y bien expuestas sin equipo profesional.",
        "concepts": "temperatura de color, balance de blancos, planos de detalle macro.",
        "challenge": "graba el mismo objeto con tres iluminaciones distintas y elige la mejor justificando tu elección.",
        "criterion": "en la toma elegida el objeto se ve nítido, sin contraluz y con colores fieles.",
        "tools": [
          "Celular",
          "Tripié o apoyo fijo",
          "Luz de ventana o lámpara"
        ]
      },
      {
        "id": "mod-5-2",
        "index": 2,
        "title": "Módulo 2 · Grabación de audio nítido",
        "objective": "registrar voz clara, sin eco ni saturación.",
        "concepts": "micrófono de solapa, niveles en decibelios −12 dB a −6 dB, acústica del espacio.",
        "challenge": "graba la misma frase a tres distancias del micrófono y compara los niveles.",
        "criterion": "tu mejor toma se mantiene entre −12 dB y −6 dB, sin picos en rojo ni ruido de fondo evidente.",
        "tools": [
          "Micrófono de solapa",
          "Celular",
          "Audífonos para monitorear"
        ]
      },
      {
        "id": "mod-5-3",
        "index": 3,
        "title": "Módulo 3 · Montaje en DaVinci Resolve",
        "objective": "editar un video con cortes limpios y color consistente.",
        "concepts": "corte sobre acción, J-cut / L-cut, corrección de color básica.",
        "challenge": "monta una secuencia de 30 segundos usando al menos un J-cut o un L-cut.",
        "criterion": "la transición entre clips se siente continua y ningún corte deja silencios o saltos accidentales.",
        "tools": [
          "DaVinci Resolve",
          "Computadora del espacio"
        ]
      }
    ],
    "skills": [
      "Producción Audiovisual",
      "Iluminación",
      "Micrófono",
      "Guion",
      "Edición de Video"
    ],
    "image": "images/routes/ruta-5-video-maker.webp"
  },
  {
    "id": "ruta-6",
    "number": 6,
    "numLabel": "Ruta 6",
    "title": "Mi Primera Experiencia Inmersiva (WebXR)",
    "description": "Crea mundos virtuales y experiencias de realidad aumentada en el navegador usando código web abierto.",
    "category": "Inmersivo & IA",
    "categorySlug": "inmersivo-ai",
    "level": "Intermedio",
    "duration": "~10 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "Ruta 8 (HTML y JavaScript) o conocimientos equivalentes",
    "order": "es la última del camino recomendado; módulos 1 → 3",
    "objectives": [
      "Comprender cómo se construye una escena 3D en el navegador y cómo se dibuja cada cuadro.",
      "Cargar modelos 3D reales en una escena, cuidando su peso y rendimiento.",
      "Publicar una experiencia de realidad aumentada que funcione en un celular."
    ],
    "skillsAcquired": [
      "Crear y compartir una experiencia WebXR que cualquiera abre desde un enlace, sin instalar aplicaciones."
    ],
    "readings": [
      "Repaso de la Ruta 8: JavaScript y manipulación del DOM (esta misma sección).",
      "Los modelos que imprimiste en la Ruta 1 son candidatos ideales para digitalizar y mostrar en AR."
    ],
    "finalProject": {
      "description": "Una experiencia WebXR en el navegador: una escena 3D navegable o una experiencia AR, accesible desde un enlace y probada en un celular real.",
      "rubric": [
        "<b>Funciona:</b> abre desde el enlace en un celular, sin errores visibles.",
        "<b>Escena:</b> al menos un modelo GLTF propio o adaptado, bien iluminado.",
        "<b>Interacción:</b> el usuario puede mirar, moverse o colocar objetos según el modo elegido.",
        "<b>Rendimiento:</b> se mantiene fluida; los archivos pesados están optimizados."
      ]
    },
    "modules": [
      {
        "id": "mod-6-1",
        "index": 1,
        "title": "Módulo 1 · Introducción a WebGL y Three.js",
        "objective": "montar tu primera escena 3D interactiva en una página web.",
        "concepts": "escena, cámara perspectiva, mallas (geometría + material), render loop.",
        "challenge": "crea una escena con tres objetos de colores distintos y haz que uno rote en el render loop.",
        "criterion": "la escena se ve correctamente al redimensionar la ventana y la animación es fluida.",
        "tools": [
          "Three.js",
          "Editor de código",
          "Navegador"
        ]
      },
      {
        "id": "mod-6-2",
        "index": 2,
        "title": "Módulo 2 · Carga de modelos 3D GLTF",
        "objective": "sustituir las figuras básicas por modelos reales sin matar el rendimiento.",
        "concepts": "formato GLTF/GLB, optimización de polígonos, materiales PBR.",
        "challenge": "carga un modelo GLB en tu escena, ajústale escala e iluminación hasta que se vea natural.",
        "criterion": "el modelo se muestra con sus materiales correctos y la escena mantiene buena fluidez en el celular.",
        "tools": [
          "Modelos GLTF/GLB",
          "Three.js",
          "Modelos de Printables o MakerWorld como referencia"
        ]
      },
      {
        "id": "mod-6-3",
        "index": 3,
        "title": "Módulo 3 · Realidad aumentada en el celular con A-Frame",
        "objective": "colocar un objeto virtual sobre el mundo real usando la cámara del celular.",
        "concepts": "WebXR Device API, hit-testing espacial, anclas AR.",
        "challenge": "haz que un objeto aparezca sobre una mesa al tocar la pantalla y que se quede fijo al moverte.",
        "criterion": "el objeto se ancla sin «nadar» sobre la superficie en 3 colocaciones seguidas.",
        "tools": [
          "A-Frame",
          "Celular compatible con WebXR",
          "Navegador del celular"
        ]
      }
    ],
    "skills": [
      "WebXR",
      "Three.js / A-Frame",
      "Escenas 3D",
      "Realidad Virtual",
      "Interacción Web"
    ],
    "image": "images/routes/ruta-6-webxr-inmersivo.webp"
  },
  {
    "id": "ruta-7",
    "number": 7,
    "numLabel": "Ruta 7",
    "title": "Mi Primer Proyecto con Inteligencia Artificial",
    "description": "Aprende cómo funciona el aprendizaje automático y entrena modelos para interactuar con el mundo físico.",
    "category": "Inmersivo & IA",
    "categorySlug": "inmersivo-ai",
    "level": "Principiante",
    "duration": "~8 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "ninguno; si quieres conectar tu modelo a un circuito, haz antes la Ruta 2",
    "order": "módulos 1 → 3, en secuencia",
    "objectives": [
      "Explicar con tus palabras cómo «aprende» un modelo a partir de ejemplos.",
      "Entrenar un clasificador visual y evaluar si funciona o solo memorizó.",
      "Conectar las predicciones de un modelo a una página web o a un circuito."
    ],
    "skillsAcquired": [
      "Crear un modelo de IA entrenado por ti, medir su desempeño y usarlo para provocar una acción real en la web o en hardware."
    ],
    "readings": [
      "Repaso de la Ruta 2 si vas a conectar el modelo a un circuito (esta misma sección).",
      "Repaso de la Ruta 8 si vas a publicar tu modelo en una página web (esta misma sección)."
    ],
    "finalProject": {
      "description": "Un modelo entrenado que interactúe con el mundo físico o web: por ejemplo, reconocer gestos u objetos y responder con una acción visible o un circuito.",
      "rubric": [
        "<b>Datos:</b> clases equilibradas, con ejemplos variados y suficientes.",
        "<b>Desempeño:</b> acierta al menos 4 de 5 casos nuevos, no solo los de entrenamiento.",
        "<b>Integración:</b> la predicción provoca una acción real y repetible.",
        "<b>Ética:</b> puedes explicar un posible sesgo de tu modelo y cómo lo redujiste."
      ]
    },
    "modules": [
      {
        "id": "mod-7-1",
        "index": 1,
        "title": "Módulo 1 · ¿Qué es y cómo aprende una inteligencia artificial?",
        "objective": "distinguir un programa de reglas de un modelo que aprende de datos.",
        "concepts": "aprendizaje supervisado, datos de entrenamiento, sesgo y ética.",
        "challenge": "piensa un clasificador de «objetos del taller» y lista qué ejemplos necesitaría y qué sesgo podría tener.",
        "criterion": "nombras al menos 3 clases, 10 ejemplos por clase y un riesgo de sesgo concreto.",
        "tools": [
          "Cuaderno o documento para tu diseño",
          "Cámara del celular"
        ]
      },
      {
        "id": "mod-7-2",
        "index": 2,
        "title": "Módulo 2 · Entrenamiento visual con Teachable Machine",
        "objective": "entrenar un modelo que reconozca imágenes y comprobar su calidad con datos nuevos.",
        "concepts": "épocas, tasa de aprendizaje, matriz de confusión.",
        "challenge": "entrena un clasificador de 3 clases y pruébalo con 5 imágenes que no usaste al entrenar.",
        "criterion": "acierta al menos 4 de 5 y sabes señalar en la matriz de confusión qué clases se confunden.",
        "tools": [
          "Teachable Machine",
          "Cámara web o del celular",
          "Navegador"
        ]
      },
      {
        "id": "mod-7-3",
        "index": 3,
        "title": "Módulo 3 · Integración con hardware o web",
        "objective": "hacer que las predicciones del modelo produzcan una acción fuera de la herramienta de entrenamiento.",
        "concepts": "TensorFlow.js, inferencia en el cliente, comunicación serial.",
        "challenge": "conecta tu modelo a una página sencilla que reaccione a cada clase (un texto, un color o un sonido) o a un Arduino por serial.",
        "criterion": "cada clase provoca su acción correcta 4 de 5 veces, en vivo.",
        "tools": [
          "TensorFlow.js",
          "Navegador",
          "Arduino (opcional, vía serial)"
        ]
      }
    ],
    "skills": [
      "Machine Learning",
      "Visión Artificial",
      "Teachable Machine",
      "TensorFlow.js",
      "Clasificación"
    ],
    "image": "images/routes/ruta-7-inteligencia-artificial.webp"
  },
  {
    "id": "ruta-8",
    "number": 8,
    "numLabel": "Ruta 8",
    "title": "Mi Primer Sitio Web Maker",
    "description": "Aprende los pilares de la web abierta (HTML, CSS y JavaScript) para publicar tu portafolio de proyectos.",
    "category": "Diseño Digital & Web",
    "categorySlug": "diseno-web",
    "level": "Principiante",
    "duration": "~10 hrs",
    "modulesCount": "3 módulos",
    "prerequisites": "ninguno; es la base recomendada antes de la Ruta 6 (WebXR)",
    "order": "módulos 1 → 3, en secuencia",
    "objectives": [
      "Estructurar páginas con HTML semántico y accesible.",
      "Dar estilo y adaptar el diseño a pantallas de celular y computadora.",
      "Agregar interactividad con JavaScript y publicar el sitio en internet."
    ],
    "skillsAcquired": [
      "Construir y publicar tu propio portafolio maker en una dirección web real, listo para compartir y seguir creciendo."
    ],
    "readings": [
      "Este mismo portal es un ejemplo real: inspecciona su código con las herramientas de desarrollador de tu navegador.",
      "Continúa con la Ruta 6 (WebXR) cuando tu sitio esté publicado: reutilizarás HTML y JavaScript."
    ],
    "finalProject": {
      "description": "Tu portafolio maker publicado en GitHub Pages: con tus proyectos, fotos, descripción de cada uno y al menos una interacción hecha por ti.",
      "rubric": [
        "<b>Estructura:</b> HTML semántico, encabezados en orden e imágenes con alt.",
        "<b>Diseño:</b> se ve bien en celular y computadora, sin scroll horizontal.",
        "<b>Interacción:</b> al menos un elemento responde al usuario con JavaScript.",
        "<b>Publicación:</b> el sitio abre desde su dirección pública y los enlaces funcionan."
      ]
    },
    "modules": [
      {
        "id": "mod-8-1",
        "index": 1,
        "title": "Módulo 1 · Estructura con HTML5 semántico",
        "objective": "construir la estructura de una página que navegadores y lectores de pantalla entiendan.",
        "concepts": "header, main, section, article, nav, footer, atributos alt.",
        "challenge": "maqueta la página de uno de tus proyectos usando solo etiquetas semánticas y texto alternativo en cada imagen.",
        "criterion": "la página tiene un solo h1, el orden de encabezados es lógico y ninguna imagen queda sin alt.",
        "tools": [
          "Editor de código",
          "Navegador"
        ]
      },
      {
        "id": "mod-8-2",
        "index": 2,
        "title": "Módulo 2 · Estilos y diseño con CSS moderno",
        "objective": "lograr un diseño limpio que se adapte a cualquier pantalla.",
        "concepts": "box model, Flexbox, CSS Grid, Media Queries para móviles.",
        "challenge": "crea una galería de tus proyectos en Grid que pase de 3 columnas en computadora a 1 en celular.",
        "criterion": "no hay scroll horizontal en el celular y el texto se lee sin zoom.",
        "tools": [
          "Editor de código",
          "Herramientas de desarrollador del navegador"
        ]
      },
      {
        "id": "mod-8-3",
        "index": 3,
        "title": "Módulo 3 · Interactividad con JavaScript y publicación en GitHub Pages",
        "objective": "hacer que la página responda al usuario y dejarla publicada en internet.",
        "concepts": "Event Listeners, DOM manipulation, Git, GitHub Pages.",
        "challenge": "agrega un botón que filtre tu galería por tipo de proyecto y publica el sitio.",
        "criterion": "el filtro funciona sin recargar la página y el sitio abre desde su dirección de GitHub Pages.",
        "tools": [
          "Git",
          "Cuenta de GitHub",
          "GitHub Pages"
        ]
      }
    ],
    "skills": [
      "HTML5 & CSS3",
      "JavaScript",
      "GitHub Pages",
      "Portafolio Maker",
      "Responsive Web"
    ],
    "image": "images/routes/ruta-8-sitio-web-maker.webp"
  }
];
