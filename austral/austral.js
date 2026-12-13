/* Austral 2.0 · lógica de la presentación
   Las decisiones se guardan en localStorage, en el aparato donde se responden.
   Para pasarlas a otro teléfono van dentro del link (después del #), sin servidor. */

const $ = (s, d = document) => d.querySelector(s);
const $$ = (s, d = document) => [...d.querySelectorAll(s)];
const CLAVE = 'austral-2-0';
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const QUIEN = { agus: 'agus', jo: 'jo', ambos: 'lxs dos' };
const NOMBRE = { agus: 'Agus', jo: 'Jo' };
const VOTO = { si: 'sí', quizas: 'quizás', no: 'no' };

/* ---------- Estado ---------- */
const vacio = () => ({ ruta: null, junta: null, rinde: VIAJE.rendimiento, noches: {}, anio: null, act: {}, votos: { jo: {}, agus: {} }, rapidas: {}, reservas: {}, check: {}, propios: [], firmas: {} });

/* Arma un estado válido a partir de lo guardado o de un link: solo pasa lo que reconoce */
function limpiar(x) {
  const e = vacio(), o = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  x = o(x);
  if (Object.hasOwn(RUTAS, x.ruta)) e.ruta = x.ruta;
  if (JUNTA.some(j => j.id === x.junta)) e.junta = x.junta;
  if (Number.isInteger(x.rinde) && x.rinde >= 9 && x.rinde <= 14) e.rinde = x.rinde;
  if (ANIO.some(a => a.id === x.anio)) e.anio = x.anio;
  Object.entries(o(x.noches)).forEach(([k, v]) => { const b = BASES[k.split('-')[0]]; if (/^[a-z]+-\d{4}-\d\d-\d\d$/.test(k) && b && b.op[v]) e.noches[k] = v; });
  ACTIVIDADES.forEach(({ id }) => {
    if (VOTO[o(x.act)[id]]) e.act[id] = x.act[id];
    ['jo', 'agus'].forEach(q => { const v = o(o(x.votos)[q])[id]; if (VOTO[v]) e.votos[q][id] = v; });
  });
  RAPIDAS.forEach(r => { const v = o(x.rapidas)[r.id]; if (r.op.some(([k]) => k === v)) e.rapidas[r.id] = v; });
  ['reservas', 'check'].forEach(g => Object.entries(o(x[g])).slice(0, 300).forEach(([k, v]) => {
    if (!/^[\w-]{1,40}$/.test(k) || k === '__proto__') return;
    v = o(v); e[g][k] = { ok: v.ok === true }; if (QUIEN[v.q]) e[g][k].q = v.q;
  }));
  if (Array.isArray(x.propios)) e.propios = x.propios.slice(0, 80).map(o).filter(p => /^p\d+$/.test(p.id) && CHECK.some(c => c.id === p.tab) && typeof p.t === 'string').map(p => ({ id: p.id, tab: p.tab, t: p.t.slice(0, 80), q: QUIEN[p.q] ? p.q : 'ambos' }));
  ['jo', 'agus'].forEach(q => { if (o(x.firmas)[q] === true) e.firmas[q] = true; });
  return e;
}
let E = vacio();
try { E = limpiar(JSON.parse(localStorage.getItem(CLAVE))); } catch (e) { /* sin datos o modo privado */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) { /* sigue sin guardar */ } };

/* ---------- Ayudas ---------- */
const miles = n => Math.round(n).toLocaleString('es-CL');
const pesos = n => '$' + miles(n);
const redondo = n => Math.round(n / 1000) * 1000;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const fecha = f => { const [a, m, d] = f.split('-').map(Number); return `${DIAS[new Date(a, m - 1, d).getDay()]} ${d} ${m === 12 ? 'dic' : 'ene'}`; };
const numero = f => +f.slice(8);
const foto = ([id, i], chica) => `fotos/${id}-${i}${chica ? '-c' : ''}.jpg`;
const bg = (f, chica) => `style="background-image:url(${foto(f, chica)})"`;
const otro = q => ({ agus: 'jo', jo: 'ambos', ambos: 'agus' }[q]);
const buscar = q => 'https://www.google.com/travel/search?q=' + encodeURIComponent(q);
const plural = (n, u, v) => `${n} ${n === 1 ? u : v}`;

const rutaId = () => E.ruta || 'a';
const ruta = () => RUTAS[rutaId()];
/* Juntarse o no cambia los días: cada ruta entrega los que corresponden */
const juntaId = () => E.junta || JUNTA.find(j => j.sug).id;
Object.values(RUTAS).forEach(r => Object.defineProperty(r, 'dias', { get: () => r.planes[juntaId()] }));
const kms = r => r.dias.reduce((s, d) => s + d.km, 0);
const enHoras = t => { const h = /(\d+) h(?: (\d+))?/.exec(t), m = /^(\d+) min/.exec(t); return h ? +h[1] + (+h[2] || 0) / 60 : m ? +m[1] / 60 : 0; };
const horas = r => Math.round(r.dias.reduce((s, d) => s + enHoras(d.h), 0));
/* Solo las actividades que caben de verdad en esta ruta */
const actividades = () => ACTIVIDADES.filter(a => a.r.includes(rutaId()) && !(a.sin || '').split(' ').includes(rutaId() + juntaId()));

/* Junta noches seguidas en el mismo lugar: cada grupo es una decisión */
function paradas(r = ruta()) {
  const res = [];
  r.dias.forEach(d => {
    if (!d.base) return;
    const u = res[res.length - 1];
    if (u && u.base === d.base) u.fechas.push(d.f);
    else res.push({ base: d.base, fechas: [d.f], id: d.base + '-' + d.f });
  });
  return res;
}
const anios = () => ANIO.filter(a => a.j.split(' ').includes(juntaId()));
const anioListo = () => anios().some(a => a.id === E.anio);
const anioElegido = () => anios().find(a => a.id === E.anio) || anios().find(a => a.sug);
/* Opción que vale para una parada: la elegida o, si falta, la sugerida */
function opcionDe(p) {
  if (p.base === 'anio') return { ...anioElegido(), decidida: anioListo() };
  const ops = BASES[p.base].op, i = E.noches[p.id];
  return { ...(ops[i] || ops.find(o => o.sug)), decidida: ops[i] !== undefined };
}
const rango = p => fecha(p.fechas[0]) + (p.fechas.length > 1 ? (p.fechas.length > 2 ? ' a ' : ' y ') + fecha(p.fechas[p.fechas.length - 1]) : '');
const nombreParada = p => (p.base === 'anio' ? 'Año Nuevo' : BASES[p.base].lugar);

/* Lo que falta por decidir: alimenta el menú, la barra de abajo y el acta */
function decisiones() {
  return [
    { lam: 'junta', n: 'Juntarse en Año Nuevo', ok: !!E.junta },
    { lam: 'ruta', n: 'La ruta', ok: !!E.ruta },
    { lam: 'actividades', n: 'Qué hacemos', ok: actividades().every(a => E.act[a.id]) },
    ...paradas().filter(p => p.base !== 'anio').map(p => ({ lam: 'dormir', parada: p.id, n: 'Dormir en ' + nombreParada(p) + ', ' + fecha(p.fechas[0]), ok: opcionDe(p).decidida })),
    { lam: 'anio', n: 'Dónde dormir el 31', ok: anioListo() },
    ...RAPIDAS.map(r => ({ lam: 'rapidas', n: r.q.replace(/[¿?]/g, ''), ok: !!E.rapidas[r.id] }))
  ];
}

/* ---------- Mapa: dibuja la ruta y mueve el auto ---------- */
const MAPA = { W: 520, H: 700, a: -45.47, b: -48.58, cx: -72.55 };
MAPA.k = MAPA.H / (MAPA.a - MAPA.b);
const X = lon => MAPA.W / 2 + (lon - MAPA.cx) * Math.cos(47 * Math.PI / 180) * MAPA.k;
const Y = lat => (MAPA.a - lat) * MAPA.k;
const linea = pts => pts.map(([lo, la], i) => (i ? 'L' : 'M') + X(lo).toFixed(1) + ' ' + Y(la).toFixed(1)).join('');
const puntosDe = camino => camino.split(' ').flatMap(k => (k[0] === '-' ? [...GEO.tramos[k.slice(1)]].reverse() : GEO.tramos[k]));

function crearMapa(svg, r, chico) {
  const agua = ['YU_RB', 'CH_IB'].filter(k => r.dias.some(d => (d.camino || '').includes(k)));
  let s = GEO.lagos.map(l => `<path class="lago" d="${linea(l)}Z"/>`).join('');
  s += Object.entries(GEO.tramos).filter(([k]) => !['YU_RB', 'CH_IB'].includes(k)).map(([, t]) => `<path class="camino" d="${linea(t)}"/>`).join('');
  s += agua.map(k => `<path class="agua" d="${linea(GEO.tramos[k])}"/>`).join('');
  s += r.dias.map((d, i) => (d.camino ? `<path class="hecho" data-d="${i}" d="${linea(puntosDe(d.camino))}"/>` : '')).join('');
  /* Suma los lugares donde se duerme, por si la junta cambió el camino */
  const puntos = [...new Set([...r.puntos, ...r.dias.map(d => (d.base === 'anio' ? null : PUNTO_BASE[d.base])).filter(Boolean)])];
  s += puntos.map(k => {
    const [la, lo, n, lado] = PUNTOS[k], x = X(lo), y = Y(la);
    if (chico) return `<circle cx="${x}" cy="${y}" r="5"/>`;
    const t = lado === 'izq' ? [x - 11, y + 4, 'end'] : lado === 'arriba' ? [x, y - 12, 'middle'] : [x + 11, y + 4, 'start'];
    return `<circle cx="${x}" cy="${y}" r="5"/><text x="${t[0]}" y="${t[1]}" text-anchor="${t[2]}">${n}</text>`;
  }).join('');
  if (chico) s += '<text class="aca"></text>';
  /* Auto visto desde arriba */
  s += `<g class="auto"><g transform="scale(${chico ? 1.7 : 1.15})"><rect x="-13" y="-7.5" width="26" height="15" rx="5" fill="#fff" stroke="#141414" stroke-width="2"/><rect x="2" y="-5" width="5" height="10" rx="1.5" fill="#141414"/><rect x="-9" y="-4.5" width="4" height="9" rx="1.5" fill="#141414"/></g></g>`;
  svg.setAttribute('viewBox', `0 0 ${MAPA.W} ${MAPA.H}`);
  svg.innerHTML = s;

  const auto = $('.auto', svg), aca = $('.aca', svg), tramos = r.dias.map((d, i) => $(`[data-d="${i}"]`, svg));
  const largo = tramos.map(t => (t ? t.getTotalLength() : 0));
  tramos.forEach((t, i) => { if (t) t.style.strokeDasharray = largo[i] + ' ' + (largo[i] + 20); });
  let turno = 0;
  const avance = (i, t) => { if (tramos[i]) { tramos[i].style.strokeDashoffset = largo[i] * (1 - t); tramos[i].style.visibility = t > 0 ? '' : 'hidden'; } };
  const ponerAuto = (i, t) => {
    if (!tramos[i]) return;
    const en = largo[i] * t, p = tramos[i].getPointAtLength(en), q = tramos[i].getPointAtLength(Math.min(largo[i], en + 3)), o = tramos[i].getPointAtLength(Math.max(0, en - 3));
    auto.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI})`);
  };
  const ultimo = i => { while (i > 0 && !tramos[i]) i--; return i; };
  function correr(desde, hasta, dura) {
    const mio = ++turno;
    tramos.forEach((t, i) => avance(i, i < desde ? 1 : 0));
    const total = largo.slice(desde, hasta + 1).reduce((a, b) => a + b, 0);
    if (!total) { ponerAuto(ultimo(hasta), 1); return; }
    if (QUIETO) { for (let i = desde; i <= hasta; i++) avance(i, 1); ponerAuto(ultimo(hasta), 1); return; }
    let t0 = null;
    ponerAuto(desde, 0);
    requestAnimationFrame(function paso(t) {
      if (mio !== turno) return;
      t0 = t0 ?? t;
      const u = Math.min(1, (t - t0) / dura), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
      let falta = e * total;
      for (let i = desde; i <= hasta; i++) {
        if (!largo[i]) continue;
        const f = Math.max(0, Math.min(1, falta / largo[i]));
        avance(i, f); if (f > 0) ponerAuto(i, f);
        falta -= largo[i];
      }
      if (u < 1) requestAnimationFrame(paso);
    });
  }
  return {
    todo: () => correr(0, r.dias.length - 1, 4200),
    dia(i) {
      correr(i, i, 2000);
      if (!aca) return;
      const [la, lo, n] = PUNTOS[r.dias[i].base === 'anio' && juntaId() === '31' ? 'T' : PUNTO_BASE[r.dias[i].base] || 'BBA'], x = X(lo), der = x < MAPA.W / 2;
      aca.textContent = n; aca.setAttribute('x', x + (der ? 24 : -24)); aca.setAttribute('y', Y(la) + 9); aca.setAttribute('text-anchor', der ? 'start' : 'end');
    }
  };
}

/* ---------- Ruta ---------- */
let mapaGrande, mapaChico;
function pintarRutas() {
  $('#rutas').innerHTML = Object.entries(RUTAS).map(([id, r]) => {
    const carpas = paradas(r).reduce((s, p) => s + (opcionDe(p).tipo === 'carpa' ? p.fechas.length : 0), 0);
    return `<button class="ruta ${E.ruta === id ? 'si' : ''}" data-ruta="${id}" aria-pressed="${E.ruta === id}">
      <span class="foto" ${bg(r.foto, 1)}></span>
      <span><b>${r.letra}. ${r.nombre}${r.sugerida ? '<span class="chip sug">sugerida</span>' : ''}</b>
      <em>${r.frase}</em><small>${r.pro}</small><small class="contra">${r.contra}</small>
      <span class="medidas"><span>${miles(kms(r))} km</span><span>${horas(r)} h de auto</span><span>${plural(carpas, 'noche', 'noches')} de carpa</span></span></span>
    </button>`;
  }).join('');
}
let mirandoRuta = null;
function verRuta(id) { if (id === mirandoRuta) return; mirandoRuta = id; mapaGrande = crearMapa($('#mapa'), RUTAS[id]); mapaGrande.todo(); }

/* ---------- El viaje, día por día ---------- */
const DURA = 5200;
let dia = 0, reloj = null, capa = 0, rutaViaje = null;
function armarViaje() {
  if (rutaViaje === rutaId() + juntaId()) return;
  rutaViaje = rutaId() + juntaId(); dia = 0;
  mapaChico = crearMapa($('#mapa-viaje'), ruta(), true);
  $('#linea-dias').innerHTML = ruta().dias.map((d, i) => `<button data-dia="${i}" aria-label="día ${i + 1}, ${fecha(d.f)}, ${esc(d.t)}">${numero(d.f)}</button>`).join('');
}
/* Cómo se reparte el día: auto, paseo y lo que queda libre */
function jornada(d) {
  const luz = d.luz || 15, auto = enHoras(d.h), libre = Math.max(0, luz - auto - d.v), n = x => `${x < 1 && x ? Math.round(x * 60) + ' min' : miles(Math.floor(x)) + ' h' + (x % 1 >= .2 ? ' ' + String(Math.round(x % 1 * 60)).padStart(2, '0') : '')}`;
  const p = [['auto', auto, d.km ? `${n(auto)} de auto, ${d.km} km${d.mas ? ' y ' + d.mas : ''}` : ''], ['paseo', d.v, d.v ? `${n(d.v)} de paseo` : ''], ['libre', libre, `${n(libre)} libres`]].filter(x => x[1] > 0 && x[2]);
  return `<div class="jornada"><i aria-hidden="true">${p.map(([c, v]) => `<em class="${c}" style="flex:${v}"></em>`).join('')}</i><div>${p.map(([c, , t]) => `<span class="${c}">${t}</span>`).join('')}</div></div>`;
}
function verDia(i) {
  const ds = ruta().dias, d = ds[dia = Math.max(0, Math.min(ds.length - 1, i))];
  const capas = [$('#viaje-a'), $('#viaje-b')];
  capa = 1 - capa;
  capas[capa].style.backgroundImage = `url(${foto(d.foto)})`;
  capas[capa].classList.add('ver'); capas[1 - capa].classList.remove('ver');
  if (ds[dia + 1]) new Image().src = foto(ds[dia + 1].foto);
  $('#viaje-texto').innerHTML = `<div class="cuando">día ${dia + 1} de ${ds.length}, ${fecha(d.f)}</div><h2>${d.t}</h2><p>${d.d}</p>${jornada(d)}`;
  $$('#linea-dias button').forEach((b, j) => { b.className = j < dia ? 'ido' : j === dia ? 'hoy' : ''; if (j === dia) b.setAttribute('aria-current', 'date'); else b.removeAttribute('aria-current'); });
  mapaChico.dia(dia);
}
function pausar() {
  clearTimeout(reloj); reloj = null;
  $('#viaje').classList.remove('andando');
  $('#pausa').textContent = '▶\uFE0E'; $('#pausa').setAttribute('aria-label', 'reproducir');
}
function andar() {
  clearTimeout(reloj);
  $('#viaje').classList.add('andando');
  $('#pausa').textContent = '❚❚'; $('#pausa').setAttribute('aria-label', 'pausar');
  reloj = setTimeout(() => { if (dia < ruta().dias.length - 1) { verDia(dia + 1); andar(); } else pausar(); }, DURA);
}

/* ---------- Actividades: cada unx vota a ciegas y después se cruzan ---------- */
let juego = null; /* null: inicio o resultado. 'jo' / 'agus': votando. 'pasar-jo' / 'pasar-agus': entregar el teléfono */
let verTodas = false;
const sinVotar = q => actividades().filter(a => !E.votos[q][a.id]);
const votoListo = q => !sinVotar(q).length;
const datoAct = a => `${a.p ? pesos(a.p) + ' cada unx' : 'en nuestro auto'}, ${a.dur}`;
/* Si coinciden, queda decidido solo. Lo que choca se conversa */
function cruzar() { actividades().forEach(({ id }) => { const j = E.votos.jo[id], a = E.votos.agus[id]; if (j && j === a && !E.act[id]) E.act[id] = j; }); }

function pintarJuego() {
  const caja = $('#juego');
  if (juego === 'jo' || juego === 'agus') return pintarMazo(caja);
  if (juego) {
    const q = juego.slice(6);
    caja.innerHTML = `<div class="contenido pasar" style="min-height:0"><h2>Pásale el teléfono a ${NOMBRE[q]}.</h2><p class="bajada">Sin mostrar lo que votaste. Al final se cruzan las respuestas.</p><div class="botones"><button class="boton acento" data-juega="${q}">soy ${NOMBRE[q]}, dale</button></div></div>`;
    return;
  }
  const listos = votoListo('jo') && votoListo('agus');
  if (!listos && !verTodas) {
    caja.innerHTML = `<h2>¿Qué hacemos? Voten a ciegas.</h2><div class="jugadores">${['jo', 'agus'].map(q => {
      const f = sinVotar(q).length, n = actividades().length;
      return `<button class="jugador ${q}" data-juega="${q}" ${f ? '' : 'disabled'}><b>${NOMBRE[q]}</b><span>${!f ? 'ya votó' : f === n ? `votar ${n} panoramas →` : `seguir, faltan ${f} →`}</span></button>`;
    }).join('')}</div><div class="juego-pie"><span class="nota">Cada unx desliza las cartas. Donde coincidan, queda decidido.</span><button class="texto-boton" data-todas="1">mejor decidirlo conversando</button></div>`;
    return;
  }
  const acts = actividades(), choca = a => { const j = E.votos.jo[a.id], g = E.votos.agus[a.id]; return j && g && j !== g; };
  const iguales = acts.filter(a => E.votos.jo[a.id] && E.votos.jo[a.id] === E.votos.agus[a.id]).length, falta = acts.filter(a => !E.act[a.id]).length;
  caja.innerHTML = `<h2>${!listos ? '¿Qué hacemos sí o sí?' : falta ? `Coinciden en ${iguales} de ${acts.length}. A conversar.` : iguales === acts.length ? 'Coinciden en todo. Increíble.' : 'Panoramas decididos.'}</h2>
  <div class="actividades">${acts.map(a => {
    const v = E.act[a.id], j = E.votos.jo[a.id], g = E.votos.agus[a.id];
    return `<article class="actividad ${v ? 'r-' + v : ''}"><span class="foto" ${bg(a.foto, 1)}></span>
      <div><div class="info"><b>${a.n}</b><span class="dato">${datoAct(a)}</span><p>${a.d}</p></div>
      ${j && g ? `<span class="cruce ${choca(a) && !v ? 'choca' : ''}">${choca(a) ? `Jo dijo ${VOTO[j]}, Agus ${VOTO[g]}` : `lxs dos dijeron ${VOTO[j]}`}</span>` : ''}
      <div class="votos" role="group" aria-label="${esc(a.n)}">${Object.entries(VOTO).map(([k, t]) => `<button class="${v === k ? 'si' : ''}" data-act="${a.id}" data-voto="${k}" aria-pressed="${v === k}">${t}</button>`).join('')}</div></div></article>`;
  }).join('')}</div><div class="juego-pie">${listos || Object.keys(E.votos.jo).length + Object.keys(E.votos.agus).length ? '<button class="texto-boton" data-revotar="1">votar de nuevo</button>' : '<button class="texto-boton" data-todas="">votar a ciegas</button>'}</div>`;
}
const carta = a => `<b>${a.n}</b><span class="dato">${datoAct(a)}</span>${a.d}`;
function pintarMazo(caja) {
  const q = juego, quedan = sinVotar(q), n = actividades().length;
  caja.innerHTML = `<div class="mesa"><div class="quien-juega"><h2>Vota ${NOMBRE[q]}</h2><p class="nota">${n - quedan.length + 1} de ${n}</p></div>
    <div><div class="mazo">${quedan.slice(0, 3).reverse().map((a, i, l) => { const z = l.length - 1 - i; return `<div class="carta ${z ? '' : 'primera'}" style="background-image:url(${foto(a.foto)});transform:translateY(${z * 11}px) scale(${1 - z * .045})" ${z ? 'aria-hidden="true"' : ''}><span class="voto v-si">sí</span><span class="voto v-no">no</span><span class="voto v-quizas">quizás</span><div>${carta(a)}</div></div>`; }).join('')}</div>
    <div class="mandos"><button class="no" data-tira="no">no</button><button data-tira="quizas">quizás</button><button class="si" data-tira="si">sí</button></div></div>
    <p class="ayuda">Desliza la carta:<br>derecha es sí,<br>izquierda es no,<br>arriba es quizás.</p></div>`;
  const c = $('.primera', caja); let de = null, dx = 0, dy = 0;
  const marca = () => {
    const v = dy < -70 && Math.abs(dx) < 90 ? 'quizas' : dx > 0 ? 'si' : 'no', f = v === 'quizas' ? -dy / 110 : Math.abs(dx) / 100;
    $$('.voto', c).forEach(x => { x.style.opacity = x.classList.contains('v-' + v) ? Math.min(1, f) : 0; });
    return f >= .9 ? v : null;
  };
  c.onpointerdown = e => { de = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); c.classList.add('mueve'); };
  c.onpointermove = e => { if (!de) return; dx = e.clientX - de[0]; dy = e.clientY - de[1]; c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 18}deg)`; marca(); };
  const suelta = () => { if (!de) return; de = null; c.classList.remove('mueve'); const v = marca(); if (v) tirar(v); else { dx = dy = 0; c.style.transform = ''; $$('.voto', c).forEach(x => { x.style.opacity = 0; }); } };
  c.onpointerup = suelta; c.onpointercancel = () => { dx = dy = 0; suelta(); };
}
let tirando = false;
function tirar(v) {
  const c = $('#juego .primera'); if (!c || tirando) return;
  tirando = true;
  const q = juego, a = sinVotar(q)[0];
  c.style.transform = v === 'si' ? 'translate(130%,-8%) rotate(24deg)' : v === 'no' ? 'translate(-130%,-8%) rotate(-24deg)' : 'translateY(-130%)';
  c.style.opacity = 0; $('.v-' + v, c).style.opacity = 1;
  setTimeout(() => {
    tirando = false; E.votos[q][a.id] = v;
    if (votoListo(q)) { const o = q === 'jo' ? 'agus' : 'jo'; juego = votoListo(o) ? null : 'pasar-' + o; if (!juego) { cruzar(); fiesta(); } }
    cambio();
  }, QUIETO ? 0 : 260);
}

/* ---------- Dormir ---------- */
const CASA = '<svg viewBox="0 0 60 74" aria-hidden="true"><path class="sombra" d="M43 20v-9h6v15z"/><path class="cuerpo" d="M10 74V40L30 20l20 20v34z"/><path class="sombra" d="M4 42 30 15l26 27-4 4-22-23L8 46z"/><path class="luz" d="M17 46h10v11H17zM33 46h10v11H33z"/><path class="sombra" d="M25 62h10v12H25z"/></svg>';
const TIENDA = '<svg viewBox="0 0 60 74" aria-hidden="true"><path class="sombra" d="M30 34 58 74H30z"/><path class="cuerpo" d="M30 34 2 74h56z"/><path class="luz" d="M30 42 19 74h22z"/><path class="sombra" d="M30 42v32h-4z"/></svg>';
let mirando = null, cambiada = null;
function pintarDormir() {
  const ps = paradas();
  if (!ps.some(p => p.id === mirando)) mirando = (ps.find(p => p.base !== 'anio' && !opcionDe(p).decidida) || ps[0]).id;
  $('#campamento').innerHTML = ps.map(p => {
    const o = opcionDe(p);
    return `<button class="grupo ${p.id === mirando ? 'mirando' : ''} ${o.decidida ? 'decidida' : ''} ${cambiada === p.id ? 'cambia' : ''}" style="grid-column:span ${p.fechas.length}" data-parada="${p.id}" aria-pressed="${p.id === mirando}" aria-label="${nombreParada(p)}, ${rango(p)}, ${o.tipo}${o.decidida ? ', decidido' : ', falta decidir'}"><span>${(o.tipo === 'carpa' ? TIENDA : CASA).repeat(p.fechas.length)}</span></button>`;
  }).join('');
  cambiada = null;
  let f = $('.fechas-noches'); if (!f) { f = document.createElement('div'); f.className = 'fechas-noches'; $('.noches').append(f); }
  f.innerHTML = ps.map(p => `<div style="grid-column:span ${p.fechas.length}"><i>${p.fechas.map(x => `<span>${numero(x)}</span>`).join('')}</i><b>${nombreParada(p)}</b></div>`).join('');

  const p = ps.find(x => x.id === mirando), caja = $('#opciones');
  const falta = ps.filter(x => x.base !== 'anio' && !opcionDe(x).decidida).length;
  if (p.base === 'anio') { caja.innerHTML = '<div class="cabeza-opciones"><h3>Año Nuevo, jue 31 dic</h3></div><p class="nota">Esa noche se decide aparte, en la lámina que viene.</p>'; return; }
  const b = BASES[p.base];
  caja.innerHTML = `<div class="cabeza-opciones"><h3>${b.lugar}, ${rango(p)}</h3><span class="nota">${falta ? plural(falta, 'parada por decidir', 'paradas por decidir') : 'Todas decididas'}</span></div>
    <div class="con-foto"><div class="foto" ${bg(b.foto, 1)} role="img" aria-label="${esc(b.lugar)}"></div><div class="opciones">${b.op.map((o, i) => `<button class="opcion ${E.noches[p.id] === i ? 'si' : ''}" data-opcion="${i}" aria-pressed="${E.noches[p.id] === i}"><b>${o.n}</b><small>${o.nota}</small><span class="precio">${o.est ? '≈ ' : ''}${pesos(o.p)}${o.sug ? '<span class="chip">sugerida</span>' : ''}</span></button>`).join('')}</div></div>
    <p class="nota" style="margin-top:12px">Precio por noche para lxs dos. ${b.aviso || ''} <a href="${buscar(b.q)}" target="_blank" rel="noopener">Ver más en Google</a></p>`;
}
/* Al elegir, pasa sola a la siguiente noche sin decidir */
function siguienteParada() {
  const ps = paradas(), i = ps.findIndex(p => p.id === mirando), orden = [...ps.slice(i + 1), ...ps.slice(0, i)];
  const s = orden.find(p => p.base !== 'anio' && !opcionDe(p).decidida);
  if (s) { const de = mirando; setTimeout(() => { if (mirando === de) { mirando = s.id; pintarDormir(); } }, 750); }
}

/* ---------- Año Nuevo y rápidas ---------- */
function pintarAnio() {
  $('#opciones-anio').innerHTML = anios().map(a => `<button class="anio ${E.anio === a.id ? 'si' : ''}" data-anio="${a.id}" aria-pressed="${E.anio === a.id}"><span class="foto" ${bg(a.foto)}></span>
    <span class="texto"><b>${a.n}</b><span>${a.d}</span><small>${a.ojo}</small><span class="pie-tarjeta"><span class="chip">≈ ${pesos(a.p)} lxs dos</span>${a.sug ? '<span class="chip sug">sugerida</span>' : ''}</span></span></button>`).join('');
}
function pintarRapidas() {
  $('#lista-rapidas').innerHTML = RAPIDAS.map(r => `<div class="rapida"><span class="foto" ${bg(r.foto, 1)}></span><b>${r.q}</b><small>${r.nota}</small><div class="ops">${r.op.map(([k, t]) => `<button class="${E.rapidas[r.id] === k ? 'si' : ''}" data-rapida="${r.id}" data-valor="${k}" aria-pressed="${E.rapidas[r.id] === k}">${t}</button>`).join('')}</div></div>`).join('');
}

/* ---------- Plata ---------- */
const bencina = km => km / E.rinde * VIAJE.bencina;
let entre = 1; /* 1: cada unx. 2: lxs dos */
function cuentas() {
  const ps = paradas(), km = kms(ruta()), comida = COMIDA[E.rapidas.comida || 'cocinilla'];
  const si = actividades().filter(a => E.act[a.id] === 'si' || (!E.act[a.id] && a.sug));
  const quizas = actividades().filter(a => E.act[a.id] === 'quizas').reduce((s, a) => s + (a.p || 0), 0);
  const g = [
    ['Auto', VIAJE.auto / 2, 'El total de Salfa, a medias'],
    ['Dormir', ps.reduce((s, p) => s + opcionDe(p).p * p.fechas.length, 0) / 2, ps.every(p => opcionDe(p).decidida) ? 'Todas las paradas decididas' : `${ps.filter(p => opcionDe(p).decidida).length} de ${ps.length} paradas decididas. El resto usa la sugerida`],
    ['Comida', comida * 13, `Estimado: ${pesos(comida)} al día cada unx`],
    ['Panoramas', si.reduce((s, a) => s + (a.p || 0), 0), si.map(a => a.n).join(', ') || 'Ninguno todavía'],
    ['Bencina', bencina(km) / 2, `${miles(km)} km a ${E.rinde} km por litro. Se ajusta en la lámina del auto`]
  ].map(([n, v, d]) => [n, redondo(v), d]);
  return { g, quizas, total: g.reduce((s, x) => s + x[1], 0) };
}
/* Cuenta de un número a otro */
const contando = new WeakMap();
function contar(el, hasta, texto) {
  const desde = contando.get(el)?.v ?? hasta, yo = { v: desde }; contando.set(el, yo);
  if (desde === hasta || QUIETO || document.hidden) { yo.v = hasta; el.textContent = texto(hasta); return; }
  let t0 = null;
  requestAnimationFrame(function paso(t) {
    if (contando.get(el) !== yo) return;
    t0 = t0 ?? t; const u = Math.min(1, (t - t0) / 600);
    yo.v = u < 1 ? desde + (hasta - desde) * (1 - (1 - u) ** 3) : hasta;
    el.textContent = texto(yo.v); if (u < 1) requestAnimationFrame(paso);
  });
}
let ultimoTotal = null;
function pintarPlata() {
  const { g, total, quizas } = cuentas(), mayor = Math.max(...g.map(x => x[1]));
  contar($('#total'), total * entre, v => pesos(v));
  $('#alterna-plata').innerHTML = [[1, 'cada unx'], [2, 'lxs dos']].map(([k, t]) => `<button data-entre="${k}" class="${entre === k ? 'si' : ''}" aria-pressed="${entre === k}">${t}</button>`).join('');
  $('#gastos').innerHTML = [...g].sort((a, b) => b[1] - a[1]).map(([n, v, d]) => `<div class="gasto"><b>${n}</b><span class="monto">${pesos(v * entre)}</span><i><em style="width:${(v / mayor * 100).toFixed(1)}%"></em></i><small>${esc(d)}</small></div>`).join('');
  $('#nota-plata').textContent = (quizas ? `Si hacemos todos los "quizás", súmale ${pesos(quizas * entre)}. ` : '') + 'Es un aproximado, con precios vistos el 12 y 13 de diciembre. Comida, bencina y camping son estimados. Aparte queda la garantía del auto, que se bloquea en la tarjeta.';
  /* Barra de abajo: total en vivo y cuánto cambió */
  contar($('#vivo-total'), total, v => pesos(v) + ' c/u');
  if (ultimoTotal !== null && ultimoTotal !== total) {
    const d = $('#vivo-delta'), dif = total - ultimoTotal;
    d.textContent = (dif > 0 ? '+' : '−') + pesos(Math.abs(dif)); d.classList.remove('salta'); void d.offsetWidth; d.classList.add('salta');
  }
  ultimoTotal = total;
  const f = decisiones().filter(x => !x.ok).length;
  $('#vivo-falta').textContent = f ? plural(f, 'decisión pendiente', 'decisiones pendientes') : 'todo decidido';
}

/* ---------- Reservas y checklist ---------- */
let filtro = 'todos', pestana = CHECK[0].id, recien = null;
function listaReservas() {
  const ps = paradas();
  return RESERVAS.flatMap(x => {
    if (x.r && !x.r.includes(rutaId())) return [];
    if (x.junta && juntaId() === 'no') return [];
    if (x.act) {
      const a = ACTIVIDADES.find(y => y.id === x.act), v = E.act[x.act];
      if (!actividades().includes(a) || v === 'no' || (x.soloSi && v !== 'si' && v !== 'quizas')) return [];
    }
    if (x.anio) {
      const a = anioElegido();
      return [{ ...x, t: 'Dormir el 31: ' + a.n[0].toLowerCase() + a.n.slice(1), d: a.ojo, url: { carpa: 'https://www.conaf.cl', cochrane: buscar('alojamiento Cochrane Chile'), tinaja: buscar('Patagonia 47g Puerto Guadal'), cerca: buscar('cabañas Puerto Río Tranquilo'), cuatro: buscar('cabaña 4 personas Puerto Río Tranquilo'), camping31: buscar('camping Puerto Río Tranquilo') }[a.id] }];
    }
    if (x.base) return ps.filter(p => p.base === x.base).map(p => {
      const o = opcionDe(p), l = BASES[p.base].lugar;
      return { ...x, id: p.id, t: `${l}, ${rango(p)}`, d: o.n + (o.decidida ? '' : ' (sugerida, falta decidir)'), url: buscar(o.n === 'Carpa' ? 'camping ' + l : o.n + ' ' + l) };
    });
    return [x];
  });
}
const itemsDe = c => [...c.items.map(([id, t, q]) => ({ id, t, q })), ...E.propios.filter(p => p.tab === c.id).map(p => ({ ...p, propio: true }))];
const estado = (g, x) => ({ ok: !!(E[g][x.id] || {}).ok, q: (E[g][x.id] || {}).q || x.q });
const pasa = q => filtro === 'todos' || q === filtro || q === 'ambos';
const tarea = (g, x) => {
  const { ok, q } = estado(g, x), id = esc(x.id);
  return `<div class="tarea ${ok ? 'ok' : ''} ${recien === x.id ? 'recien' : ''}"><button class="tick" data-tick="${g}" data-id="${id}" aria-pressed="${ok}" aria-label="listo: ${esc(x.t)}">✓</button>
    <span class="txt">${x.url ? `<a href="${esc(x.url)}" ${x.url.startsWith('tel') ? '' : 'target="_blank" rel="noopener"'}>${esc(x.t)}</a>` : esc(x.t)}${x.d ? `<small>${esc(x.d)}</small>` : ''}${x.propio ? `<br><button class="quitar" data-borrar="${id}">quitar</button>` : ''}</span>
    <button class="quien ${q}" data-quien="${g}" data-id="${id}" aria-label="lo hace ${QUIEN[q]}, tocar para cambiar">${QUIEN[q]}</button></div>`;
};
const MOCHILA = 'M62 78c0-34 22-50 58-50s58 16 58 50v150c0 16-10 26-26 26H88c-16 0-26-10-26-26z';
function pintarListas() {
  $$('[data-filtro]').forEach(f => { f.innerHTML = [['todos', 'todo'], ['jo', 'jo'], ['agus', 'agus']].map(([k, t]) => `<button data-ver="${k}" class="${filtro === k ? 'si' : ''}" aria-pressed="${filtro === k}">${t}</button>`).join(''); });
  const vis = (g, l) => l.filter(x => pasa(estado(g, x).q) || recien === x.id).map(x => tarea(g, x)).join('') || '<p class="vacio">Nada por acá con ese filtro.</p>';
  $('#reservas').innerHTML = vis('reservas', listaReservas());
  $('#pestanas').innerHTML = CHECK.map(c => { const l = itemsDe(c); return `<button class="${c.id === pestana ? 'si' : ''}" aria-pressed="${c.id === pestana}" data-pestana="${c.id}">${c.n}<small>${l.filter(x => estado('check', x).ok).length}/${l.length}</small></button>`; }).join('');
  $('#check').innerHTML = vis('check', itemsDe(CHECK.find(c => c.id === pestana)));
  recien = null;
  /* La mochila se llena a medida que marcan cosas */
  const todo = CHECK.flatMap(itemsDe), hechas = todo.filter(x => estado('check', x).ok).length, lleno = hechas / todo.length, alto = 226 * lleno;
  if (!$('#mochila svg')) $('#mochila').innerHTML = `<svg viewBox="0 0 240 272" aria-hidden="true"><defs><clipPath id="corte"><path d="${MOCHILA}"/></clipPath></defs><path class="tela" d="${MOCHILA}"/><g clip-path="url(#corte)"><rect class="lleno" x="50" width="140" height="226" style="transition:y .8s cubic-bezier(.2,.7,.2,1)"/></g><path class="trazo" d="${MOCHILA}M92 30c0-28 56-28 56 0M62 96c38 20 78 20 116 0M120 110v26M62 150c-20 4-24 14-24 34v34c0 10 8 16 24 16M178 150c20 4 24 14 24 34v34c0 10-8 16-24 16M86 170h68v54H86zM86 186h68"/></svg><div><b></b><span></span></div>`;
  $('#mochila .lleno').style.y = (254 - alto) + 'px'; $('#mochila .lleno').setAttribute('y', 254 - alto);
  $('#mochila b').textContent = Math.round(lleno * 100) + ' %'; $('#mochila span').textContent = `${hechas} de ${todo.length} cosas listas`;
}

/* ---------- Vuelos y maletas ---------- */
const VUELOS = [
  { n: 'ida', f: 'sáb 26 dic', de: 'SCL', a: 'BBA', sale: '13:57', llega: '16:15', lugar: ['Santiago', 'Balmaceda'], pie: 'El auto nos espera a las 16:45.' },
  { n: 'vuelta', f: 'jue 7 ene', de: 'BBA', a: 'SCL', sale: '13:58', llega: '16:18', lugar: ['Balmaceda', 'Santiago'], pie: 'Antes, entregar el auto a las 12:30.' }
];
const MALETAS = { jo: [['comprada', 'La de Jo en la ida es comprada.'], ['comprada', 'La de Jo en la vuelta también es comprada.']], agus: [['gratis', 'La de Agus en la ida sale gratis por la WorldMember, hasta fin de año.'], ['comprada', 'La de Agus en la vuelta es comprada: el 7 de enero ya no corre el beneficio.']] };
const AVION = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/></svg>';
const BOLSO = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M8 6V2h8v4h3a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm2 0h4V4h-4z"/></svg>';
$('#pasajes').innerHTML = VUELOS.map(v => `<article class="pasaje"><div class="pasaje-alto"><span class="dato">${v.n}, ${v.f}</span><span class="dato">LATAM Basic</span></div>
  <div class="pasaje-ruta"><div><b>${v.de}</b><span>${v.lugar[0]}</span><strong>${v.sale}</strong></div><div class="vuela ${v.n}"><i></i><span>${AVION}</span></div><div><b>${v.a}</b><span>${v.lugar[1]}</span><strong>${v.llega}</strong></div></div><p>${v.pie}</p></article>`).join('');
$('#maletas').innerHTML = `<span></span><small>ida</small><small>vuelta</small>` + ['jo', 'agus'].map(q => `<b>${NOMBRE[q]}</b>` + MALETAS[q].map(([t], i) => `<button data-maleta="${q}-${i}" class="${t}">${BOLSO}<span>${t}</span></button>`).join('')).join('');

/* ---------- El auto y la bencina ---------- */
const AUTO = [['crosstrek-0', 'por delante'], ['crosstrek-1', 'por atrás'], ['crosstrek-2', 'por dentro']];
let vistaAuto = 0;
function pintarAuto() {
  $('#auto-foto').style.backgroundImage = `url(fotos/${AUTO[vistaAuto][0]}.jpg)`;
  $('#auto-minis').innerHTML = AUTO.map(([k, t], i) => `<button data-vista="${i}" class="${i === vistaAuto ? 'si' : ''}" aria-pressed="${i === vistaAuto}"><span class="foto" style="background-image:url(fotos/${k}-c.jpg)"></span>${t}</button>`).join('');
  const km = kms(ruta()), litros = km / E.rinde, n = litros / VIAJE.estanque;
  contar($('#bencina-total'), redondo(bencina(km)), v => pesos(v));
  $('#rinde').value = E.rinde; $('#rinde-texto').textContent = `${E.rinde} km por litro`;
  $('#bencina-detalle').textContent = `${miles(km)} km con la ruta ${ruta().letra}: ${miles(litros)} litros, ${n.toLocaleString('es-CL', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} estanques, a unos ${pesos(VIAJE.bencina)} el litro.`;
  /* Dibujo: un estanque por columna, se llenan según lo que se gasta */
  if (!$('#estanque rect')) $('#estanque').innerHTML = [0, 1, 2].map(k => `<rect x="${k * 32 + 1}" y="6" width="26" height="108" rx="7" fill="#ddd"/><rect class="nivel" x="${k * 32 + 1}" width="26" rx="7" fill="#c4552d"/>`).join('');
  $$('#estanque .nivel').forEach((v, k) => { const a = 108 * Math.max(0, Math.min(1, n - k)); v.setAttribute('y', 114 - a); v.setAttribute('height', a); });
}
$('#rinde').addEventListener('input', e => { E.rinde = +e.target.value; guardar(); pintarAuto(); pintarPlata(); pintarActa(); });

/* ---------- Tiempos reales ---------- */
let calma = 0;
function pintarTiempos() {
  $('#alterna-tiempos').innerHTML = ['a la rápida', 'con calma'].map((t, i) => `<button data-calma="${i}" class="${calma === i ? 'si' : ''}" aria-pressed="${calma === i}">${t}</button>`).join('');
  if (!$('.tiempo')) $('#lista-tiempos').innerHTML = TIEMPOS.map(t => `<article class="tiempo"><div class="foto" ${bg(t.foto, 1)}>${t.nota ? `<span class="chip sug">${t.nota}</span>` : ''}</div><div><small>${t.n}</small><b></b><i><em></em></i><p></p></div></article>`).join('');
  $$('.tiempo').forEach((c, i) => { const [h, t, d] = TIEMPOS[i][calma ? 'b' : 'a']; $('b', c).textContent = t; $('p', c).textContent = d; $('em', c).style.width = h / 12 * 100 + '%'; });
}

/* ---------- Juntarse en Año Nuevo ---------- */
function pintarJunta() {
  $('#opciones-junta').innerHTML = JUNTA.map(j => `<button class="junta ${E.junta === j.id ? 'si' : ''}" data-junta="${j.id}" aria-pressed="${E.junta === j.id}"><span class="foto" ${bg(j.foto, 1)}></span><span class="texto"><b>${j.n}${j.sug ? '<span class="chip sug">sugerida</span>' : ''}</b><span>${j.d}</span><small>${j.pro}</small><small class="contra">${j.contra}</small></span></button>`).join('');
  const el31 = juntaId() === '31' ? 'tranquilo' : { carpa: 'chacabuco', cochrane: 'cochrane', tinaja: 'guadal' }[anioElegido().id];
  const nuestra = Object.fromEntries(ruta().dias.map(d => [d.f, d.base === 'anio' ? el31 : d.base])), fs = Object.keys(AMIGXS), iguales = fs.filter(f => nuestra[f] === AMIGXS[f]);
  const fila = (n, de) => `<b>${n}</b>${fs.map(f => `<span class="${iguales.includes(f) ? 'junto' : ''}">${CORTO[de[f]]}</span>`).join('')}`;
  $('#cruces').innerHTML = `<b>noche del</b>${fs.map(f => `<i>${numero(f)}</i>`).join('')}${fila('ellxs', AMIGXS)}${fila('lxs dos', nuestra)}`;
  const mas = kms(ruta()) - ruta().planes.no.reduce((s, d) => s + d.km, 0);
  $('#nota-junta').textContent = `Con la ruta ${ruta().letra}, ${iguales.length ? `coincidimos ${plural(iguales.length, 'noche', 'noches')}` : 'no coincidimos ninguna noche'}${juntaId() === 'no' ? '.' : mas ? `, y son ${miles(mas)} km más que sin juntarnos.` : ', sin sumar kilómetros.'}`;
}

/* ---------- Acta y firmas ---------- */
function resumen() {
  const lista = k => actividades().filter(a => E.act[a.id] === k).map(a => a.n);
  const rap = id => { const o = RAPIDAS.find(y => y.id === id).op.find(([k]) => k === E.rapidas[id]); return o ? o[1] : null; };
  return [
    ['Junta de Año Nuevo', E.junta ? JUNTA.find(j => j.id === E.junta).n : null, 'junta'],
    ['Ruta', E.ruta ? `${ruta().letra}. ${ruta().nombre}` : null, 'ruta'],
    ['Panoramas', lista('si').length ? lista('si') : actividades().every(a => E.act[a.id]) ? 'ninguno fijo' : null, 'actividades'],
    ['Quizás', lista('quizas').length ? lista('quizas') : 'nada', 'actividades'],
    ...paradas().map(p => { const o = opcionDe(p); return [p.base === 'anio' ? 'Dormir el 31' : `${nombreParada(p)}, ${rango(p)}`, o.decidida ? o.n : null, p.base === 'anio' ? 'anio' : 'dormir', p.id]; }),
    ['Comida', rap('comida'), 'rapidas'], ['Maneja', rap('maneja'), 'rapidas'], ['Compras', rap('compras'), 'rapidas'], ['Plata allá', rap('plata'), 'rapidas'], ['Recuerdo', rap('recuerdo'), 'rapidas'],
    ['Cada unx', '≈ ' + pesos(cuentas().total) + ' sin vuelos', 'plata']
  ];
}
function pintarActa() {
  const n = decisiones().filter(x => !x.ok).length, f = E.firmas;
  $('#acta-titulo').textContent = n ? `${n === 1 ? 'Falta 1 decisión' : `Faltan ${n} decisiones`}. Después se firma.` : f.jo && f.agus ? 'Firmado. Nos vamos.' : 'Está todo. Solo falta firmar.';
  $('#acta-datos').innerHTML = resumen().map(([k, v, lam, p]) => `<div><span>${k}</span>${v === null ? `<button data-a-lamina="${lam}" ${p ? `data-a-parada="${p}"` : ''}>decidir</button>` : Array.isArray(v) ? v.map(esc).join('<br>') : esc(v)}</div>`).join('');
  $('#firmas').innerHTML = ['jo', 'agus'].map(q => `<button class="firma ${f[q] ? 'firmada' : ''}" data-firma="${q}" aria-pressed="${!!f[q]}">${f[q] ? `<b>${NOMBRE[q]}</b><small>firmado</small>` : `<span>${NOMBRE[q]}: mantén apretado para firmar</span>`}</button>`).join('');
  $('#timbre').classList.toggle('puesto', !!(f.jo && f.agus));
}
function firmar(q) {
  E.firmas[q] = !E.firmas[q]; if (!E.firmas[q]) delete E.firmas[q];
  cambio();
  if (E.firmas.jo && E.firmas.agus) { const t = $('#timbre'); t.classList.remove('golpe'); void t.offsetWidth; t.classList.add('golpe'); fiesta(); }
}
let apretando = null, recienFirmado = 0;
const soltarFirma = () => { clearTimeout(apretando); apretando = null; $$('.firma.apretando').forEach(f => f.classList.remove('apretando')); };
document.addEventListener('pointerdown', e => {
  const f = e.target.closest('.firma'); if (!f || f.classList.contains('firmada')) return;
  f.classList.add('apretando'); apretando = setTimeout(() => { soltarFirma(); recienFirmado = Date.now(); firmar(f.dataset.firma); }, 900);
});
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, soltarFirma));
document.addEventListener('contextmenu', e => { if (e.target.closest('.firma, .carta')) e.preventDefault(); });

/* ---------- Copiar y mandar ---------- */
function textoNota() {
  const l = ['AUSTRAL 2.0', '26 dic al 7 ene', ''], caja = (g, x) => { const s = estado(g, x); return `${s.ok ? '[x]' : '[ ]'} ${x.t} (${QUIEN[s.q]})`; };
  resumen().forEach(([k, v]) => l.push(`${k}: ${v === null ? 'por decidir' : Array.isArray(v) ? v.join(', ') : v}`));
  l.push('', 'RESERVAR', ...listaReservas().map(x => caja('reservas', { ...x, t: x.t + (x.d ? '. ' + x.d.replace(/\.$/, '') : '') })));
  CHECK.forEach(c => l.push('', c.n.toUpperCase(), ...itemsDe(c).map(x => caja('check', x))));
  return l.join('\n');
}
async function alPortapapeles(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select();
    const ok = document.execCommand('copy'); a.remove(); return ok;
  }
}
const aTexto = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deTexto = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
async function mandar() {
  const url = location.href.split('#')[0] + '#d=' + aTexto(E), aviso = $('#aviso-acta');
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ title: 'Austral 2.0', url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  aviso.textContent = await alPortapapeles(url) ? 'Link copiado. Al abrirlo en otro aparato aparecen estas mismas decisiones.' : 'No se pudo copiar en este navegador.';
}

/* Pregunta con dos salidas */
function preguntar(t, d, si, hacer) {
  $('#pregunta-t').textContent = t; $('#pregunta-d').textContent = d; $('#pregunta-si').textContent = si;
  const p = $('#pregunta'); $('#pregunta-no').onclick = () => p.close(); $('#pregunta-si').onclick = () => { p.close(); hacer(); }; p.showModal();
}

/* ---------- Fuegos y lluvia ---------- */
let chispas = [];
function fiesta(x = .5, y = .36) {
  if (QUIETO) return;
  const c = $('#fiesta'), k = Math.min(2, devicePixelRatio || 1), g = c.getContext('2d'), corre = chispas.length > 0;
  c.width = innerWidth * k; c.height = innerHeight * k;
  [[x, y, 0], [x - .24, y + .1, 16], [x + .24, y - .06, 30]].forEach(([a, b, espera]) => { for (let i = 0; i < 46; i++) { const r = Math.PI * 2 * i / 46, v = 2.5 + Math.random() * 5.5; chispas.push({ x: a * innerWidth, y: b * innerHeight, vx: Math.cos(r) * v, vy: Math.sin(r) * v, vida: 66 + Math.random() * 30, espera, color: ['#c4552d', '#ffd696', '#f4f1ea', '#e58a63'][i % 4] }); } });
  if (corre) return;
  requestAnimationFrame(function paso() {
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); g.lineCap = 'round'; g.lineWidth = 3;
    chispas = chispas.filter(p => {
      if (p.espera-- > 0) return true;
      const ax = p.x, ay = p.y; p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .07; p.vida--;
      g.globalAlpha = Math.max(0, Math.min(1, p.vida / 40)); g.strokeStyle = p.color; g.beginPath(); g.moveTo(ax - p.vx, ay - p.vy); g.lineTo(p.x, p.y); g.stroke();
      return p.vida > 0;
    });
    if (chispas.length) requestAnimationFrame(paso); else g.clearRect(0, 0, innerWidth, innerHeight);
  });
}
let lloviendo = 0;
function llover(si) {
  const mio = ++lloviendo; if (!si || QUIETO) return;
  const c = $('#gotas'), g = c.getContext('2d'); let w = 0, h = 0, gotas = [];
  requestAnimationFrame(function paso() {
    if (mio !== lloviendo) return;
    if (w !== c.clientWidth || h !== c.clientHeight) { w = c.width = c.clientWidth; h = c.height = c.clientHeight; gotas = Array.from({ length: Math.round(w / 8) }, () => ({ x: Math.random() * (w + 100), y: Math.random() * h, l: 10 + Math.random() * 18 })); }
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(170,200,212,.28)'; g.lineWidth = 1.2; g.beginPath();
    gotas.forEach(p => { p.y += p.l * .62; p.x -= p.l * .1; if (p.y > h) { p.y = -20; p.x = Math.random() * (w + 100); } g.moveTo(p.x, p.y); g.lineTo(p.x - p.l * .16, p.y + p.l); });
    g.stroke(); requestAnimationFrame(paso);
  });
}

/* ---------- Pintar ---------- */
function pintarTodo() {
  const f = document.activeElement, huella = f && f.dataset && Object.keys(f.dataset).length ? f.tagName.toLowerCase() + Object.entries(f.dataset).filter(([k]) => k !== 'a').map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}="${CSS.escape(v)}"]`).join('') : null;
  pintarJunta(); pintarAuto(); pintarRutas(); pintarJuego(); pintarDormir(); pintarAnio(); pintarRapidas(); pintarPlata(); pintarListas(); pintarActa();
  /* Devuelve el foco a lo que se acaba de tocar, para usarlo con teclado */
  if (huella && !document.activeElement.matches('input')) $$(huella, laminas[actual]).at(0)?.focus({ preventScroll: true });
}
const cambio = () => { guardar(); pintarTodo(); };

/* ---------- Navegación ---------- */
const laminas = $$('.lamina');
let actual = -1;
const indice = id => laminas.findIndex(l => l.id === id);
function ir(n, historial = true) {
  n = Math.max(0, Math.min(laminas.length - 1, n)); if (n === actual) return;
  document.body.classList.toggle('directo', actual === -1 && n > 0);
  const antes = laminas[actual]?.id; actual = n;
  laminas.forEach((l, i) => { l.classList.toggle('activa', i === n); l.classList.toggle('paso', i < n); l.inert = i !== n; });
  const l = laminas[n]; l.scrollTop = 0;
  document.body.classList.toggle('osc', l.classList.contains('oscura')); document.body.classList.toggle('plena-activa', l.classList.contains('plena'));
  $$('#avance button').forEach((b, i) => { b.classList.toggle('hecha', i <= n); if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('#contador').textContent = `${n + 1}/${laminas.length}`;
  $('#marcador').classList.toggle('oculto', n < indice('junta')); /* la plata aparece cuando se empieza a decidir */
  $('#antes').disabled = n === 0; $('#despues').disabled = n === laminas.length - 1;
  $('#sigue').textContent = laminas[n + 1]?.dataset.nombre || ''; $('#despues').setAttribute('aria-label', 'siguiente: ' + $('#sigue').textContent);
  if (historial) try { history.replaceState(null, '', '#' + l.id); } catch (e) { /* abierto como archivo */ }
  /* Cada lámina con vida propia parte al entrar y para al salir */
  if (antes === 'viaje') pausar();
  chispas = [];
  llover(l.id === 'lluvia');
  if (l.id === 'ruta') { mirandoRuta = null; verRuta(rutaId()); }
  if (l.id === 'viaje') { armarViaje(); verDia(dia === ruta().dias.length - 1 ? 0 : dia); if (QUIETO) pausar(); else andar(); }
  if (l.id === 'portada') $('#cortar').classList.remove('cortado');
}
$('#avance').innerHTML = laminas.map((l, i) => `<button data-ir="${i}" title="${l.dataset.nombre}" aria-label="${l.dataset.nombre}"></button>`).join('');
$('#antes').onclick = () => ir(actual - 1);
$('#despues').onclick = () => ir(actual + 1);
$('#cortar').onclick = () => { $('#cortar').classList.add('cortado'); setTimeout(() => ir(1), QUIETO ? 0 : 520); };
$('#pausa').onclick = () => { if (reloj) pausar(); else { if (dia === ruta().dias.length - 1) verDia(0); andar(); } };

document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea') || e.metaKey || e.ctrlKey || e.altKey || $('dialog[open]')) return;
  const id = laminas[actual].id;
  /* Votando: las flechas tiran la carta */
  if (id === 'actividades' && (juego === 'jo' || juego === 'agus')) {
    const v = { ArrowRight: 'si', ArrowLeft: 'no', ArrowUp: 'quizas' }[e.key];
    if (v) { e.preventDefault(); if (!e.repeat) tirar(v); return; }
    if (e.key === 'Escape') { juego = null; pintarJuego(); return; }
  }
  if (id === 'viaje' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); pausar(); verDia(dia + (e.key === 'ArrowDown' ? 1 : -1)); return; }
  if (e.target.matches('.firma') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (!e.repeat) firmar(e.target.dataset.firma); return; }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') ir(actual + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') ir(actual - 1);
  else if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); ir(actual + 1); }
});
/* Deslizar en el teléfono, salvo donde el dedo ya sirve para otra cosa */
let toque = null;
document.addEventListener('touchstart', e => { toque = e.touches.length > 1 || e.target.closest('.mazo, .pestanas, .firma, .linea-dias, input, dialog') ? null : [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!toque) return;
  const dx = e.changedTouches[0].clientX - toque[0], dy = e.changedTouches[0].clientY - toque[1]; toque = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) ir(actual + (dx < 0 ? 1 : -1));
});

/* ---------- Menú ---------- */
function abrirMenu() {
  const ds = decisiones();
  $('#menu-lista').innerHTML = laminas.map((l, i) => {
    const m = ds.filter(d => d.lam === l.id), f = m.filter(d => !d.ok).length;
    return `<button data-ir="${i}"><span>${l.dataset.nombre}</span>${m.length ? `<small class="${f ? 'falta' : ''}">${f ? 'falta decidir' : 'listo'}</small>` : ''}</button>`;
  }).join('');
  $('#creditos').hidden = true; $('#menu').showModal();
}
$('#abrir-menu').onclick = abrirMenu;
$('#marcador').onclick = () => { const f = decisiones().find(d => !d.ok); if (!f) return ir(indice('acta')); if (f.parada) { mirando = f.parada; pintarDormir(); } if (laminas[actual].id === f.lam) abrirMenu(); else ir(indice(f.lam)); };
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); }));
$('#ver-creditos').onclick = () => {
  const c = $('#creditos'); c.hidden = !c.hidden;
  c.innerHTML = Object.values(FOTOS).map(([n, a, l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n || 'Foto')}. ${esc(a)}, ${esc(l)}</a>`).join('') + '<p>Fotos de Wikimedia Commons, reducidas de tamaño. Mapa: © colaboradores de OpenStreetMap, ODbL.</p>';
};
$('#reiniciar').onclick = () => { $('#menu').close(); preguntar('¿Empezar de cero?', 'Se borran las decisiones, los votos y todo lo marcado en este aparato.', 'sí, borrar todo', () => { E = vacio(); mirando = null; juego = null; verTodas = false; rutaViaje = null; cambio(); ir(0); }); };
$('#guardar-offline').onclick = async () => {
  const a = $('#aviso-menu'); if (!('serviceWorker' in navigator) || !('caches' in window)) { a.textContent = 'Este navegador no lo permite.'; return; }
  a.textContent = 'Guardando, son unos 14 MB...';
  try {
    await navigator.serviceWorker.ready;
    const c = await caches.open('austral-fotos'), l = ['fotos/portada.jpg', ...Object.keys(FOTOS).flatMap(k => [`fotos/${k}.jpg`, `fotos/${k}-c.jpg`])];
    for (let i = 0; i < l.length; i += 8) { await Promise.all(l.slice(i, i + 8).map(async u => { if (!await c.match(u)) await c.add(u); })); a.textContent = `Guardando, ${Math.round(Math.min(l.length, i + 8) / l.length * 100)} %`; }
    a.textContent = 'Listo. Se puede abrir sin señal en este aparato, en este mismo navegador.';
  } catch (e) { a.textContent = 'No se pudo guardar completo. Prueba con mejor señal.'; }
};

/* ---------- Clics en decisiones ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.ir !== undefined) { $('#menu').close(); return ir(+d.ir); }
  if (d.aLamina) { if (d.aParada) { mirando = d.aParada; pintarDormir(); } return ir(indice(d.aLamina)); }
  if (d.maleta) { const [q, i] = d.maleta.split('-'); $$('[data-maleta]').forEach(x => x.classList.toggle('si', x === b)); $('#nota-maletas').textContent = MALETAS[q][i][1]; return; }
  if (d.vista !== undefined) { vistaAuto = +d.vista; return pintarAuto(); }
  if (d.calma !== undefined) { calma = +d.calma; return pintarTiempos(); }
  if (d.dia !== undefined) { pausar(); return verDia(+d.dia); }
  if (d.parada) { mirando = d.parada; return pintarDormir(); }
  if (d.pestana) { pestana = d.pestana; return pintarListas(); }
  if (d.ver) { filtro = d.ver; return pintarListas(); }
  if (d.entre) { entre = +d.entre; return pintarPlata(); }
  if (d.juega) { juego = d.juega; return pintarJuego(); }
  if (d.tira) return tirar(d.tira);
  if (d.todas !== undefined) { verTodas = !!d.todas; return pintarJuego(); }
  if (d.revotar) return preguntar('¿Votar de nuevo?', 'Se borran los votos y lo decidido en panoramas.', 'sí, de nuevo', () => { E.votos = { jo: {}, agus: {} }; E.act = {}; verTodas = false; juego = null; cambio(); });
  if (d.firma) { if (E.firmas[d.firma] && Date.now() - recienFirmado > 700) firmar(d.firma); return; }
  /* Tocar de nuevo lo elegido lo deja sin decidir */
  if (d.junta) { E.junta = E.junta === d.junta ? null : d.junta; dia = 0; mirando = null; juego = null; if (E.junta && E.junta !== 'no') { const r = b.getBoundingClientRect(); fiesta((r.left + r.width / 2) / innerWidth, .3); } }
  else if (d.ruta) { E.ruta = E.ruta === d.ruta ? null : d.ruta; dia = 0; verRuta(rutaId()); }
  else if (d.opcion) { const i = +d.opcion; cambiada = mirando; if (E.noches[mirando] === i) delete E.noches[mirando]; else { E.noches[mirando] = i; siguienteParada(); } }
  else if (d.anio) { E.anio = E.anio === d.anio ? null : d.anio; if (E.anio) { const r = b.getBoundingClientRect(); fiesta((r.left + r.width / 2) / innerWidth, .3); } }
  else if (d.act) { if (E.act[d.act] === d.voto) delete E.act[d.act]; else E.act[d.act] = d.voto; }
  else if (d.rapida) { if (E.rapidas[d.rapida] === d.valor) delete E.rapidas[d.rapida]; else E.rapidas[d.rapida] = d.valor; }
  else if (d.tick) { const x = E[d.tick][d.id] = E[d.tick][d.id] || {}; x.ok = !x.ok; if (x.ok) { recien = d.id; if (d.tick === 'check' && CHECK.flatMap(itemsDe).every(i => estado('check', i).ok)) fiesta(); } }
  else if (d.quien) { const l = d.quien === 'check' ? CHECK.flatMap(itemsDe) : listaReservas(), x = E[d.quien][d.id] = E[d.quien][d.id] || {}; x.q = otro(x.q || l.find(i => i.id === d.id).q); recien = d.id; }
  else if (d.borrar) { E.propios = E.propios.filter(p => p.id !== d.borrar); delete E.check[d.borrar]; }
  else return;
  cambio();
});
/* Pasar el mouse por una ruta la muestra en el mapa */
$('#rutas').addEventListener('pointerover', e => { const r = e.target.closest('[data-ruta]'); if (r && e.pointerType === 'mouse') verRuta(r.dataset.ruta); });
$('#rutas').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') verRuta(rutaId()); });
$('#agregar').addEventListener('submit', e => {
  e.preventDefault(); const t = $('#nuevo').value.trim(); if (!t) return;
  E.propios.push({ id: 'p' + Date.now(), tab: pestana, t, q: NOMBRE[pestana] ? pestana : 'ambos' }); $('#nuevo').value = ''; cambio();
});
$('#copiar').onclick = async () => { $('#aviso-acta').textContent = await alPortapapeles(textoNota()) ? 'Copiado. Pégalo en la nota de lxs dos.' : 'No se pudo copiar en este navegador.'; };
$('#mandar').onclick = mandar;

/* ---------- Partida ---------- */
laminas.forEach(l => $$('[data-a]', l).forEach((x, i) => x.style.setProperty('--i', i)));
$('#viaje').style.setProperty('--dura', DURA + 'ms');
const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
const quedan = Math.round((new Date(2026, 11, 26) - hoy) / 864e5);
$('#cuenta').textContent = quedan > 0 ? plural(quedan, 'día', 'días') : quedan === 0 ? 'es hoy' : 'ya partimos';

function partir() {
  const h = location.hash.slice(1);
  if (h.startsWith('d=')) {
    let otroE = null; try { otroE = limpiar(deTexto(h.slice(2))); } catch (e) { /* link cortado */ }
    const usar = () => { E = otroE; mirando = null; rutaViaje = null; juego = null; verTodas = false; cambio(); actual = -1; ir(indice('acta')); };
    ir(0);
    if (!otroE) return;
    if (JSON.stringify(E) === JSON.stringify(vacio())) usar();
    else if (JSON.stringify(limpiar(E)) !== JSON.stringify(otroE)) preguntar('Llegaron decisiones de otro aparato', 'Si las usas, reemplazan lo que hay guardado acá.', 'usar las que llegaron', usar);
    else ir(indice('acta'));
    return;
  }
  ir(Math.max(0, indice(h)));
}
pintarTiempos(); pintarTodo(); partir();
addEventListener('hashchange', () => { if (location.hash.startsWith('#d=')) partir(); else { const i = indice(location.hash.slice(1)); if (i >= 0) ir(i); } });
/* Sin señal: solo actúa dentro de /austral/ */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
