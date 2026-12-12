/* Austral 2.0 · datos del viaje
   Todo lo que se muestra en la presentación sale de aquí.
   Precios vistos el 12 de diciembre de 2026. Los que dicen "estimado" no están confirmados.
   IMPORTANTE: el repo es público. Aquí no van códigos de reserva ni datos personales. */

const VIAJE = {
  auto: 712862,          // total Salfa, los dos
  rendimiento: 11,       // km por litro, estimado cargado y en ripio
  bencina: 1400,         // pesos por litro, estimado
  entradaParque: 3400    // Parque Patagonia, por persona, por confirmar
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

/* Días que se repiten en las tres rutas.
   camino: tramos de mapa.js que se recorren ese día. Con "-" adelante van de vuelta. */
const DIA_LLEGADA = { f: '2026-12-26', t: 'Llegar y comprar', camino: 'BBA_COY COY_CC', d: 'Auto a las 16:45. Gas, bencina y supermercado en Coyhaique. Dormimos en Cerro Castillo.', km: 153, h: '2 h 15', foto: ['cerro-castillo', 1], base: 'castillo' };
const DIA_TRANQUILO = { f: '2026-12-27', t: 'A Río Tranquilo', camino: 'CC_T', d: 'Bajamos parando en miradores. Tarde libre frente al lago.', km: 119, h: '2 h 45', foto: ['general-carrera', 0], base: 'tranquilo' };
const DIA_CAPILLAS = { f: '2026-12-28', t: 'Capillas en kayak', camino: 'T_EXP -T_EXP', d: 'Kayak temprano, que hay menos viento. En la tarde, mirador del Exploradores.', km: 104, h: '3 h', foto: ['capillas-marmol', 0], base: 'tranquilo' };
const DIA_FINAL = { f: '2027-01-07', t: 'Vuelta a Santiago', camino: '-BBA_CC', d: 'Salir a las 10:30. Lavar un poco el auto y entregarlo antes de las 12:30.', km: 72, h: '1 h', foto: ['carretera-austral', 2], base: null };

const RUTAS = {
  a: {
    letra: 'A', nombre: 'Hasta el fin del camino', foto: ['villa-ohiggins', 0],
    frase: "Llegamos al kilómetro final de la Austral, en Villa O'Higgins.",
    pro: 'Es la meta que teníamos desde el principio',
    contra: 'Los dos últimos días son largos de auto',
    sugerida: true,
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'B', 'VC', 'CO', 'TO', 'YU', 'OH'],
    dias: [
      DIA_LLEGADA, DIA_TRANQUILO, DIA_CAPILLAS,
      { f: '2026-12-29', t: 'El Baker', camino: 'T_B', d: 'Bertrand y la confluencia con el Neff. Día corto, para bajar revoluciones.', km: 62, h: '1 h 30', foto: ['puerto-bertrand', 3], base: 'bertrand' },
      { f: '2026-12-30', t: 'Valle Chacabuco', camino: 'B_VC', d: 'Guanacos por todos lados. Armamos carpa en el Parque Patagonia.', km: 47, h: '1 h 15', foto: ['parque-patagonia', 1], base: 'chacabuco' },
      { f: '2026-12-31', t: 'Lagunas Altas y Año Nuevo', d: 'El sendero grande del viaje, unas 7 u 8 horas. A la noche, los abrazos.', km: 0, h: '', foto: ['parque-patagonia', 5], base: 'anio' },
      { f: '2027-01-01', t: 'A Caleta Tortel', camino: 'VC_TO', d: 'Salir con el estanque lleno desde Cochrane. El pueblo sin calles.', km: 152, h: '3 h 45', foto: ['tortel', 0], base: 'tortel' },
      { f: '2027-01-02', t: 'Tortel a pie', d: 'Pasarelas, lluvia y café. Si hay bote, Isla de los Muertos.', km: 0, h: '', foto: ['tortel', 5], base: 'tortel' },
      { f: '2027-01-03', t: "Barcaza y O'Higgins", camino: 'TO_YU YU_RB RB_OH', d: 'Barcaza gratis en Puerto Yungay, por orden de llegada. Estar una hora antes.', km: 142, h: '3 h 30 + barcaza', foto: ['villa-ohiggins', 8], base: 'ohiggins' },
      { f: '2027-01-04', t: 'El fin del camino', d: 'Foto en el cartel final. Glaciar en bote o trekking por el pueblo.', km: 10, h: '', foto: ['villa-ohiggins', 2], base: 'ohiggins' },
      { f: '2027-01-05', t: 'Día largo 1', camino: '-RB_OH -YU_RB YU_CO', d: 'Barcaza de vuelta en la mañana y subimos hasta Cochrane.', km: 222, h: '5 h 45 + barcaza', foto: ['cochrane', 1], base: 'cochrane' },
      { f: '2027-01-06', t: 'Día largo 2', camino: 'CO_CC', d: 'Todo el lago de vuelta, con paradas. Última noche en Cerro Castillo.', km: 233, h: '5 h 30', foto: ['general-carrera', 6], base: 'castillo' },
      DIA_FINAL
    ]
  },
  b: {
    letra: 'B', nombre: 'Sin apuro', foto: ['confluencia-baker', 5],
    frase: 'Menos auto, más agua. Nos quedamos más noches en cada lugar.',
    pro: 'Hay días de sobra por si llueve',
    contra: "No llegamos a Villa O'Higgins",
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'G', 'B', 'VC', 'CO', 'TO'],
    dias: [
      DIA_LLEGADA, DIA_TRANQUILO, DIA_CAPILLAS,
      { f: '2026-12-29', t: 'Día comodín', d: 'Un tour grande con hielo o, si llovió el 28, las Capillas hoy.', km: 0, h: '', foto: ['exploradores', 1], base: 'tranquilo' },
      { f: '2026-12-30', t: 'El Baker', camino: 'T_B', d: 'Bertrand, la confluencia y, si nos tinca, rafting.', km: 62, h: '1 h 30', foto: ['puerto-bertrand', 3], base: 'bertrand' },
      { f: '2026-12-31', t: 'Chacabuco y Año Nuevo', camino: 'B_VC', d: 'Guanacos, carpa y los abrazos a la noche.', km: 47, h: '1 h 15', foto: ['parque-patagonia', 1], base: 'anio' },
      { f: '2027-01-01', t: 'Lagunas Altas', d: 'El sendero grande, unas 7 u 8 horas. Confirmar que el parque abra el 1.', km: 0, h: '', foto: ['parque-patagonia', 5], base: 'chacabuco' },
      { f: '2027-01-02', t: 'A Caleta Tortel', camino: 'VC_TO', d: 'Salir con el estanque lleno desde Cochrane. El pueblo sin calles.', km: 152, h: '3 h 45', foto: ['tortel', 0], base: 'tortel' },
      { f: '2027-01-03', t: 'Tortel a pie', d: 'Pasarelas, lluvia y café. Si hay bote, Isla de los Muertos.', km: 0, h: '', foto: ['tortel', 5], base: 'tortel' },
      { f: '2027-01-04', t: 'Subir a Guadal', camino: 'TO_G', d: 'Volvemos al lago. Cabaña y tinaja.', km: 197, h: '4 h 45', foto: ['general-carrera', 2], base: 'guadal' },
      { f: '2027-01-05', t: 'Nada', d: 'Un día entero sin planes. Libro, lago y siesta.', km: 0, h: '', foto: ['general-carrera', 5], base: 'guadal' },
      { f: '2027-01-06', t: 'A Cerro Castillo', camino: 'G_CC', d: 'Bordeando el lago. Última noche.', km: 178, h: '4 h 15', foto: ['cerro-castillo', 6], base: 'castillo' },
      DIA_FINAL
    ]
  },
  c: {
    letra: 'C', nombre: 'La vuelta al lago', foto: ['chile-chico', 4],
    frase: 'Le damos la vuelta completa al General Carrera y conocemos Jeinimeni.',
    pro: 'El paisaje cambia harto: del hielo al desierto',
    contra: 'La barcaza del lago cambia de empresa justo el 4 de enero',
    puntos: ['BBA', 'COY', 'CC', 'T', 'EXP', 'G', 'B', 'VC', 'CO', 'TO', 'CH', 'JE', 'IB'],
    dias: [
      DIA_LLEGADA, DIA_TRANQUILO, DIA_CAPILLAS,
      { f: '2026-12-29', t: 'El Baker', camino: 'T_B', d: 'Bertrand y la confluencia con el Neff. Día corto, para bajar revoluciones.', km: 62, h: '1 h 30', foto: ['puerto-bertrand', 3], base: 'bertrand' },
      { f: '2026-12-30', t: 'Valle Chacabuco', camino: 'B_VC', d: 'Guanacos por todos lados. Armamos carpa en el Parque Patagonia.', km: 47, h: '1 h 15', foto: ['parque-patagonia', 1], base: 'chacabuco' },
      { f: '2026-12-31', t: 'Lagunas Altas y Año Nuevo', d: 'El sendero grande del viaje, unas 7 u 8 horas. A la noche, los abrazos.', km: 0, h: '', foto: ['parque-patagonia', 5], base: 'anio' },
      { f: '2027-01-01', t: 'A Caleta Tortel', camino: 'VC_TO', d: 'Salir con el estanque lleno desde Cochrane. El pueblo sin calles.', km: 152, h: '3 h 45', foto: ['tortel', 0], base: 'tortel' },
      { f: '2027-01-02', t: 'Tortel a pie', d: 'Pasarelas, lluvia y café. Si hay bote, Isla de los Muertos.', km: 0, h: '', foto: ['tortel', 5], base: 'tortel' },
      { f: '2027-01-03', t: 'Subir a Guadal', camino: 'TO_G', d: 'Volvemos al lago. Cabaña y tinaja.', km: 197, h: '4 h 45', foto: ['general-carrera', 2], base: 'guadal' },
      { f: '2027-01-04', t: 'Las Llaves y Chile Chico', camino: 'G_CH', d: 'El camino con más curvas y mejor vista del lago.', km: 106, h: '2 h 30', foto: ['chile-chico', 3], base: 'chilechico' },
      { f: '2027-01-05', t: 'Jeinimeni', camino: 'CH_JE -CH_JE', d: 'Lagos turquesa y desierto. Día completo en el parque.', km: 106, h: '3 h', foto: ['chile-chico', 0], base: 'chilechico' },
      { f: '2027-01-06', t: 'Cruzar el lago', camino: 'CH_IB IB_CC', d: 'Barcaza a Puerto Ibáñez. Si no hay cupo, son unas 7 horas por tierra.', km: 38, h: '1 h + barcaza', foto: ['puerto-ibanez', 2], base: 'castillo' },
      DIA_FINAL
    ]
  }
};

/* Alojamiento por lugar. p = pesos por noche para los dos.
   est: true si es estimado. nota corta, para leer en voz alta. */
const CARPA = { tipo: 'carpa', n: 'Carpa', p: 20000, est: true, nota: 'Camping del lugar, unos $10 mil cada unx.' };
const BASES = {
  castillo: {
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
    lugar: 'Bertrand o Guadal', q: 'alojamiento Puerto Guadal',
    aviso: 'Están a unos 21 km entre sí. Sirve cualquiera de los dos.',
    op: [
      { tipo: 'techo', n: 'Cabañas Sol de la Patagonia', p: 80142, nota: '5,0, en Guadal. Se cancela gratis.', sug: true },
      { tipo: 'techo', n: 'Patagonia 47g', p: 112804, nota: '4,7. Con jacuzzi.' },
      CARPA
    ]
  },
  chacabuco: {
    lugar: 'Valle Chacabuco', q: 'camping West Winds Parque Patagonia',
    aviso: 'El camping funcionaría por orden de llegada. Confirmar con CONAF.',
    op: [
      { tipo: 'carpa', n: 'Camping West Winds', p: 20000, est: true, nota: 'Dentro del parque. Sin fogatas.', sug: true },
      { tipo: 'techo', n: 'Refugio Gaucho, en Cochrane', p: 52999, nota: '4,7, con desayuno. A 28 km del valle.' }
    ]
  },
  tortel: {
    lugar: 'Caleta Tortel', q: 'hospedaje Caleta Tortel',
    aviso: 'Nadie publica precio, hay que escribirles. Carpa no conviene: es puro cerro y llueve.',
    op: [
      { tipo: 'techo', n: 'Costanera Tortel Hostel', p: 50000, est: true, nota: '5,0 en Google.', sug: true },
      { tipo: 'techo', n: 'Hospedaje Albita', p: 50000, est: true, nota: '4,7 en Google.' },
      { tipo: 'techo', n: 'Cabañas Javi', p: 60000, est: true, nota: '4,9 en Google.' }
    ]
  },
  ohiggins: {
    lugar: "Villa O'Higgins", q: "alojamiento Villa O'Higgins",
    op: [
      { tipo: 'techo', n: 'Posada Paso Mayer', p: 60000, est: true, nota: '4,8. Huéspedes cuentan $25 a 30 mil cada unx.', sug: true },
      { tipo: 'techo', n: 'Puesto Canogas', p: 121429, nota: '4,6. Se cancela gratis.' },
      CARPA
    ]
  },
  cochrane: {
    lugar: 'Cochrane', q: 'alojamiento Cochrane Chile',
    op: [
      { tipo: 'techo', n: 'Refugio Gaucho', p: 52999, nota: '4,7, con desayuno.', sug: true },
      { tipo: 'techo', n: 'SURí refugios', p: 41020, nota: '5,0 en Google.' },
      CARPA
    ]
  },
  guadal: {
    lugar: 'Puerto Guadal', q: 'cabañas Puerto Guadal',
    op: [
      { tipo: 'techo', n: 'Cabañas Sol de la Patagonia', p: 80142, nota: '5,0. Se cancela gratis.', sug: true },
      { tipo: 'techo', n: 'Patagonia 47g', p: 112804, nota: '4,7. Con jacuzzi.' },
      CARPA
    ]
  },
  chilechico: {
    lugar: 'Chile Chico', q: 'alojamiento Chile Chico',
    op: [
      { tipo: 'techo', n: 'Pesca Aike', p: 59184, nota: '4,7 en Google.', sug: true },
      { tipo: 'techo', n: 'Campamento Ñandú', p: 63142, nota: '4,8 en Google.' },
      { tipo: 'techo', n: 'Ayres del Lago', p: 92602, nota: '4,8 en Google.' },
      CARPA
    ]
  }
};

/* Año Nuevo: también define dónde se duerme el 31 */
const ANIO = [
  { id: 'carpa', tipo: 'carpa', n: 'En carpa, en el valle', p: 20000, foto: ['parque-patagonia', 0], d: 'Cena en la cocinilla, Canada Dry y cero señal. Puede correr harto viento.', ojo: 'Confirmar con CONAF que el camping reciba gente el 31.', sug: true },
  { id: 'cochrane', tipo: 'techo', n: 'Con techo en Cochrane', p: 53000, foto: ['cochrane', 1], d: 'Ducha caliente y cama después del trekking. Cenamos algo rico en el pueblo.', ojo: 'Ver qué local abre esa noche.' },
  { id: 'tinaja', tipo: 'techo', n: 'Cabaña con agua caliente', p: 113000, foto: ['general-carrera', 6], d: 'Los abrazos en el jacuzzi, mirando el lago o el río.', ojo: 'Es volver unos 70 km hacia Guadal. Reservar ahora.' }
];

/* Actividades. p = pesos por persona */
const ACTIVIDADES = [
  { id: 'kayak', n: 'Capillas de Mármol en kayak', p: 60000, dur: '3 horas', foto: ['capillas-marmol', 6], d: 'El imperdible. Pedir el primer turno.', r: 'abc', sug: true, url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'explo', n: 'Mirador Exploradores', p: null, dur: 'medio día', foto: ['exploradores', 1], d: 'El glaciar desde arriba, en nuestro auto. Entrada por confirmar.', r: 'abc', sug: true },
  { id: 'glaciares', n: 'Valle Glaciares', p: 130000, dur: '7 a 9 horas', foto: ['exploradores', 2], d: 'Día completo con guía en la zona del Exploradores.', r: 'abc', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'sanrafael', n: 'Laguna San Rafael', p: 240000, dur: 'día completo', foto: ['exploradores', 3], d: 'Navegar entre témpanos. Es la más cara, lejos.', r: 'b', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'rafting', n: 'Rafting en el Baker', p: 100000, dur: '6 horas', foto: ['confluencia-baker', 0], d: 'Piden mínimo 3 personas, así que hay que sumarse a un grupo.', r: 'abc', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'lagunas', n: 'Sendero Lagunas Altas', p: 3400, dur: '7 a 8 horas', foto: ['parque-patagonia', 5], d: 'Casi gratis y con la mejor vista del valle. Entrada por internet.', r: 'abc', sug: true, url: 'https://www.pasesparques.cl' },
  { id: 'muertos', n: 'Isla de los Muertos', p: 36000, dur: 'medio día', foto: ['tortel', 7], d: 'En bote desde Tortel. Precio de referencia.', r: 'abc' },
  { id: 'ohiggins', n: "Glaciar O'Higgins en bote", p: 160000, dur: 'día completo', foto: ['villa-ohiggins', 0], d: 'Falta confirmar si navegan el 4 de enero y el precio.', r: 'a' },
  { id: 'jeinimeni', n: 'Parque Jeinimeni', p: null, dur: 'día completo', foto: ['chile-chico', 4], d: 'Lagos turquesa en medio del desierto. Entrada por confirmar.', r: 'c', sug: true }
];

/* Decisiones rápidas. comida define el estimado de plata por día y por persona */
const RAPIDAS = [
  { id: 'comida', q: '¿Cómo comemos?', op: [['cocinilla', 'Casi pura cocinilla'], ['mitad', 'Mitad y mitad'], ['afuera', 'Harto afuera']], nota: 'Mira cómo cambia el total de abajo.' },
  { id: 'maneja', q: '¿Quién maneja?', op: [['agus', 'Agus'], ['turnos', 'Nos turnamos']], nota: 'Si manejamos lxs dos, hay que agregar el segundo conductor en Salfa.' },
  { id: 'compras', q: '¿Dónde compramos la comida?', op: [['coy', 'Todo en Coyhaique'], ['stgo', 'Lo seco desde Santiago']], nota: 'El gas va sí o sí en Coyhaique: no se puede llevar en el avión.' },
  { id: 'plata', q: '¿Cómo pagamos allá?', op: [['fondo', 'Fondo común'], ['anotar', 'Anotamos y dividimos']], nota: 'Llevar efectivo. En los pueblos chicos no siempre hay tarjeta.' },
  { id: 'recuerdo', q: '¿Cómo lo guardamos?', op: [['libreta', 'Libreta'], ['polaroid', 'Polaroids'], ['video', 'Un segundo al día']], nota: 'Elegir uno para que de verdad lo hagamos.' }
];
const COMIDA = { cocinilla: 12000, mitad: 20000, afuera: 32000 };

/* Qué cerrar, en orden de urgencia.
   r: rutas donde aplica. act: solo si esa actividad no quedó en "no". */
const RESERVAS = [
  { id: 'vuelos', t: 'Revisar los vuelos de lxs dos en LATAM', d: 'Horas de ida y vuelta, y maletas.', q: 'ambos', url: 'https://www.latamairlines.com/cl/es/mis-viajes' },
  { id: 'r-tranquilo', base: 'tranquilo', q: 'agus' },
  { id: 'r-anio', anio: true, q: 'ambos' },
  { id: 'r-tortel', base: 'tortel', q: 'jo' },
  { id: 'kayak', act: 'kayak', t: 'Kayak Capillas, 28 dic, primer turno', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'r-ohiggins', base: 'ohiggins', q: 'jo' },
  { id: 'ohig-bote', act: 'ohiggins', r: 'a', t: "Preguntar por el bote al glaciar O'Higgins", d: 'Si navegan el 4 de enero y cuánto vale.', q: 'jo' },
  { id: 'barcaza-lago', r: 'c', t: 'Pedir cupo en la barcaza Chile Chico', d: 'Para el 6 de enero. Es solicitud, no asegura el cupo.', q: 'agus', url: 'https://www.navieraustral.cl/lago-general-carrera' },
  { id: 'r-bertrand', base: 'bertrand', q: 'agus' },
  { id: 'r-guadal', base: 'guadal', q: 'agus' },
  { id: 'r-chilechico', base: 'chilechico', q: 'jo' },
  { id: 'r-cochrane', base: 'cochrane', q: 'jo' },
  { id: 'r-castillo', base: 'castillo', q: 'agus' },
  { id: 'glaciares', act: 'glaciares', soloSi: true, t: 'Valle Glaciares', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
  { id: 'sanrafael', act: 'sanrafael', soloSi: true, r: 'b', t: 'Laguna San Rafael', d: 'El Puesto Expediciones.', q: 'agus', url: 'https://www.elpuestoexpediciones.cl' },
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
    ['maleta', 'Ver cómo va la maleta a la vuelta: el beneficio de la tarjeta vence el 31 de diciembre', 'agus']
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
