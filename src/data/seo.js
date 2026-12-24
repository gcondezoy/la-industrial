// Textos SEO por línea de producto, escritos a partir de las búsquedas reales
// de Search Console (sept-dic 2026). La clave es el id de projects.js.
//   h1: título visible de la página · title/description: lo que muestra Google
//   intro: párrafos extra · faqs: [pregunta, respuesta] · related: líneas afines

const PRECIO = 'Depende de las medidas del chasis, los materiales y los acabados que elijas, por eso cotizamos cada unidad por separado. Escríbenos por WhatsApp al 932 528 794 con la marca y el modelo de tu camión.';
const MARCAS = 'Sí. Trabajamos con todas las marcas de camiones, entre ellas Hino, Hyundai, Isuzu, JAC, JMC, Mercedes-Benz, Volkswagen y Volvo. La carrocería se fabrica según las medidas de tu chasis.';

export const lineSeo = {
  'carroceria-madera': {
    h1: 'Carrocerías de Madera para Camiones',
    title: 'Carrocerías de Madera para Camión: Modelos y Diseños | Lima',
    description: 'Mira modelos, colores y diseños de carrocerías de madera para camión hechas en nuestro taller de Lima. A medida de tu chasis. Cotiza por WhatsApp.',
    intro: [
      'En esta galería encontrarás modelos de carrocerías de madera fabricados en nuestro taller de Puente Piedra, Lima: con canastilla, con forro de panagra, con madera expuesta y con aerografía personalizada. Puedes elegir uno como base y adaptarlo a tu camión.',
      'El color y el diseño del pintado los decides tú: desde un acabado de un solo color o bicolor hasta dibujos artísticos como caballos o el ave fénix.'
    ],
    faqs: [
      ['¿Qué modelos de carrocerías de madera fabrican?', 'Fabricamos carrocerías de madera con canastilla, con forro de panagra, con madera expuesta y con aerografía artística, tanto para camiones como para unidades ligeras.'],
      ['¿Puedo elegir los colores y el diseño del pintado?', 'Sí. Puedes pedir un solo color, un acabado bicolor o una aerografía personalizada con el dibujo que prefieras.'],
      ['¿Cuánto cuesta una carrocería de madera para camión?', PRECIO],
      ['¿Hacen carrocerías de madera para mi marca de camión?', MARCAS]
    ],
    related: ['baranda-telera', 'barandas-metalicas', 'furgones']
  },
  'baranda-telera': {
    h1: 'Baranda de Madera Telera con Panagra',
    title: 'Baranda de Madera Telera para Camión en Lima | La Industrial',
    description: 'Barandas telera de madera con forro de panagra para carga general. Fabricadas a medida de tu camión en Puente Piedra, Lima. Mira los modelos.',
    intro: ['La baranda telera combina una estructura metálica resistente con madera y forro de panagra. Es una opción práctica para transportar carga general, con pintura de poliuretano de un color o bicolor.'],
    faqs: [
      ['¿Qué diferencia hay entre una baranda telera con panagra y una sin panagra?', 'La que lleva panagra tiene la baranda forrada con plancha metálica por fuera. La que no lleva deja la estructura a la vista. Fabricamos ambas.'],
      ['¿Cuánto cuesta una baranda de madera para camión?', PRECIO],
      ['¿La fabrican para mi marca de camión?', MARCAS]
    ],
    related: ['carroceria-madera', 'barandas-metalicas', 'plataformas']
  },
  'barandas-metalicas': {
    h1: 'Carrocería Baranda Metálica Semi Acanalada',
    title: 'Carrocería Baranda Metálica para Camión en Lima | La Industrial',
    description: 'Barandas metálicas para camión: fijas o rebatibles, con canastilla y piso estriado. Fabricación a medida en Lima. Mira modelos y cotiza.',
    intro: ['Fabricamos carrocerías tipo baranda totalmente metálicas, rígidas y pensadas para trabajo pesado. Puedes pedirlas con compuertas fijas o rebatibles y con o sin canastilla, para camiones y también para utilitarios.'],
    faqs: [
      ['¿La baranda puede ser fija o rebatible?', 'Sí, el sistema de compuertas se fabrica fijo o rebatible según lo que necesites cargar.'],
      ['¿Qué conviene más, baranda metálica o de madera?', 'La metálica es una estructura rígida, completamente de acero, orientada a carga pesada. La de madera ofrece un acabado tradicional con más opciones de diseño y pintado. Cuéntanos qué transportas y te asesoramos.'],
      ['¿Cuánto cuesta una baranda metálica para camión?', PRECIO]
    ],
    related: ['baranda-telera', 'carroceria-madera', 'plataformas']
  },
  volquetes: {
    h1: 'Tolvas de Volquete y Volteo',
    title: 'Tolvas de Volquete: Fabricación y Modificación | Lima, Perú',
    description: 'Fabricamos y modificamos tolvas de volquete para camiones de 2 y 3 ejes, para construcción y minería. Mira fotos y videos de trabajos reales. Cotiza.',
    intro: ['Fabricamos tolvas para volquetes nuevas y también modificamos unidades que ya están trabajando, por ejemplo cambiando el sistema de la compuerta posterior. Más abajo puedes ver un trabajo real de nuestro taller, con fotos y videos.'],
    faqs: [
      ['¿Modifican la tolva de un volquete que ya tengo?', 'Sí. Un ejemplo es el volquete de 17 m³ al que le instalamos una puerta posterior basculante a dos hojas. Puedes ver las fotos y los videos en esta misma página.'],
      ['¿Qué partes tiene una tolva de volquete?', 'Las principales son la caja o tolva de acero, el cilindro hidráulico telescópico que la levanta, la visera que protege la cabina y la compuerta posterior por donde sale el material.'],
      ['¿Cuánto cuesta una tolva de volquete?', PRECIO]
    ],
    related: ['plataformas', 'cisterna', 'barandas-metalicas']
  },
  furgones: {
    h1: 'Furgones para Camiones',
    title: 'Fabricación de Furgones para Camiones en Lima | La Industrial',
    description: 'Furgones metálicos a medida para camión: cerrados, con rampa elevadora o puertas laterales. Fabricados en Puente Piedra, Lima. Mira los modelos.',
    intro: [
      'Fabricamos carrocerías tipo furgón para reparto urbano y transporte interprovincial. Protegen la mercadería de la lluvia, el polvo y los robos.',
      'Puedes pedir tu furgón con rampa elevadora hidráulica para cargar sin esfuerzo, con puertas laterales corredizas o batientes, y con cortaviento sobre la cabina.'
    ],
    faqs: [
      ['¿Qué tipos de furgones fabrican?', 'Furgones cerrados metálicos, con rampa elevadora hidráulica, tipo ala de gaviota, frigoríficos y para transporte de aves.'],
      ['¿Pueden ponerle rampa elevadora a mi furgón?', 'Fabricamos furgones con rampa elevadora hidráulica. Si ya tienes el furgón, envíanos fotos por WhatsApp y evaluamos la instalación.'],
      ['¿Cuánto cuesta un furgón para camión?', PRECIO],
      ['¿Fabrican para mi marca de camión?', MARCAS]
    ],
    related: ['ala-gaviota', 'furgones-refrigerados', 'furgon-pollero', 'deflectores']
  },
  'furgon-pollero': {
    h1: 'Furgón Pollero para Transporte de Aves',
    title: 'Furgón Pollero para Transporte de Aves en Lima | La Industrial',
    description: 'Carrocerías polleras ventiladas para jabas de aves vivas, sobre camión o semirremolque. Fabricación a medida en Puente Piedra, Lima. Cotiza.',
    intro: ['El furgón pollero permite que el aire circule entre las jabas durante todo el viaje, mientras el techo sellado protege a las aves del sol. Lo fabricamos sobre chasis de camión y sobre semirremolque.'],
    faqs: [
      ['¿Se puede hacer según la cantidad de jabas que transporto?', 'Sí. La estructura interna se diseña según el tamaño de tus jabas y las medidas del chasis.'],
      ['¿Cuánto cuesta un furgón pollero?', PRECIO]
    ],
    related: ['furgones', 'barandas-metalicas', 'furgones-refrigerados']
  },
  'furgones-refrigerados': {
    h1: 'Furgón Frigorífico e Isotérmico',
    title: 'Furgón Frigorífico e Isotérmico para Camión | Lima, Perú',
    description: 'Furgones con aislamiento de poliuretano y fibra de vidrio para alimentos, carnes, lácteos y medicinas. Fabricados a medida en Lima. Cotiza.',
    intro: ['Fabricamos la cámara aislada para camiones que transportan productos de cadena de frío. La estructura queda reforzada y lista para instalar el equipo de frío.'],
    faqs: [
      ['¿Qué diferencia hay entre un furgón isotérmico y uno frigorífico?', 'El isotérmico tiene paredes aisladas que ayudan a conservar la temperatura. El frigorífico suma a ese aislamiento un equipo que genera frío.'],
      ['¿Qué productos se pueden transportar?', 'Carnes, lácteos, medicinas y otros productos perecederos que necesitan mantener la temperatura.'],
      ['¿Cuánto cuesta un furgón frigorífico?', PRECIO]
    ],
    related: ['furgones', 'ala-gaviota', 'furgon-pollero']
  },
  'ala-gaviota': {
    h1: 'Furgón Ala de Gaviota',
    title: 'Furgón Ala de Gaviota para Camión en Lima | La Industrial',
    description: 'Furgones con apertura lateral hidráulica tipo ala de gaviota para cargar y descargar más rápido. Fabricación a medida en Lima. Cotiza.',
    intro: ['En un furgón ala de gaviota los laterales se levantan por completo, así un montacargas puede trabajar por ambos lados. Es muy útil para carga paletizada y operaciones con muchas entregas.'],
    faqs: [
      ['¿Para qué sirve un furgón ala de gaviota?', 'Para cargar y descargar por los costados en lugar de hacerlo solo por la puerta posterior, lo que reduce el tiempo de cada maniobra.'],
      ['¿Cuánto cuesta un furgón ala de gaviota?', PRECIO]
    ],
    related: ['furgones', 'furgones-refrigerados', 'plataformas']
  },
  cisterna: {
    h1: 'Cisternas para Camiones: Agua y Combustible',
    title: 'Cisternas para Camión: Agua y Combustible | Lima, Perú',
    description: 'Fabricamos cisternas para agua y combustible, sobre camión o semirremolque, con rompeolas internos. A medida en Puente Piedra, Lima. Cotiza.',
    intro: ['Fabricamos cisternas para agua, combustible y otros fluidos industriales, montadas sobre camión o semirremolque, de forma cilíndrica o elíptica.'],
    faqs: [
      ['¿Para qué sirven los rompeolas de una cisterna?', 'Son divisiones internas que frenan el movimiento del líquido al acelerar, frenar o tomar curvas, y así el camión se mantiene estable.'],
      ['¿Cuánto cuesta una cisterna para camión?', PRECIO]
    ],
    related: ['volquetes', 'plataformas', 'furgones']
  },
  plataformas: {
    h1: 'Plataformas para Camiones y Portacontenedores',
    title: 'Plataformas para Camión y Portacontenedores | Lima, Perú',
    description: 'Fabricación de plataformas para camiones y semirremolques portacontenedores de 20 y 40 pies. Trabajo a medida en Puente Piedra, Lima. Cotiza.',
    intro: ['Las plataformas permiten llevar maquinaria, estructuras, contenedores y otra carga que no entra en una carrocería cerrada. Las fabricamos según el peso y las dimensiones de lo que transportas.'],
    faqs: [
      ['¿Fabrican plataformas para contenedores de 20 y 40 pies?', 'Sí, con pinzas de sujeción para asegurar contenedores marinos.'],
      ['¿Cuánto cuesta una plataforma para camión?', PRECIO]
    ],
    related: ['volquetes', 'barandas-metalicas', 'cisterna']
  },
  ambulancia: {
    h1: 'Conversión de Vehículos en Ambulancias',
    title: 'Conversión de Ambulancias en Lima, Perú | La Industrial',
    description: 'Convertimos furgonetas en ambulancias: revestimiento interior, sistema eléctrico, mobiliario y anclajes para camilla. Cotiza en Lima.',
    intro: ['Transformamos furgonetas y módulos sobre chasis en unidades de atención médica, tanto por dentro como por fuera.'],
    faqs: [
      ['¿Qué incluye la conversión de una ambulancia?', 'Incluye aislamiento y revestimiento interior de fácil limpieza, sistema eléctrico independiente, anclajes para camilla y mobiliario médico.'],
      ['¿Cuánto cuesta convertir un vehículo en ambulancia?', 'Depende del vehículo y del equipamiento que necesites. Escríbenos por WhatsApp al 932 528 794 con el modelo de tu unidad y preparamos una cotización.']
    ],
    related: ['furgones', 'furgones-refrigerados', 'deflectores']
  },
  deflectores: {
    h1: 'Cortavientos para Camiones',
    title: 'Cortavientos para Camiones en Fibra de Vidrio | Lima, Perú',
    description: 'Cortavientos y deflectores de fibra de vidrio a medida de tu cabina, con instalación y pintura al color del camión. Mira modelos y cotiza en Lima.',
    intro: ['El cortaviento, o deflector, se instala sobre la cabina y desvía el aire que choca contra el furgón o la carrocería. Así el camión encuentra menos resistencia en carretera.'],
    faqs: [
      ['¿Para qué sirve el cortaviento de un camión?', 'Para reducir la resistencia del aire en carretera, lo que ayuda a ahorrar combustible.'],
      ['¿Lo instalan y lo pintan?', 'Sí. Lo fabricamos según la forma de tu cabina, lo pintamos y lo instalamos con soportes metálicos en el techo.'],
      ['¿Cuánto cuesta un cortaviento para camión?', 'Depende del modelo de cabina y del acabado. Escríbenos por WhatsApp al 932 528 794 con la marca y el modelo de tu camión.']
    ],
    related: ['furgones', 'ala-gaviota', 'carroceria-madera']
  }
};

// "/baranda-madera-panagra-verde-isuzu.webp" -> "baranda madera panagra verde isuzu"
export const altFromFile = (src) =>
  src.split('/').pop()
    .replace(/\.\w+$/, '')
    .replace(/\s*\(\d+\)/, ' vista 2')
    .replace(/^olva/, 'tolva')
    .replace(/-/g, ' ');
