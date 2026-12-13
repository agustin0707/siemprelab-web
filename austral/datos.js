/* Austral 2.0 · datos del viaje
   Todo lo que se muestra en la presentación sale de aquí.
   Precios vistos el 12 y 13 de diciembre de 2026. Los que dicen "estimado" no están confirmados.
   IMPORTANTE: el repo es público. Aquí no van códigos de reserva ni datos personales. */

const VIAJE = {
  auto: 712862,          // total Salfa, los dos
  rendimiento: 11,       // km por litro, estimado cargado y en ripio. La ficha dice 14,1 mixto
  estanque: 63,          // litros, Crosstrek 2.0
  bencina: 1650          // pesos por litro de 93: $1.590 en Coyhaique, $1.747 en Cochrane (13 dic 2026)
};

/* Puntos del mapa: [lat, lon, nombre, lado de la etiqueta, corrimiento vertical] */
const PUNTOS = {
  BBA: [-45.9161, -71.6895, 'Balmaceda', 'der'],
  COY: [-45.5710, -72.0680, 'Coyhaique', 'der'],
  CC:  [-46.1208, -72.1636, 'Cerro Castillo', 'izq'],
  T:   [-46.6240, -72.6742, 'Río Tranquilo', 'izq'],
  EXP: [-46.5140, -73.1480, 'Exploradores', 'arriba'],
  B:   [-47.0000, -72.8050, 'Bertrand', 'izq'],
  G:   [-46.8440, -72.7040, 'Guadal', 'der'],
  VC:  [-47.1170, -72.4870, 'Valle Chacabuco', 'der'],
  CO:  [-47.2540, -72.5730, 'Cochrane', 'der'],
  TO:  [-47.7960, -73.5330, 'Tortel', 'izq'],
  YU:  [-47.9390, -73.3240, 'Yungay', 'izq'],
  OH:  [-48.4680, -72.5600, "Villa O'Higgins", 'izq'],
  CH:  [-46.5410, -71.7220, 'Chile Chico', 'der'],
  IB:  [-46.2940, -71.9330, 'Puerto Ibáñez', 'der'],
  JE:  [-46.8340, -72.0000, 'Jeinimeni', 'der']
};

/* Punto del mapa donde termina cada día */
const PUNTO_BASE = { castillo: 'CC', tranquilo: 'T', bertrand: 'B', chacabuco: 'VC', anio: 'VC', tortel: 'TO', ohiggins: 'OH', cochrane: 'CO', guadal: 'G', chilechico: 'CH' };

/* Itinerario de la pareja amiga: dónde duerme cada noche */
const AMIGXS = { '2026-12-28': 'coyhaique', '2026-12-29': 'castillo', '2026-12-30': 'castillo', '2026-12-31': 'tranquilo', '2027-01-01': 'cochrane', '2027-01-02': 'cochrane', '2027-01-03': 'castillo', '2027-01-04': 'coyhaique' };
const CORTO = { coyhaique: 'Coyhaique', castillo: 'C. Castillo', tranquilo: 'Tranquilo', bertrand: 'Bertrand', chacabuco: 'Chacabuco', cochrane: 'Cochrane', tortel: 'Tortel', ohiggins: "O'Higgins", guadal: 'Guadal', chilechico: 'Chile Chico' };

/* Decisión: juntarse o no. Cambia los días de las tres rutas */
const JUNTA = [
  { id: '1', n: 'El 1, en Cochrane', foto: ['asado', 0], d: 'Las doce lxs dos solxs. Al otro día, asado de Año Nuevo con ellxs.', pro: 'Calza con su ruta y con la nuestra, sin devolverse', contra: 'Un día menos para otro lugar, como Tortel', sug: true },
  { id: '31', n: 'El 31, en Río Tranquilo', foto: ['bengala', 0], d: 'Las doce lxs cuatro cerca de El Cóndor, y el 1 de nuevo en Cochrane.', pro: 'Dos noches seguidas con ellxs', contra: 'Volvemos al norte desde Guadal y no cabe Lagunas Altas' },
  { id: 'no', n: 'Esta vez no', foto: ['carpa', 0], d: 'Seguimos nuestro plan y nos vemos en Santiago.', pro: 'Un día más para Tortel o para descansar', contra: 'No nos vemos con ellxs' }
];

/* Cuánto tiempo pide de verdad cada lugar. h = horas (se ven como barra, 8 es un día completo) */
const TIEMPOS = [
  { n: 'Capillas de Mármol', foto: ['capillas-marmol', 0], a: [3, '3 horas', 'Kayak en la mañana, con menos viento.'], b: [5, 'Medio día largo', 'Kayak y después el pueblo y la playa.'] },
  { n: 'Exploradores', foto: ['exploradores', 1], a: [5, 'Medio día', '1 h 30 de ripio por lado y sendero corto a los miradores.'], b: [9, 'Día completo', 'Valle Glaciares con guía, 7 a 9 horas.'] },
  { n: 'El Baker', foto: ['confluencia-baker', 5], a: [2, '2 horas', 'Caminata corta a la confluencia, de pasada.'], b: [6, '6 horas', 'Bajarlo en rafting.'] },
  { n: 'Parque Patagonia', foto: ['guanacos', 0], a: [4, 'Medio día', 'El valle en auto, guanacos y sendero La Vega, 1 h 30.'], b: [8, 'Día completo', 'Lagunas Altas: 23 km, 7 a 8 horas.'], nota: 'tu papá tenía razón' },
  { n: 'Cochrane', foto: ['cochrane', 2], a: [2, '2 horas', 'Sendero Los Carpinteros, junto al río.'], b: [8, 'Día completo', 'El circuito de Tamango, 20 km.'] },
  { n: 'Tortel', foto: ['tortel', 9], a: [4, 'Medio día', 'Las pasarelas de punta a punta, unos 4 km.'], b: [12, 'Día y medio', 'Más el Cerro Vigía, 3 horas, y la Isla de los Muertos.'] },
  { n: "Villa O'Higgins", foto: ['villa-ohiggins', 2], a: [3, '3 horas', 'El cartel del final y un mirador. Lo largo es llegar.'], b: [8, 'Día completo', 'Glaciar en bote, unas 7 horas. Sin día fijo.'] },
  { n: 'Jeinimeni', foto: ['chile-chico', 4], a: [5, 'Medio día', '3 horas de auto ida y vuelta, y Laguna Esmeralda.'], b: [8, 'Día completo', 'Suma Piedra Clavada, 4 horas más.'] }
];

/* Días. camino: tramos de mapa.js que se recorren ese día. Con "-" adelante van de vuelta.
   v: horas de paseo. luz: horas útiles del día (15 si no dice otra cosa). */
const D = {
  llegada: { f: '2026-12-26', t: 'Llegar y comprar', camino: 'BBA_COY COY_CC', d: 'Aterrizamos 16:15 y el auto es a las 16:45. Gas, bencina y súper en Coyhaique. A Cerro Castillo llegamos cerca de las 21:00.', km: 153, h: '2 h 15', v: 1.5, luz: 5, foto: ['coyhaique', 0], base: 'castillo' },
  tranquilo: { f: '2026-12-27', t: 'A Río Tranquilo', camino: 'CC_T', d: 'Bajamos parando en miradores. Tarde libre frente al lago.', km: 119, h: '2 h 45', v: 2, foto: ['tranquilo', 0], base: 'tranquilo' },
  capillas: { f: '2026-12-28', t: 'Capillas en kayak', camino: 'T_EXP -T_EXP', d: 'Kayak temprano, que hay menos viento. En la tarde, mirador del Exploradores. Es el día más lleno.', km: 104, h: '3 h', v: 5.5, foto: ['capillas-marmol', 0], base: 'tranquilo' },
  capillasSolas: { f: '2026-12-28', t: 'Capillas en kayak', d: 'Kayak temprano, que hay menos viento. Después, pueblo y playa sin apuro.', km: 0, h: '', v: 4, foto: ['capillas-marmol', 0], base: 'tranquilo' },
  explo: { f: '2026-12-29', t: 'Exploradores', camino: 'T_EXP -T_EXP', d: 'El glaciar desde los miradores. Medio día, o completo si vamos con guía al Valle Glaciares.', km: 104, h: '3 h', v: 2, foto: ['exploradores', 1], base: 'tranquilo' },
  comodin: { f: '2026-12-29', t: 'Día comodín', d: 'Un tour grande con hielo o, si llovió el 28, las Capillas hoy.', km: 0, h: '', v: 4, foto: ['exploradores', 2], base: 'tranquilo' },
  bertrand: { f: '2026-12-29', t: 'El Baker', camino: 'T_B', d: 'Bertrand y la confluencia con el Neff. Día corto, para bajar revoluciones.', km: 62, h: '1 h 30', v: 2, foto: ['puerto-bertrand', 3], base: 'bertrand' },
  valle: { f: '2026-12-30', t: 'Valle Chacabuco', camino: 'B_VC', d: 'El valle en auto, guanacos y el sendero La Vega. Con medio día alcanza.', km: 47, h: '1 h 15', v: 4, foto: ['guanacos', 0], base: 'chacabuco' },
  lagunas: { f: '2026-12-31', t: 'Lagunas Altas y Año Nuevo', d: 'El sendero grande del viaje, 7 a 8 horas. Si nos da lata, seguimos a Cochrane a descansar.', km: 0, h: '', v: 7.5, foto: ['parque-patagonia', 5], base: 'anio' },
  guadal30: { f: '2026-12-30', t: 'El Baker y Guadal', camino: 'T_B B_G', d: 'La confluencia con el Neff de ida, y a dormir a Guadal frente al lago.', km: 83, h: '2 h', v: 2.5, foto: ['confluencia-baker', 5], base: 'guadal' },
  doce: { f: '2026-12-31', t: 'Año Nuevo lxs cuatro', camino: 'G_T', d: 'Mañana lenta en Guadal y volvemos a Tranquilo. Las doce, cerca de El Cóndor.', km: 59, h: '1 h 30', v: 1, foto: ['bengala', 0], base: 'anio' },
  cochraneParque: { f: '2027-01-01', t: 'Parque Patagonia y asado', camino: 'T_B B_VC VC_CO', d: 'El valle queda en el camino: guanacos y sendero corto. A la noche, asado en Cochrane.', km: 137, h: '3 h 15', v: 4, foto: ['guanacos', 0], base: 'cochrane' },
  cochrane: { f: '2027-01-01', t: 'Asado en Cochrane', camino: 'VC_CO', d: 'Dormir hasta tarde, sendero corto en Tamango y asado de Año Nuevo con ellxs.', km: 28, h: '40 min', v: 2, foto: ['asado', 0], base: 'cochrane' },
  tortel: { f: '2027-01-02', t: 'Caleta Tortel', camino: 'CO_TO', d: 'Salir temprano y con el estanque lleno. Llegamos a mediodía y la tarde alcanza para las pasarelas.', km: 124, h: '3 h', v: 4, foto: ['tortel', 9], base: 'tortel' },
  tortelDesdeValle: { t: 'A Caleta Tortel', camino: 'VC_TO', d: 'Salir con el estanque lleno desde Cochrane. El pueblo sin calles.', km: 152, h: '3 h 45', v: 3, foto: ['tortel', 0], base: 'tortel' },
  tortelPie: { t: 'Tortel a pie', d: 'Cerro Vigía, lluvia y café. Si hay bote, Isla de los Muertos.', km: 0, h: '', v: 5, foto: ['tortel', 5], base: 'tortel' },
  ohiggins: { f: '2027-01-03', t: "Barcaza y O'Higgins", camino: 'TO_YU YU_RB RB_OH', d: 'Barcaza gratis en Puerto Yungay, por orden de llegada. Estar una hora antes.', km: 142, h: '3 h 30', mas: 'barcaza', v: 2, foto: ['ripio', 1], base: 'ohiggins' },
  fin: { f: '2027-01-04', t: 'El fin del camino', d: 'Foto en el cartel final. Glaciar en bote, si sale ese día, o trekking por el pueblo.', km: 10, h: '20 min', v: 7, foto: ['villa-ohiggins', 2], base: 'ohiggins' },
  largo1: { f: '2027-01-05', t: 'Día largo 1', camino: '-RB_OH -YU_RB YU_CO', d: 'Barcaza de vuelta en la mañana y subimos hasta Cochrane.', km: 222, h: '5 h 45', mas: 'barcaza', v: 2, foto: ['cochrane', 1], base: 'cochrane' },
  largo2: { f: '2027-01-06', t: 'Día largo 2', camino: 'CO_CC', d: 'Todo el lago de vuelta, con paradas. Última noche en Cerro Castillo.', km: 233, h: '5 h 30', v: 2, foto: ['general-carrera', 6], base: 'castillo' },
  subirGuadal: { t: 'Subir a Guadal', camino: 'TO_G', d: 'Volvemos al lago. Cabaña y tinaja.', km: 197, h: '4 h 45', v: 2, foto: ['general-carrera', 2], base: 'guadal' },
  nada: { f: '2027-01-05', t: 'Nada', d: 'Un día entero sin planes. Libro, lago y siesta.', km: 0, h: '', v: 0, foto: ['general-carrera', 5], base: 'guadal' },
  guadalCastillo: { f: '2027-01-06', t: 'A Cerro Castillo', camino: 'G_CC', d: 'Bordeando el lago. Última noche.', km: 178, h: '4 h 15', v: 2, foto: ['laguna-castillo', 0], base: 'castillo' },
  subirBertrand: { f: '2027-01-04', t: 'Subir a Bertrand', camino: '-CO_TO CO_B', d: 'Volvemos al río más azul del viaje.', km: 176, h: '4 h 15', v: 1.5, foto: ['ripio', 0], base: 'bertrand' },
  rio: { f: '2027-01-05', t: 'Un día de río', d: 'Rafting en el Baker, o simplemente nada.', km: 0, h: '', v: 6, foto: ['confluencia-baker', 0], base: 'bertrand' },
  bertrandCastillo: { f: '2027-01-06', t: 'A Cerro Castillo', camino: '-T_B -CC_T', d: 'Bordeando el lago. Última noche.', km: 181, h: '4 h 15', v: 2, foto: ['laguna-castillo', 0], base: 'castillo' },
  chileChico: { f: '2027-01-04', t: 'Las Llaves y Chile Chico', camino: 'G_CH', d: 'El camino con más curvas y mejor vista del lago.', km: 106, h: '2 h 30', v: 2, foto: ['chile-chico', 3], base: 'chilechico' },
  jeinimeni: { f: '2027-01-05', t: 'Jeinimeni', camino: 'CH_JE -CH_JE', d: 'Lagos turquesa y desierto. Día completo en el parque.', km: 106, h: '3 h', v: 6, foto: ['chile-chico', 0], base: 'chilechico' },
  cruzarLago: { f: '2027-01-06', t: 'Cruzar el lago', camino: 'CH_IB IB_CC', d: 'Barcaza a Puerto Ibáñez. Si no hay cupo, son unas 7 horas por tierra.', km: 38, h: '1 h', mas: 'barcaza', v: 2.5, foto: ['puerto-ibanez', 2], base: 'castillo' },
  final: { f: '2027-01-07', t: 'Vuelta a Santiago', camino: '-BBA_CC', d: 'Salir a las 10:30. Entregar el auto antes de las 12:30. El avión sale a las 13:58.', km: 72, h: '1 h', v: 0, luz: 4, foto: ['avion', 0], base: null }
};
const el = (f, d) => ({ ...d, f });
/* Principio del viaje según la junta */
const PARTE = {
  no: [D.llegada, D.tranquilo, D.capillas, D.bertrand, D.valle, D.lagunas, el('2027-01-01', D.tortelDesdeValle), el('2027-01-02', D.tortelPie)],
  1: [D.llegada, D.tranquilo, D.capillas, D.bertrand, D.valle, D.lagunas, D.cochrane, D.tortel],
  31: [D.llegada, D.tranquilo, D.capillasSolas, D.explo, D.guadal30, D.doce, D.cochraneParque, D.tortel]
};
const FIN_A = [D.ohiggins, D.fin, D.largo1, D.largo2, D.final];
const FIN_C = [el('2027-01-03', D.subirGuadal), D.chileChico, D.jeinimeni, D.cruzarLago, D.final];
const FIN_B = [el('2027-01-03', D.tortelPie), el('2027-01-04', D.subirGuadal), D.nada, D.guadalCastillo, D.final];

const RUTAS = {
  a: {
    letra: 'A', nombre: 'Hasta el fin del camino', foto: ['villa-ohiggins', 0],
    frase: "Llegamos al kilómetro final de la Austral, en Villa O'Higgins.",
    pro: 'Es la meta que teníamos desde el principio',
    contra: 'Los dos últimos días son largos de auto',
    sugerida: true,
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'B', 'VC', 'CO', 'TO', 'YU', 'OH'],
    planes: { no: [...PARTE.no, ...FIN_A], 1: [...PARTE[1], ...FIN_A], 31: [...PARTE[31], ...FIN_A] }
  },
  b: {
    letra: 'B', nombre: 'Sin apuro', foto: ['confluencia-baker', 5],
    frase: 'Menos auto, más agua. Nos quedamos más noches en cada lugar.',
    pro: 'Hay días de sobra por si llueve',
    contra: "No llegamos a Villa O'Higgins",
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'G', 'B', 'VC', 'CO', 'TO'],
    planes: {
      no: [D.llegada, D.tranquilo, D.capillas, D.comodin, el('2026-12-30', D.bertrand), { ...D.valle, f: '2026-12-31', t: 'Chacabuco y Año Nuevo', base: 'anio' }, { ...D.lagunas, f: '2027-01-01', t: 'Lagunas Altas', d: 'El sendero grande, 7 a 8 horas. Confirmar que el parque abra el 1.', base: 'chacabuco' }, el('2027-01-02', D.tortelDesdeValle), ...FIN_B],
      1: [...PARTE[1], ...FIN_B],
      31: [...PARTE[31], el('2027-01-03', D.tortelPie), D.subirBertrand, D.rio, D.bertrandCastillo, D.final]
    }
  },
  c: {
    letra: 'C', nombre: 'La vuelta al lago', foto: ['chile-chico', 4],
    frase: 'Le damos la vuelta completa al General Carrera y conocemos Jeinimeni.',
    pro: 'El paisaje cambia harto: del hielo al desierto',
    contra: 'La barcaza del lago cambia de empresa justo el 4 de enero',
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'G', 'B', 'VC', 'CO', 'TO', 'CH', 'JE', 'IB'],
    planes: { no: [...PARTE.no, ...FIN_C], 1: [...PARTE[1], ...FIN_C], 31: [...PARTE[31], ...FIN_C] }
  }
};

/* Alojamiento por lugar. p = pesos por noche para los dos.
   est: true si es estimado. nota corta, para leer en voz alta. */
const CARPA = { tipo: 'carpa', n: 'Carpa', p: 20000, est: true, nota: 'Camping del lugar, unos $10 mil cada unx.' };
const BASES = {
  castillo: {
    foto: ['laguna-castillo', 0],
    lugar: 'Cerro Castillo', q: 'hospedaje Villa Cerro Castillo',
    aviso: 'Precio visto para el 6 de enero. El 26 puede cambiar.',
    op: [
      { tipo: 'techo', n: 'Vientos del Sur', p: 60993, nota: '4,9 en Google.', sug: true },
      { tipo: 'techo', n: 'Quelén Patagonia', p: 53326, nota: '4,4 en Google.' },
      { tipo: 'techo', n: 'Casa Piedra', p: 21857, nota: '4,2. Desde, la opción más barata.' },
      CARPA
    ]
  },
  tranquilo: {
    foto: ['tranquilo', 1],
    lugar: 'Puerto Río Tranquilo', q: 'alojamiento Puerto Río Tranquilo',
    aviso: 'Es el pueblo más turístico de la ruta. Reservar primero.',
    op: [
      { tipo: 'techo', n: 'Cabañas Los Alamos', p: 69212, nota: '4,5. Se cancela gratis.', sug: true },
      { tipo: 'techo', n: 'Puntacamp', p: 32653, nota: '5,0. Preguntar qué incluye.' },
      { tipo: 'techo', n: 'Rimaya Hostel', p: 105732, nota: '4,7 en Google.' },
      CARPA
    ]
  },
  bertrand: {
    foto: ['puerto-bertrand', 3],
    lugar: 'Bertrand o Guadal', q: 'alojamiento Puerto Guadal',
    aviso: 'Están a unos 21 km entre sí. Sirve cualquiera de los dos.',
    op: [
      { tipo: 'techo', n: 'Cabañas Sol de la Patagonia', p: 80142, nota: '5,0, en Guadal. Se cancela gratis.', sug: true },
      { tipo: 'techo', n: 'Patagonia 47g', p: 112804, nota: '4,7. Con jacuzzi.' },
      CARPA
    ]
  },
  chacabuco: {
    foto: ['guanacos', 0],
    lugar: 'Valle Chacabuco', q: 'camping West Winds Parque Patagonia',
    aviso: 'El camping funcionaría por orden de llegada. Confirmar con CONAF.',
    op: [
      { tipo: 'carpa', n: 'Camping West Winds', p: 20000, est: true, nota: 'Dentro del parque. Sin fogatas.', sug: true },
      { tipo: 'techo', n: 'Refugio Gaucho, en Cochrane', p: 52999, nota: '4,7, con desayuno. A 28 km del valle.' }
    ]
  },
  tortel: {
    foto: ['tortel', 9],
    lugar: 'Caleta Tortel', q: 'hospedaje Caleta Tortel',
    aviso: 'Nadie publica precio, hay que escribirles. Carpa no conviene: es puro cerro y llueve.',
    op: [
      { tipo: 'techo', n: 'Costanera Tortel Hostel', p: 50000, est: true, nota: '5,0 en Google.', sug: true },
      { tipo: 'techo', n: 'Hospedaje Albita', p: 50000, est: true, nota: '4,7 en Google.' },
      { tipo: 'techo', n: 'Cabañas Javi', p: 60000, est: true, nota: '4,9 en Google.' }
    ]
  },
  ohiggins: {
    foto: ['villa-ohiggins', 8],
    lugar: "Villa O'Higgins", q: "alojamiento Villa O'Higgins",
    op: [
      { tipo: 'techo', n: 'Posada Paso Mayer', p: 60000, est: true, nota: '4,8. Huéspedes cuentan $25 a 30 mil cada unx.', sug: true },
      { tipo: 'techo', n: 'Puesto Canogas', p: 121429, nota: '4,6. Se cancela gratis.' },
      CARPA
    ]
  },
  cochrane: {
    foto: ['cochrane', 2],
    lugar: 'Cochrane', q: 'alojamiento Cochrane Chile',
    op: [
      { tipo: 'techo', n: 'Refugio Gaucho', p: 52999, nota: '4,7, con desayuno.', sug: true },
      { tipo: 'techo', n: 'SURí refugios', p: 41020, nota: '5,0 en Google.' },
      CARPA
    ]
  },
  guadal: {
    foto: ['general-carrera', 2],
    lugar: 'Puerto Guadal', q: 'cabañas Puerto Guadal',
    op: [
      { tipo: 'techo', n: 'Cabañas Sol de la Patagonia', p: 80142, nota: '5,0. Se cancela gratis.', sug: true },
      { tipo: 'techo', n: 'Patagonia 47g', p: 112804, nota: '4,7. Con jacuzzi.' },
      CARPA
    ]
  },
  chilechico: {
    foto: ['chile-chico', 3],
    lugar: 'Chile Chico', q: 'alojamiento Chile Chico',
    op: [
      { tipo: 'techo', n: 'Pesca Aike', p: 59184, nota: '4,7 en Google.', sug: true },
      { tipo: 'techo', n: 'Campamento Ñandú', p: 63142, nota: '4,8 en Google.' },
      { tipo: 'techo', n: 'Ayres del Lago', p: 92602, nota: '4,8 en Google.' },
      CARPA
    ]
  }
};

/* Año Nuevo: también define dónde se duerme el 31. j: con qué opciones de junta aparece */
const ANIO = [
  { id: 'carpa', j: '1 no', tipo: 'carpa', n: 'En carpa, en el valle', p: 20000, foto: ['carpa', 0], d: 'Cena en la cocinilla, Canada Dry y cero señal. Puede correr harto viento.', ojo: 'Confirmar con CONAF que el camping reciba gente el 31.', sug: true },
  { id: 'cochrane', j: '1 no', tipo: 'techo', n: 'Con techo en Cochrane', p: 53000, foto: ['cochrane', 1], d: 'Ducha caliente y cama después del trekking. Cenamos algo rico en el pueblo.', ojo: 'Ver qué local abre esa noche.' },
  { id: 'tinaja', j: '1 no', tipo: 'techo', n: 'Cabaña con agua caliente', p: 113000, foto: ['general-carrera', 6], d: 'Los abrazos en el jacuzzi, mirando el lago o el río.', ojo: 'Son unos 70 km hacia Guadal y otros 70 de vuelta. Ese día no cabe Lagunas Altas.' },
  { id: 'cerca', j: '31', tipo: 'techo', n: 'Cabaña cerca de ellxs', p: 70000, foto: ['tranquilo', 2], d: 'Cada pareja con su espacio y las doce juntxs frente al lago.', ojo: 'Pedirles la dirección exacta en El Cóndor. Precio estimado.', sug: true },
  { id: 'cuatro', j: '31', tipo: 'techo', n: 'Una cabaña para lxs cuatro', p: 60000, foto: ['tranquilo', 0], d: 'Se cocina en grupo y se divide todo.', ojo: 'Ver si donde se quedan caben dos más. Precio estimado.' },
  { id: 'camping31', j: '31', tipo: 'carpa', n: 'En carpa, en Tranquilo', p: 20000, foto: ['carpa', 0], d: 'La opción barata, a pasos del lago.', ojo: 'Es temporada alta: confirmar cupo antes.' }
];

/* Actividades. p = pesos por persona. sin: combinaciones de ruta y junta donde no caben los tiempos */
const ACTIVIDADES = [
  { id: 'kayak', n: 'Capillas de Mármol en kayak', p: 60000, dur: '3 horas', foto: ['capillas-marmol', 6], d: 'El imperdible. Pedir el primer turno.', r: 'abc', sug: true, url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'explo', n: 'Mirador Exploradores', p: null, dur: 'medio día', foto: ['exploradores', 1], d: 'El glaciar desde arriba, en nuestro auto. Entrada por confirmar.', r: 'abc', sug: true },
  { id: 'glaciares', n: 'Valle Glaciares', p: 130000, dur: '7 a 9 horas', foto: ['exploradores', 2], d: 'Con guía. Ocupa el día completo, en vez del mirador.', r: 'abc', sin: 'a1 b1 c1 ano cno', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'sanrafael', n: 'Laguna San Rafael', p: 240000, dur: 'día completo', foto: ['exploradores', 3], d: 'Navegar entre témpanos. Es la más cara, lejos.', r: 'abc', sin: 'a1 b1 c1 ano cno', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'rafting', n: 'Rafting en el Baker', p: 100000, dur: '6 horas', foto: ['confluencia-baker', 0], d: 'Piden mínimo 3 personas, así que hay que sumarse a un grupo.', r: 'abc', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'valle', n: 'Valle Chacabuco en auto', p: 5200, dur: 'medio día', foto: ['guanacos', 0], d: 'Guanacos, centro de visitantes y sendero La Vega. Entrada por internet.', r: 'abc', sug: true, url: 'https://www.pasesparques.cl' },
  { id: 'lagunas', n: 'Sendero Lagunas Altas', p: 5200, dur: '7 a 8 horas', foto: ['parque-patagonia', 5], d: '23 km con la mejor vista del valle. Solo si queremos el día entero.', r: 'abc', sin: 'a31 b31 c31', sug: true, url: 'https://www.pasesparques.cl' },
  { id: 'muertos', n: 'Isla de los Muertos', p: 36000, dur: 'medio día', foto: ['tortel', 7], d: 'En bote desde Tortel. Precio de referencia.', r: 'abc', sin: 'a1 a31 c1 c31' },
  { id: 'ohiggins', n: "Glaciar O'Higgins en bote", p: 160000, dur: '7 horas', foto: ['villa-ohiggins', 0], d: 'No tiene día fijo: depende del lago. Hay que escribirles.', r: 'a' },
  { id: 'jeinimeni', n: 'Parque Jeinimeni', p: null, dur: 'día completo', foto: ['chile-chico', 4], d: 'Lagos turquesa en medio del desierto. Entrada por confirmar.', r: 'c', sug: true }
];

/* Decisiones rápidas. comida define el estimado de plata por día y por persona */
const RAPIDAS = [
  { id: 'comida', foto: ['asado', 0], q: '¿Cómo comemos?', op: [['cocinilla', 'Casi pura cocinilla'], ['mitad', 'Mitad y mitad'], ['afuera', 'Harto afuera']], nota: 'Mira cómo cambia el total de abajo.' },
  { id: 'maneja', foto: ['ripio', 0], q: '¿Quién maneja?', op: [['agus', 'Agus'], ['turnos', 'Nos turnamos']], nota: 'Si manejamos lxs dos, hay que agregar el segundo conductor en Salfa.' },
  { id: 'compras', foto: ['super', 0], q: '¿Dónde compramos la comida?', op: [['coy', 'Todo en Coyhaique'], ['stgo', 'Lo seco desde Santiago']], nota: 'El gas va sí o sí en Coyhaique: no se puede llevar en el avión.' },
  { id: 'plata', foto: ['billetes', 0], q: '¿Cómo pagamos allá?', op: [['fondo', 'Fondo común'], ['anotar', 'Anotamos y dividimos']], nota: 'Llevar efectivo. En los pueblos chicos no siempre hay tarjeta.' },
  { id: 'recuerdo', foto: ['polaroid', 0], q: '¿Cómo lo guardamos?', op: [['libreta', 'Libreta'], ['polaroid', 'Polaroids'], ['video', 'Un segundo al día']], nota: 'Elegir uno para que de verdad lo hagamos.' }
];
const COMIDA = { cocinilla: 12000, mitad: 20000, afuera: 32000 };

/* Qué cerrar, en orden de urgencia.
   r: rutas donde aplica. act: solo si esa actividad no quedó en "no". */
const RESERVAS = [
  { id: 'amigxs', junta: true, t: 'Confirmar la junta con la amiga de Jo', d: 'Dónde se quedan, quién lleva qué y a qué hora.', q: 'jo' },
  { id: 'vuelos', t: 'Maletas y asientos en LATAM', d: 'Que aparezcan las maletas de bodega en cada vuelo.', q: 'ambos', url: 'https://www.latamairlines.com/cl/es/mis-viajes' },
  { id: 'r-tranquilo', base: 'tranquilo', q: 'agus' },
  { id: 'r-anio', anio: true, q: 'ambos' },
  { id: 'r-tortel', base: 'tortel', q: 'jo' },
  { id: 'kayak', act: 'kayak', t: 'Kayak Capillas, 28 dic, primer turno', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'r-ohiggins', base: 'ohiggins', q: 'jo' },
  { id: 'ohig-bote', act: 'ohiggins', r: 'a', t: "Preguntar por el bote al glaciar O'Higgins", d: 'Ruedas de la Patagonia: si navegan el 4 de enero.', q: 'jo', url: 'https://turismoruedasdelapatagonia.cl/navegacion/' },
  { id: 'barcaza-lago', r: 'c', t: 'Pedir cupo en la barcaza Chile Chico', d: 'Para el 6 de enero. Es solicitud, no asegura el cupo.', q: 'agus', url: 'https://www.navieraustral.cl/lago-general-carrera' },
  { id: 'r-bertrand', base: 'bertrand', q: 'agus' },
  { id: 'r-guadal', base: 'guadal', q: 'agus' },
  { id: 'r-chilechico', base: 'chilechico', q: 'jo' },
  { id: 'r-cochrane', base: 'cochrane', q: 'jo' },
  { id: 'r-castillo', base: 'castillo', q: 'agus' },
  { id: 'glaciares', act: 'glaciares', soloSi: true, t: 'Valle Glaciares', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'sanrafael', act: 'sanrafael', soloSi: true, t: 'Laguna San Rafael', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'rafting', act: 'rafting', soloSi: true, t: 'Rafting en el Baker', d: 'Preguntar si hay grupo para completar 3.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'muertos', act: 'muertos', soloSi: true, t: 'Bote a Isla de los Muertos', d: 'Preguntarle al hospedaje de Tortel.', q: 'jo' },
  { id: 'parque', t: 'Entradas Parque Patagonia', d: 'Por internet. Cierra los lunes. Preguntar por el 31 y el 1.', q: 'jo', url: 'https://www.pasesparques.cl' },
  { id: 'salfa', t: 'Llamar a Salfa: 600 360 3200', d: 'Ripio y parabrisas, barcazas, segundo conductor, garantía y si ya está pagado.', q: 'agus', url: 'tel:6003603200' }
];

/* Checklist final. q: quién lo lleva de partida (agus, jo, ambos) */
const CHECK = [
  { id: 'camping', n: 'camping', items: [
    ['carpa', 'Carpa: armarla una vez antes del viaje', 'agus'],
    ['estacas', 'Estacas y vientos de la carpa, completos', 'agus'],
    ['sacos', 'Sacos de dormir para bajo 0 °C', 'ambos'],
    ['colchonetas', 'Colchonetas o aislantes', 'ambos'],
    ['cocinilla', 'Cocinilla limpia y sin gas', 'agus'],
    ['ollas', 'Ollas, platos, servicio y tazones', 'agus'],
    ['cortaplumas', 'Cortaplumas (en la maleta de bodega)', 'agus'],
    ['frontales', 'Linternas frontales con pilas', 'ambos'],
    ['toalla', 'Toallas de secado rápido', 'ambos'],
    ['basura', 'Bolsas de basura y bolsas con cierre', 'jo'],
    ['cuerda', 'Cuerda y pinzas para colgar ropa', 'jo']
  ]},
  { id: 'agus', n: 'mochila agus', items: [
    ['a-mochila', 'Mochila scout, hasta 23 kg', 'agus'],
    ['a-cubre', 'Cubremochila', 'agus'],
    ['a-chaqueta', 'Chaqueta y pantalón impermeable', 'agus'],
    ['a-polar', 'Polar y chaqueta de pluma', 'agus'],
    ['a-primera', '2 primeras capas', 'agus'],
    ['a-zapatos', 'Zapatos de trekking ya usados', 'agus'],
    ['a-calcetines', 'Calcetines de lana, 4 pares', 'agus'],
    ['a-gorro', 'Gorro, guantes y cuello', 'agus'],
    ['a-bano', 'Traje de baño', 'agus'],
    ['a-chica', 'Mochila chica para el día', 'agus'],
    ['a-pijama', 'Ropa seca solo para dormir', 'agus']
  ]},
  { id: 'jo', n: 'mochila jo', items: [
    ['j-mochila', 'Mochila scout, hasta 23 kg', 'jo'],
    ['j-cubre', 'Cubremochila', 'jo'],
    ['j-chaqueta', 'Chaqueta y pantalón impermeable', 'jo'],
    ['j-polar', 'Polar y chaqueta de pluma', 'jo'],
    ['j-primera', '2 primeras capas', 'jo'],
    ['j-zapatos', 'Zapatos de trekking ya usados', 'jo'],
    ['j-calcetines', 'Calcetines de lana, 4 pares', 'jo'],
    ['j-gorro', 'Gorro, guantes y cuello', 'jo'],
    ['j-bano', 'Traje de baño', 'jo'],
    ['j-chica', 'Mochila chica para el día', 'jo'],
    ['j-pijama', 'Ropa seca solo para dormir', 'jo']
  ]},
  { id: 'mano', n: 'a mano', items: [
    ['carnet', 'Carnet de lxs dos', 'ambos'],
    ['licencia', 'Licencia de conducir vigente', 'agus'],
    ['tarjeta', 'Tarjeta de crédito con cupo para la garantía del auto', 'agus'],
    ['efectivo', 'Efectivo en billetes chicos', 'ambos'],
    ['bateria', 'Batería externa (no puede ir en bodega)', 'ambos'],
    ['cables', 'Cables y cargador para el auto', 'agus'],
    ['botiquin', 'Botiquín y remedios', 'jo'],
    ['bloqueador', 'Bloqueador y lentes de sol', 'jo'],
    ['botellas', 'Botellas de agua vacías', 'ambos'],
    ['libreta', 'La libreta y un lápiz', 'ambos'],
    ['cartas', 'Cartas o un juego para los días de lluvia', 'jo']
  ]},
  { id: 'antes', n: 'antes de salir', items: [
    ['mapas', 'Mapas sin conexión de todo Aysén', 'agus'],
    ['comprobantes', 'Comprobantes en el teléfono y en papel', 'agus'],
    ['musica', 'Playlist y podcasts descargados', 'ambos'],
    ['checkin', 'Check-in de los vuelos', 'ambos'],
    ['clima', 'Mirar el clima 3 días antes', 'jo'],
    ['ruta', 'Revisar el estado de la Ruta 7', 'agus'],
    ['familia', 'Mandar el itinerario a las familias', 'ambos'],
    ['pesar', 'Pesar las mochilas', 'ambos'],
    ['maleta', 'Ver qué bolso deja subir la tarifa Basic a la cabina', 'agus']
  ]},
  { id: 'alla', n: 'en coyhaique', items: [
    ['gas', 'Cartuchos de gas, 3 medianos', 'agus'],
    ['bencina', 'Estanque lleno, y después en cada bencinera', 'agus'],
    ['super', 'Comida para 4 o 5 días', 'jo'],
    ['agua', 'Bidón de agua', 'ambos'],
    ['anio', 'Cena de Año Nuevo y Canada Dry', 'ambos'],
    ['fotosauto', 'Fotos y video del auto al recibirlo', 'agus'],
    ['rueda', 'Revisar rueda de repuesto y gata', 'agus']
  ]}
];
