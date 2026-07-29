/**
 * Fuente unica de verdad del sitio.
 * TODO lo que hay aca fue extraido y verificado del sitio actual de Aberturas Zeta
 * (https://aberturaszeta.empretienda.com.ar) el 29/07/2026, salvo lo marcado con `verificar: true`,
 * que debe confirmarse con la empresa antes de publicar la version final.
 */

export const empresa = {
  nombre: 'Aberturas Zeta',
  nombreCorto: 'Zeta',
  email: 'aberturaszeta@gmail.com',
  telefono: '341 549-3327',
  telefonoLink: 'tel:+543415493327',
  whatsapp: '5493415493327',
  direccion: 'Bv. 27 de Febrero 3905',
  ciudad: 'Rosario',
  provincia: 'Santa Fe',
  cp: 'S2000',
  pais: 'AR',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bv.+27+de+Febrero+3905,+Rosario,+Santa+Fe',
  instagram: 'https://www.instagram.com/ABERTURASZETA',
  instagramHandle: '@aberturaszeta',
  facebook: 'https://www.facebook.com/fabian.zeta.18',
  tiendaActual: 'https://aberturaszeta.empretienda.com.ar/',
  // Texto institucional literal del sitio actual (se usa como base del copy, no se cita textual).
  textoOriginal:
    'En Aberturas Zeta trabajamos con materiales de excelente calidad y nuestros precios son los mas competitivos del mercado. Podemos ofrecerte cientos de productos estandar o fabricar integramente a medida de tus necesidades. Tenemos variedad de lineas, colores y vidrios. Realizamos colocaciones con personal altamente capacitado. Te ofrecemos atencion personalizada.',
};

/** Arma un link de WhatsApp con mensaje prellenado. */
export const wa = (texto) =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;

export const cta = {
  presupuestoGeneral: wa(
    'Hola Aberturas Zeta, quiero pedir un presupuesto. Les paso los datos:'
  ),
  asesoramiento: wa(
    'Hola Aberturas Zeta, necesito asesoramiento para elegir una abertura. ¿Me ayudan?'
  ),
  medida: wa(
    'Hola Aberturas Zeta, quiero consultar por una abertura fabricada a medida.'
  ),
  colocacion: wa(
    'Hola Aberturas Zeta, quiero consultar por el servicio de colocación.'
  ),
  medidas: wa(
    'Hola Aberturas Zeta, tengo dudas para tomar las medidas de mi abertura. ¿Me orientan?'
  ),
};

/**
 * Categorias reales del catalogo actual, con detalle tecnico tomado de las
 * descripciones de producto publicadas por la empresa.
 */
export const categorias = [
  {
    id: 'ventanas-corredizas',
    nombre: 'Ventanas corredizas',
    img: 'cat-ventanas-corredizas',
    ratio: 'wide',
    resumen: 'Corredizas de aluminio con el vidrio ya incluido.',
    detalle:
      'Se retiran armadas y con vidrio colocado. En stock hay medidas de 60×40 hasta 200×60 cm, más 100×80 y 120×80. Cualquier otra medida se fabrica.',
    specs: ['Vidrio incluido', 'De 60×40 a 200×60 cm', 'Otras medidas a pedido'],
    uso: 'La opción más pedida para dormitorios, cocinas y living.',
  },
  {
    id: 'mosquiteros',
    nombre: 'Mosquiteros',
    img: 'cat-mosquiteros',
    ratio: 'wide',
    resumen: 'Mosquitero corredizo de aluminio blanco, del tamaño de una hoja.',
    detalle:
      'Pensado para las ventanas de línea Herrero: ocupa exactamente una hoja de la ventana. Disponible en las mismas medidas que las corredizas.',
    specs: ['Aluminio blanco', 'Corredizo, una hoja', 'Línea Herrero'],
    uso: 'Para ventilar sin insectos, sin resignar el paso de aire.',
  },
  {
    id: 'rejas',
    nombre: 'Rejas para ventana',
    img: 'cat-rejas',
    ratio: 'wide',
    resumen: 'Reja de hierro del 12, medida por medida.',
    detalle:
      'Se fabrica en las mismas medidas del catálogo de corredizas, de 60×40 a 200×60 cm, para que entre justo en el vano.',
    specs: ['Hierro del 12', 'Mismas medidas que las ventanas'],
    uso: 'Seguridad en plantas bajas, patios y contrafrentes.',
  },
  {
    id: 'persianas-pvc',
    nombre: 'Persianas PVC',
    img: 'cat-persianas-pvc',
    ratio: 'wide',
    resumen: 'Persiana de PVC con eje, caja y enrollador.',
    detalle:
      'Importante: si tu ventana todavía no tiene las guías, hay que sumar el juego de guías de aluminio por donde desliza la persiana. Te lo aclaramos antes de cotizar.',
    specs: ['Incluye eje, caja y enrollador', 'Guías aparte si la ventana no las tiene'],
    uso: 'Oscurecer dormitorios y sumar aislación.',
    soloCotizacion: true,
  },
  {
    id: 'aireadores',
    nombre: 'Aireadores',
    img: 'cat-aireadores',
    ratio: 'wide',
    resumen: 'Vienen con reja, mosquitero y vidrio difuso incluidos.',
    detalle:
      'Cinco medidas de stock: 40×26, 40×36, 60×26, 60×36 y 80×26 cm. Llegan listos para colocar, sin comprar accesorios por separado.',
    specs: ['Reja + mosquitero + vidrio difuso', '5 medidas de stock'],
    uso: 'Ventilación permanente en baños, lavaderos y cocinas.',
  },
  {
    id: 'rajas-verticales',
    nombre: 'Rajas verticales',
    img: 'cat-rajas-verticales',
    ratio: 'tall',
    resumen: 'Aluminio blanco, vidrio transparente y cierre manual.',
    detalle:
      'De 20, 30, 40 y 50 cm de ancho por 100 cm de alto. También hacemos la reja vertical de hierro del 12 para la misma abertura.',
    specs: ['20 a 50 cm de ancho × 100 de alto', 'Reja vertical a juego'],
    uso: 'Luz y ventilación donde no entra una ventana común.',
  },
  {
    id: 'placas-interior',
    nombre: 'Placas de interior',
    img: 'cat-placas-interior',
    ratio: 'tall',
    resumen: 'Con marco de aluminio y cerradura metálica incluidos.',
    detalle:
      'En cedrillo o pino, de 70 y 80 cm, mano izquierda o derecha. Se define la mano según hacia dónde abre la puerta.',
    specs: ['Cedrillo o pino', '70 y 80 cm', 'Izquierda o derecha'],
    uso: 'Puertas internas de dormitorios y baños.',
  },
  {
    id: 'puertas-de-chapa',
    nombre: 'Puertas de chapa',
    img: 'cat-puertas-de-chapa',
    ratio: 'tall',
    resumen: 'Doble chapa electrozincada, inyectada en poliuretano.',
    detalle:
      'Estampada en un solo golpe, con base antióxido, burlete y cerradura. Los modelos reforzados suman apliques y barral exterior de acero inoxidable. Medida estándar 86×203 cm.',
    specs: ['Doble chapa electrozincada', 'Inyectada en poliuretano', 'Estándar 86×203 cm'],
    uso: 'Puerta de entrada con buen aislamiento y seguridad.',
  },
  {
    id: 'puertas-de-aluminio',
    nombre: 'Puertas de aluminio',
    img: 'cat-puertas-de-aluminio',
    ratio: 'tall',
    resumen: 'Aluminio blanco de 35 mm con revestimiento doble.',
    detalle:
      'Línea reforzada con cerradura incluida y distintas combinaciones de vidrio: repartido, vidrios laterales, visor o sin vidrio. Medida estándar 80×200 cm. También hay línea económica.',
    specs: ['Perfil de 35 mm, revestimiento doble', 'Estándar 80×200 cm', 'Reforzada o económica'],
    uso: 'Entradas, galerías y accesos de servicio.',
  },
  {
    id: 'puertas-reja',
    nombre: 'Puertas reja',
    img: 'cat-puertas-reja',
    ratio: 'tall',
    resumen: 'Barrotes de hierro del 12 y cerradura de seguridad.',
    detalle:
      'Con marco perimetral reforzado. Medidas finales 80×200 y 85×200 cm. Otras medidas se fabrican a pedido.',
    specs: ['Hierro del 12', 'Marco perimetral reforzado', 'Cerradura de seguridad'],
    uso: 'Primera barrera en la entrada de la casa.',
  },
  {
    id: 'linea-modena',
    nombre: 'Línea Modena, A30 y A40',
    img: 'cat-linea-modena',
    ratio: 'wide',
    resumen: 'Líneas superiores, vidrios especiales y aluminio en color.',
    detalle:
      'Fabricamos todas las líneas, con vidrios especiales y opciones de aluminio en color. Se cotiza según el proyecto.',
    specs: ['Todas las líneas', 'Vidrios especiales', 'Aluminio en color'],
    uso: 'Obra nueva, reformas y proyectos con requisitos técnicos.',
    soloCotizacion: true,
  },
];

/**
 * Tipos de abertura del cotizador. `w`/`h` son las medidas de arranque, tomadas
 * de las medidas estandar publicadas por la empresa; el usuario las edita.
 */
export const tiposCotizador = [
  { v: 'Ventana corrediza', preview: 'corrediza', w: 120, h: 60 },
  { v: 'Puerta de aluminio', preview: 'puerta-vidrio', w: 80, h: 200 },
  { v: 'Puerta de chapa', preview: 'puerta-ciega', w: 86, h: 203 },
  { v: 'Puerta reja', preview: 'reja-puerta', w: 85, h: 200 },
  { v: 'Puerta placa de interior', preview: 'puerta-ciega', w: 80, h: 200 },
  { v: 'Reja para ventana', preview: 'reja', w: 120, h: 60 },
  { v: 'Mosquitero', preview: 'mosquitero', w: 120, h: 60 },
  { v: 'Persiana PVC', preview: 'persiana', w: 120, h: 60 },
  { v: 'Raja vertical', preview: 'raja', w: 30, h: 100 },
  { v: 'Aireador', preview: 'aireador', w: 60, h: 36 },
  { v: 'Todavía no sé / necesito asesoramiento', preview: 'corrediza', w: 120, h: 60 },
];

/** Categoria del catalogo -> opcion del cotizador (para los enlaces "Cargar medidas"). */
export const categoriaATipo = {
  'ventanas-corredizas': 'Ventana corrediza',
  mosquiteros: 'Mosquitero',
  rejas: 'Reja para ventana',
  'persianas-pvc': 'Persiana PVC',
  aireadores: 'Aireador',
  'rajas-verticales': 'Raja vertical',
  'placas-interior': 'Puerta placa de interior',
  'puertas-de-chapa': 'Puerta de chapa',
  'puertas-de-aluminio': 'Puerta de aluminio',
  'puertas-reja': 'Puerta reja',
  'linea-modena': 'Todavía no sé / necesito asesoramiento',
};

export const galeria = [
  { img: 'g-corrediza', alt: 'Ventana corrediza de aluminio blanco con vidrio incluido', cap: 'Corrediza de aluminio', meta: 'Vidrio incluido' },
  { img: 'g-puerta-chapa', alt: 'Puerta de chapa doble electrozincada con postigo y apliques de acero', cap: 'Puerta de chapa', meta: '86×203 cm' },
  { img: 'g-puerta-aluminio', alt: 'Puerta de aluminio blanco con vidrio repartido', cap: 'Puerta de aluminio', meta: '80×200 cm' },
  { img: 'g-placa', alt: 'Puerta placa de interior con marco de aluminio', cap: 'Placa de interior', meta: '70 / 80 cm' },
  { img: 'g-aireador', alt: 'Aireador de aluminio con reja y mosquitero incorporados', cap: 'Aireador', meta: 'Con reja y mosquitero' },
  { img: 'g-puerta-reja', alt: 'Puerta reja de hierro del 12 con marco perimetral reforzado', cap: 'Puerta reja', meta: 'Hierro del 12' },
  { img: 'g-mosquitero', alt: 'Mosquitero corredizo de aluminio blanco', cap: 'Mosquitero', meta: 'Aluminio blanco' },
  { img: 'g-raja', alt: 'Raja vertical de aluminio blanco con vidrio transparente', cap: 'Raja vertical', meta: '20 a 50 cm' },
];

export const faqs = [
  {
    q: '¿Fabrican aberturas a medida?',
    a: 'Sí. Además de los cientos de productos estándar del catálogo, fabricamos íntegramente a medida. Trabajamos distintas líneas, colores y vidrios: contanos qué necesitás y lo resolvemos con vos.',
  },
  {
    q: '¿Hacen la colocación?',
    a: 'Sí, realizamos colocaciones con personal capacitado. Se cotiza aparte del producto, según el tipo de abertura y el trabajo que haya que hacer en el vano. Avisanos desde la consulta si querés incluirla.',
  },
  {
    q: '¿Cómo pido un presupuesto?',
    a: 'Completá el cotizador de esta página y se arma solo un mensaje ordenado de WhatsApp con todos los datos. También podés escribirnos directo al 341 549-3327 o pasar por el local.',
  },
  {
    q: '¿Qué medidas tengo que enviar?',
    a: 'El ancho y el alto del vano en centímetros, ancho primero. Si es una puerta, sumá hacia qué lado abre. Si no estás seguro, mandanos una foto: en la sección "Cómo tomar la medida" te explicamos paso a paso.',
  },
  {
    q: '¿Tienen productos estándar listos para llevar?',
    a: 'Sí. Ventanas corredizas, mosquiteros, rejas, aireadores, rajas verticales, placas de interior y puertas se manejan en medidas estándar. Consultanos por la disponibilidad de la medida que necesitás antes de venir.',
  },
  {
    q: '¿Qué información necesitan para cotizar?',
    a: 'Tipo de abertura, medida aproximada, cantidad, color o terminación, si querés colocación y tu zona. Con eso te pasamos el precio actualizado. El cotizador de esta página te lo pide en un solo paso.',
  },
  {
    q: '¿Cómo son los envíos y el pago?',
    a: 'Podés retirar en el local de Bv. 27 de Febrero 3905, Rosario, o coordinamos el envío con vos. En el pago trabajamos efectivo y otras formas a acordar según la compra.',
  },
  {
    q: '¿Atienden a corralones, constructores y arquitectos?',
    a: 'Sí. La tienda tiene cuenta mayorista con lista propia. Si comprás por volumen o para obra, escribinos y lo vemos.',
  },
];

export const proceso = [
  {
    n: '01',
    t: 'Contanos qué necesitás',
    d: 'Por el cotizador, por WhatsApp o en el local. Con el tipo de abertura y una medida aproximada ya podemos empezar.',
  },
  {
    n: '02',
    t: 'Pasás medidas y detalles',
    d: 'Ancho y alto del vano, cantidad, color, vidrio y si querés colocación. Si tenés dudas, una foto del vano alcanza para orientarte.',
  },
  {
    n: '03',
    t: 'Te pasamos el presupuesto',
    d: 'Precio actualizado del producto y, si corresponde, de la colocación. Te decimos qué hay en medida estándar y qué conviene fabricar.',
  },
  {
    n: '04',
    t: 'Fabricación, entrega o colocación',
    d: 'Coordinamos retiro en el local o envío. Si contrataste colocación, acordamos el día con vos.',
  },
];
