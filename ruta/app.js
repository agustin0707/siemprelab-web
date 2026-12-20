/* Ruta Austral. Los datos están en datos.js, el trazado y los créditos en mapa.js. */
{
const DIAS=DIAS_B,NOCHES=NOCHES_B,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NS=Object.fromEntries(NOCHES.map(n=>[n.id,n])),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const plata=n=>'$'+Math.round(n).toLocaleString('es-CL'),mil=n=>plata(Math.round(n/1000)*1000),lnk=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const CH=x=>encodeURIComponent(x+(/Chile|Aysén/.test(x)?'':', Aysén, Chile'));
const ruta=g=>`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${CH(g[0])}&destination=${CH(g.at(-1))}${g.length>2?'&waypoints='+g.slice(1,-1).map(CH).join('%7C'):''}`;
const lugar=m=>'https://www.google.com/maps/search/?api=1&query='+(Array.isArray(m)?m.join('%2C'):CH(m));
const num=d=>d.f.split(' ')[1],sem=d=>d.f.split(' ')[0],SEM={lun:'lunes',mar:'martes',mié:'miércoles',jue:'jueves',vie:'viernes',sáb:'sábado',dom:'domingo'};
const FL='<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',FI='<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
/* Cuenta regresiva: el día local contra el 26 de diciembre */
const hoy=new Date(),dias=Math.round((new Date(2026,11,26)-new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()))/864e5),enViaje=dias<=0&&dias>-DIAS.length;
$('#cuenta').innerHTML=dias>0?`<b>${dias}</b>${dias===1?'día para partir':'días para partir'}`:enViaje?`<b>${1-dias}</b>de ${DIAS.length} días de viaje`:'Ya volvieron';
/* Resumen */
const PORT=['coyhaique-0','exploradores-1','capillas-marmol-0','chile-chico-0','confluencia-baker-5','parque-patagonia-5','tortel-9','villa-ohiggins-8','ripio-0','tamango','rafting','cerro-castillo-6','carretera-austral-2'];
$('#comp').innerHTML=DIAS.map((d,i)=>`<a href="#dia-${num(d)}" class="${[2,5,7].includes(i)?'an':''}"><img src="fotos/c/${PORT[i]}.jpg" alt="" loading="lazy"><time><b>${num(d)}</b>${sem(d)} ${d.f.split(' ')[2]}</time><div><strong>${d.t}</strong><small>${d.noche?'Duermen en '+d.a:'Avión a las 13:58'}<br>${d.km} km, ${d.h}</small></div></a>`).join('');
const kms=D=>D.reduce((a,d)=>a+d.km,0),bencina=km=>km/11*1650/2;
const horas=Math.round(DIAS.reduce((a,d)=>a+(+(/(\d+) h/.exec(d.h)||[])[1]||0)*60+(+(/h (\d+)/.exec(d.h)||/^(\d+) min/.exec(d.h)||[])[1]||0),0)/60);
$('#resumen').textContent=`${kms(DIAS).toLocaleString('es-CL')} km y unas ${horas} horas de auto en 13 días. Toquen un día para verlo completo.`;
$('#gida').href=ruta(RUTA.ida);$('#gvuelta').href=ruta(RUTA.vuelta);
/* Mapa: acerca al tramo del día y lo dibuja en el sentido del viaje */
const K=47*Math.PI/180,k=200,X=o=>210+(o+72.6)*Math.cos(K)*k,Y=a=>(-45.43-a)*k,pts=c=>c.map(([o,a],i)=>(i?'L':'M')+X(o).toFixed(1)+' '+Y(a).toFixed(1)).join('');
const PT=[['Balmaceda',-71.69,-45.916,1],['Coyhaique',-72.068,-45.571,-1],['Cerro Castillo',-72.164,-46.121,-1],['Río Tranquilo',-72.674,-46.624,-1],['Exploradores',-73.148,-46.514,-1,-10],['Chile Chico',-71.722,-46.541,-1,-14],['Jeinimeni',-72,-46.834,1],['Guadal',-72.704,-46.844,1,14],['Bertrand',-72.803,-46.998,-1],['Cochrane',-72.573,-47.254,1],['Tortel',-73.533,-47.796,-1,-12],["Villa O'Higgins",-72.56,-48.468,-1]];
const mapa=$('#mapa'),TODO=[-20,-10,460,660];let vista=TODO,lejos=false,animo=0;
mapa.innerHTML=GEO.lagos.map(l=>`<path d="${pts(l)}Z" fill="var(--agua)"/>`).join('')+[...new Set(DIAS.flatMap(d=>d.tr))].map(t=>`<path class="via" d="${pts(GEO.tramos[t])}"/>`).join('')+'<g id="hoy"></g>'+PT.map(([n,o,a])=>`<circle class="pt" cx="${X(o)}" cy="${Y(a)}"/><text>${n}</text>`).join('');
const letras=[...mapa.querySelectorAll('text')];
function poner0(v){vista=v;const r=mapa.getBoundingClientRect(),u=Math.max(v[2]/(r.width||400),v[3]/(r.height||500));mapa.setAttribute('viewBox',v.join(' '));mapa.style.setProperty('--u',u);
  letras.forEach((t,i)=>{const[,o,a,s,dy=0]=PT[i];t.setAttribute('x',X(o)+s*13*u);t.setAttribute('y',Y(a)+(4+dy)*u);t.setAttribute('text-anchor',s<0?'end':'start');
    /* Los nombres que quedarían cortados en el borde se esconden */
    const largo=(PT[i][0].length*7.6+16)*u,x0=X(o)+(s<0?-largo:0),ex=(r.width||400)*u,cx=v[0]+v[2]/2;t.style.visibility=x0<cx-ex/2||x0+largo>cx+ex/2?'hidden':''})}
function encuadre(d){const P=d.tr.flatMap(t=>GEO.tramos[t]).concat(d.noche?[NS[d.noche].pt]:[]),x=P.map(p=>X(p[0])),y=P.map(p=>Y(p[1])),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),e=Math.max(...y),w=Math.max(b-a,90)*1.7,h=Math.max(e-c,120)*1.35;return[(a+b-w)/2,(c+e-h)/2,w,h]}
function volar(a){cancelAnimationFrame(animo);if(quieto||document.hidden)return poner0(a);const de=vista,t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/750)),q=1-(1-p)**3;poner0(de.map((v,i)=>v+(a[i]-v)*q));if(p<1)animo=requestAnimationFrame(f)})(t0)}
function dibujar(i){const d=DIAS[i];let cur=i?NS[DIAS[i-1].noche].pt:GEO.tramos.BBA_COY[0],t=.35;const lej=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2;
  let h=d.tr.map(n=>{let c=GEO.tramos[n];if(lej(c.at(-1),cur)<lej(c[0],cur))c=[...c].reverse();cur=c.at(-1);const L=c.reduce((s,p,j)=>j?s+Math.sqrt(lej(p,c[j-1])):0,0),s=Math.max(.2,Math.min(1.1,L*1.1)),r=`<path class="hoy" pathLength="1" d="${pts(c)}" style="--t:${s.toFixed(2)}s;--d:${t.toFixed(2)}s"/>`;t+=s;return r}).join('');
  h+=d.l.filter(x=>!x.c&&x[3].t==='ver'&&Array.isArray(x[3].m)).map(x=>`<circle class="par" style="--d:${t.toFixed(2)}s" cx="${X(x[3].m[1])}" cy="${Y(x[3].m[0])}"/>`).join('');
  if(d.noche)h+=`<circle class="cama" style="--d:${t.toFixed(2)}s" cx="${X(NS[d.noche].pt[0])}" cy="${Y(NS[d.noche].pt[1])}"/>`;$('#hoy').innerHTML=h}
$('#zoom').onclick=()=>{lejos=!lejos;$('#zoom').textContent=lejos?'Acercar al día':'Ver toda la ruta';volar(lejos?TODO:encuadre(DIAS[act]))};
new ResizeObserver(()=>poner0(vista)).observe(mapa);
/* Días */
const pie=f=>PIE[f]||FOTOS[f]?.[0]||'';
const linea=x=>{if(x.c)return`<li class="cam"><div>${String(x.c[0]).replace('.',',')} km, ${x.c[1]}</div></li>`;const[h,t,s,e]=x;
  const lk=(e.u?lnk(e.u,e.b):'')+(e.m?lnk(lugar(e.m),'Abrir en Maps'):'');
  return`<li class="${e.t}"><time>${h}</time><i></i><div><h4>${t}${e.o?' <span class="sub">(opcional)</span>':''}</h4>${s?`<p>${s}</p>`:''}${e.$?`<p><strong>${e.$}</strong></p>`:''}${e.q?`<p class="sub">Por confirmar: ${e.q}.</p>`:''}${lk?`<div class="lk">${lk}</div>`:''}</div></li>`};
$('#ir').innerHTML=DIAS.map((d,i)=>`<button id="t-${num(d)}" data-i="${i}" aria-pressed="false" aria-label="${SEM[sem(d)]} ${num(d)}, ${d.t}">${sem(d)}<b>${num(d)}</b></button>`).join('');
let act=-1;
function verDia(i,ir){if(i<0||i>=DIAS.length)return;
  if(i!==act){const d=DIAS[i],s=act<0?0:i>act?1:-1,paso=(j,T)=>DIAS[j]?`<button data-i="${j}" data-ir="1">${T==='Anterior'?FI:''}<span><small>${T}, ${sem(DIAS[j])} ${num(DIAS[j])}</small>${DIAS[j].t}</span>${T==='Siguiente'?FL:''}</button>`:'';act=i;
    $('#dias').innerHTML=`<article class="dia" id="dia-${num(d)}" style="--s:${s}"><div class="cab"><time>${SEM[sem(d)]}<b>${num(d).padStart(2,'0')}</b>${d.f.split(' ')[2]==='ene'?'enero':'diciembre'}</time><div><h3>${d.t}</h3><p><strong>${d.de===d.a?d.a:`${d.de} a ${d.a}`}</strong>, ${d.km} km, ${d.h}</p><p>${d.d}</p></div></div><div class="fotos">${d.fotos.map((f,j)=>`<button class="foto" data-foto="${j}" aria-label="Agrandar foto${pie(f)?': '+pie(f):''}"><img src="fotos/${f}.jpg" alt="${pie(f)||d.t}">${pie(f)?`<span>${pie(f)}</span>`:''}</button>`).join('')}</div><div class="ley"><span><i style="background:var(--ac)"></i>Parada en el camino</span><span><i></i>Panorama</span><span><i style="border-radius:3px"></i>Dormir</span></div><ol class="hh">${d.l.map(linea).join('')}</ol><div class="pie"><p id="costodia"></p><div class="row">${d.noche?`<a class="btn" href="#n-${d.noche}" id="camadia"></a>`:''}<a class="btn" href="${ruta(d.g)}" target="_blank" rel="noopener">Ruta del día en Maps</a></div></div><div class="pasos">${paso(i-1,'Anterior')}${paso(i+1,'Siguiente')}</div></article>`;
    $$('#ir button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const b=$('#ir').children[i],c=$('#ir');c.scrollTo({left:b.offsetLeft-c.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:quieto?'auto':'smooth'});
    dibujar(i);if(!lejos)s?volar(encuadre(d)):poner0(encuadre(d));costoDia()}
  if(ir)$('#viaje').scrollIntoView()}
/* Fotos en grande */
const visor=$('#visor');let vi=0;
function foto(j){const F=DIAS[act].fotos;vi=(j+F.length)%F.length;const im=visor.querySelector('img'),n=im.cloneNode();n.src=`fotos/${F[vi]}.jpg`;n.alt=pie(F[vi])||DIAS[act].t;im.replaceWith(n);visor.querySelector('p').textContent=`${n.alt} (${vi+1} de ${F.length})`;$('#vprev').hidden=$('#vnext').hidden=F.length<2}
$('#vprev').onclick=()=>foto(vi-1);$('#vnext').onclick=()=>foto(vi+1);$('#vcerrar').onclick=()=>visor.close();
visor.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')foto(vi-1);if(e.key==='ArrowRight')foto(vi+1)});
let tx=0;visor.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});visor.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)foto(vi+(dx<0?1:-1))});
/* Estado */
const MODOS={mezcla:'Mezcla recomendada',techo:'Todo con techo',carpa:'Todo en camping'};
let est={modo:'carpa','listo-eq-carpa':true},db=null;const pend={},cola={},LLAVE='ruta-austral';
const modo=()=>est.modo||'mezcla',comida=()=>est.comida||'mitad',hay=id=>est['listo-'+id]===true;
const reco=n=>n.op.find(o=>o[1]===(modo()==='techo'?'h':modo()==='carpa'?'c':n.mix)),elegida=n=>n.op.find(o=>o[0]===est['dormir-'+n.id]),cama=n=>elegida(n)||reco(n);
const IDS=CHECK.flatMap(([,,it,dos])=>it.flatMap(([id])=>dos?[id+'-a',id+'-j']:[id]));
const VALIDOS=new Set(IDS.map(i=>'listo-eq-'+i).concat(LISTA.map(l=>'listo-'+l[0])));
const vale=(c,v)=>c.startsWith('dormir-')?!!NS[c.slice(7)]?.op.some(o=>o[0]===v):c==='modo'?Object.hasOwn(MODOS,v):c==='comida'?Object.hasOwn(COSTO.comida,v):VALIDOS.has(c)&&v===true;
const filtra=g=>Object.fromEntries(Object.entries(g||{}).filter(([c,v])=>vale(c,v)));
const local=()=>{try{localStorage.setItem(LLAVE,JSON.stringify(est))}catch(e){}},estado=t=>$$('.estado').forEach(e=>e.textContent=t);
try{const g=JSON.parse(localStorage.getItem(LLAVE));if(g)est=filtra(g)}catch(e){}
function guardar(c){pend[c]={v:est[c]??null};local();if(!db)return;estado('Guardando…');
  cola[c]=(cola[c]||Promise.resolve()).then(async()=>{if(!(c in pend))return;const x=pend[c];
    try{await db.doc('viaje/'+c).set({v:x.v,at:Date.now()});if(pend[c]===x)delete pend[c];if(!Object.keys(pend).length)estado('Guardado.')}catch(e){estado('No se pudo guardar en línea. Queda en este aparato.')}})}
const poner=(c,v)=>{if(v==null)delete est[c];else est[c]=v;guardar(c);pintar()};
/* Dormir */
const enlaces=(n,o)=>{const e=o[5],a=[],[,m1,d1]=n.ini.split('-'),[,m2,d2]=n.fin.split('-'),mes=m=>m==='01'?'enero':'diciembre',fe=`checkin=${n.ini}&checkout=${n.fin}&group_adults=2&no_rooms=1&selected_currency=CLP`;
  if(e.b)a.push(lnk(`https://www.booking.com/hotel/cl/${e.b}.es.html?${fe}`,'Ver en Booking'));
  if(e.s)a.push(lnk(`https://www.booking.com/searchresults.es.html?ss=${encodeURIComponent(e.s)}&${fe}`,'Buscar en Booking'));
  if(e.w)a.push(CONSULTAS[e.w]?lnk('https://wa.me/'+e.w,'WhatsApp'):lnk(`https://wa.me/${e.w}?text=${encodeURIComponent(`Hola, ¿tienen espacio para 2 personas ${o[1]==='c'?'en carpa':'en pieza'}, llegando el ${+d1} de ${mes(m1)} y saliendo el ${+d2} de ${mes(m2)}? Andamos en auto. ¿Cuánto sale por noche y cómo se reserva?`)}`,'WhatsApp'));
  if(e.u)a.push(lnk(e.u,'Su página'));a.push(lnk(lugar(e.m||`${o[0].split(',')[0].replace('Tiny house en','Camping').replace('Tiendas de','Refugio')} ${n.l.split(',')[0]}`),'Maps'));return a.join('')};
const opcion=(n,o)=>{const i=n.op.indexOf(o),si=elegida(n)===o,c=CONSULTAS[o[5].w];return`<div class="opc ${si?'si':''}"><button class="op" id="b-${n.id}-${i}" data-c="dormir-${n.id}" data-v="${o[0]}" aria-pressed="${si}"><i></i><span>${si?'<em>Elegida</em>':o===reco(n)?'<em>Recomendada</em>':''}${o[0]}<small>${o[3]}</small></span><b>${o[4]?'~':''}${plata(o[2])}</b></button>${c?`<p class="cons ${c[1]?'ya':''}">${c[0]}.</p>`:''}<div class="lk">${enlaces(n,o)}</div></div>`};
$('#noches').innerHTML=NOCHES.map(n=>`<section class="noche" id="n-${n.id}"><header><h3>${n.l}</h3><b>${n.f}, ${n.n===1?'1 noche':n.n+' noches'}</b></header><p class="${n.urge?'urg':'sub'}">${n.nota}</p><div class="top"></div><details><summary></summary><div></div></details></section>`).join('');
const firma={};
function pintarNoches(){for(const n of NOCHES){const t=cama(n),f=t[0]+!!elegida(n)+modo();if(firma[n.id]===f)continue;firma[n.id]=f;const s=$('#n-'+n.id),resto=n.op.filter(o=>o!==t),orden=[['h','Hostal o cabaña'],['c','Camping']];if(t[1]==='c')orden.reverse();
  s.querySelector('.top').innerHTML=opcion(n,t);s.querySelector('summary').innerHTML=`Ver ${resto.length} opciones más, desde ${plata(Math.min(...resto.map(o=>o[2])))}${FL}`;
  s.querySelector('details div').innerHTML=orden.map(([k,T])=>{const r=resto.filter(o=>o[1]===k);return r.length?`<h4>${T}</h4>${r.map(o=>opcion(n,o)).join('')}`:''}).join('')}}
$('#urge').innerHTML=URGE;
/* Plata, construida una vez para que las barras se muevan */
const FILAS={auto:['Auto','13 días, la mitad'],com:['Comida',''],pan:['Panoramas','kayak, bote, rafting y parques'],ben:['Bencina','la mitad'],dor:['Dormir','12 noches']};
$('#barras').innerHTML=Object.entries(FILAS).map(([c,f])=>`<div class="bar" id="f-${c}"><span>${f[0]}<small>${f[1]}</small></span><i></i><b></b></div>`).join('');
const botones=(O,c,p)=>Object.entries(O).map(([v,t])=>`<button id="${p}-${v}" data-c="${c}" data-v="${v}">${Array.isArray(t)?t[0]:t}</button>`).join('');
$('#modos').innerHTML=botones(MODOS,'modo','m');$('#comidas').innerHTML=botones(COSTO.comida,'comida','o');
let mostrado=0,cuenta=0;
function contar(a){cancelAnimationFrame(cuenta);const de=mostrado,t0=performance.now(),fin=()=>{mostrado=a;$('#total').textContent='~'+mil(a)};if(!de||quieto||document.hidden)return fin();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/600));mostrado=de+(a-de)*(1-(1-p)**3);$('#total').textContent='~'+mil(mostrado);p<1?cuenta=requestAnimationFrame(f):fin()})(t0)}
function costoDia(){const d=DIAS[act];if(!d)return;const n=d.noche&&NS[d.noche],com=COSTO.comida[comida()][1],b=n?cama(n)[2]/2:0,g=bencina(d.km);
  $('#costodia').innerHTML=`<strong>Este día, ~${mil(com+b+g+d.act)} por persona, sin el arriendo del auto.</strong> Comida ${mil(com)}${b?`, cama ${mil(b)}`:''}, bencina ${mil(g)}${d.act?`, panoramas ${mil(d.act)}`:''}.`;
  if(n)$('#camadia').textContent=elegida(n)?`Dormir: ${elegida(n)[0]}`:`Dónde dormir en ${n.l.split(',')[0]}`}
/* Listas, también construidas una vez */
$('#lista').innerHTML=LISTA.map(([id,t,s,u,b])=>{const n=id.startsWith('n-')&&NS[id.slice(2)];return`<li><label><input type="checkbox" id="l-${id}" data-k="listo-${id}"><span><span class="tx">${n?`Dormir en ${n.l}, ${n.f}`:t}</span><small>${n?'':s}</small></span></label><a class="btn" href="${n?'#'+id:u}" ${!n&&u[0]==='h'?'target="_blank" rel="noopener"':''}>${n?'Ver opciones':b}</a></li>`}).join('');
const ck=(id,t,c='',x='')=>`<label class="${c}"><input type="checkbox" id="q-${id}" data-k="listo-eq-${id}" ${x?`aria-label="${x}"`:''}><span class="${c?'':'tx'}">${t}</span></label>`;
$('#grupos').innerHTML='<p class="fin">No falta nada. Solo queda partir.</p>'+CHECK.map(([t,nota,it,dos])=>`<section class="gru ${dos?'du':''}"><h3>${t}<small></small></h3>${nota?`<p class="sub">${nota}</p>`:''}<ul>${it.map(([id,x])=>dos?`<li class="par"><span><span class="tx">${x}</span></span>${ck(id+'-a','Agus','ag',x+', Agus')}${ck(id+'-j','Jo','jo',x+', Jo')}</li>`:`<li>${ck(id,x)}</li>`).join('')}</ul></section>`).join('');
$('#filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#grupos').dataset.f=b.dataset.f;$$('#filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));pintarListas()};
function pintarListas(){$$('input[data-k]').forEach(i=>i.checked=est[i.dataset.k]===true);$$('#lista li').forEach((l,j)=>{const id=LISTA[j][0],n=id.startsWith('n-')&&NS[id.slice(2)];l.classList.toggle('ok',hay(id));if(n)l.querySelector('small').textContent=elegida(n)?elegida(n)[0]:`Falta elegir. Recomendada: ${reco(n)[0]}`});
  const f=$('#grupos').dataset.f,q=f==='a'?'.ag input':f==='j'?'.jo input':'input';let si=0,todo=0;
  $$('.gru').forEach(g=>{const I=[...g.querySelectorAll(q)],ya=I.filter(i=>i.checked).length;if(!I.length)return;si+=ya;todo+=I.length;g.classList.toggle('ok',ya===I.length);g.querySelector('small').textContent=`${ya} de ${I.length}`;g.querySelectorAll('li').forEach(l=>l.classList.toggle('ok',[...l.querySelectorAll(q)].every(i=>i.checked)))});
  $('#avance b').textContent=si;$('#avance span').textContent=` de ${todo} cosas listas`;$('#tira i').style.setProperty('--v',si/todo)}
function pintar(){const foco=document.activeElement?.id;pintarNoches();
  const ya=NOCHES.reduce((a,n)=>a+(elegida(n)?n.n:0),0),com=COSTO.comida[comida()][1],V={auto:COSTO.auto/2,com:com*DIAS.length,pan:DIAS.reduce((a,d)=>a+d.act,0),ben:bencina(kms(DIAS)),dor:NOCHES.reduce((a,n)=>a+cama(n)[2]*n.n,0)/2},mx=Math.max(...Object.values(V));
  for(const c in V){$(`#f-${c} i`).style.width=V[c]/mx*100+'%';$(`#f-${c} b`).textContent=mil(V[c])}$('#f-com small').textContent=plata(com)+' al día';contar(Object.values(V).reduce((a,b)=>a+b));
  $('#base').textContent=ya===12?'Con lo que eligieron para dormir.':ya?`Con ${ya} de 12 noches elegidas, y el resto según la opción de abajo.`:'Todavía no eligen dónde dormir, así que usa la opción de abajo.';
  for(const[c,v]of[['modo',modo()],['comida',comida()]])$$(`[data-c=${c}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  $('#suma').innerHTML=`<span class="pips" aria-hidden="true">${NOCHES.flatMap(n=>Array(n.n).fill(`<i class="${elegida(n)?'si':''}"></i>`)).join('')}</span><span><strong>${ya} de 12 noches elegidas.</strong> Toquen una opción para elegirla, y de nuevo para sacarla.</span>`;
  costoDia();pintarListas();if(foco&&document.activeElement?.id!==foco)document.getElementById(foco)?.focus({preventScroll:true})}
/* Avisos y versión compartida. El link lleva todo después del #, no pasa por ningún servidor */
let reloj;const avisar=(t,B=[],ms=4000)=>{const a=$('#aviso');a.textContent=t;B.forEach(([x,f])=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>{a.classList.remove('si');f()};a.append(b)});a.classList.add('si');clearTimeout(reloj);if(ms)reloj=setTimeout(()=>a.classList.remove('si'),ms)};
const codigo=()=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(est)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const leer=s=>filtra(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))));
$('#compartir').onclick=async()=>{const url=location.origin+location.pathname+'#v='+codigo();if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Ruta Austral',url})}catch(e){}return}
  try{await navigator.clipboard.writeText(url);avisar('Link copiado. Pégalo en el chat.')}catch(e){prompt('Copia este link',url)}};
/* Navegación */
function porHash(){const h=location.hash;if(h.startsWith('#v=')){let g;try{g=leer(h.slice(3))}catch(e){}history.replaceState(null,'',location.pathname);if(!g||!Object.keys(g).length)return avisar('Ese link está incompleto. Pide que lo manden de nuevo.');
    const c=Object.keys(g).filter(x=>x.startsWith('dormir-')).length,l=Object.keys(g).filter(x=>x.startsWith('listo-')).length;avisar(`Te mandaron una versión con ${c} ${c===1?'cama elegida':'camas elegidas'} y ${l} ${l===1?'cosa lista':'cosas listas'}. Reemplaza lo que tienes marcado.`,[['Usarla',()=>{est=g;local();pintar();avisar('Listo, ya la tienes.')}],['Dejar la mía',()=>{}]],0);return}
  const i=DIAS.findIndex(d=>'#dia-'+num(d)===h);if(i>=0)verDia(i,true)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#dia-"]');if(a&&a.hash!=='#dia-a-dia'){e.preventDefault();const i=DIAS.findIndex(d=>'#dia-'+num(d)===a.getAttribute('href'));try{history.pushState(null,'',a.getAttribute('href'))}catch(x){}return verDia(i,true)}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.i)return verDia(+b.dataset.i,!!b.dataset.ir||$('#viaje').getBoundingClientRect().top<0);
  if(b.dataset.foto){foto(+b.dataset.foto);return visor.showModal()}
  if(b.dataset.c)poner(b.dataset.c,b.dataset.c.startsWith('dormir-')&&est[b.dataset.c]===b.dataset.v?null:b.dataset.v)});
document.addEventListener('change',e=>{const c=e.target.dataset.k;if(c)poner(c,e.target.checked||null)});
addEventListener('hashchange',porHash);addEventListener('popstate',porHash);
const enl=$$('#nav a'),secs=enl.map(a=>$(a.getAttribute('href')));let cual=-1;
const mirar=()=>{let j=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)j=i});if(j===cual)return;cual=j;enl.forEach((a,i)=>i===j?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));if(j>=0){const c=$('#nav .w'),a=enl[j];c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.offsetWidth/2,behavior:quieto?'auto':'smooth'})}};
addEventListener('scroll',mirar,{passive:true});
$('#cred').innerHTML='Fotos de Wikimedia Commons, achicadas: '+Object.entries(FOTOS).map(([f,x])=>`<a href="${x[3]}" target="_blank" rel="noopener">${x[0]||f.replace(/-\d+$/,'').replace(/-/g,' ')}</a>, ${x[1].replace(/[<>&]/g,'')}, ${x[2]}`).join('; ')+'.';
verDia(enViaje?-dias:0);pintar();mirar();porHash();
/* Dónde se guarda: en la base si la página corre dentro de Claude, y si no en el aparato */
(async()=>{const solo='Se guarda solo en este aparato.',t=setTimeout(()=>estado(solo),10000);
  try{db=await window.claude?.use?.('db')||null}catch(e){db=null}
  if(!db){clearTimeout(t);estado(solo);if(!window.claude)$('#mandar').hidden=false;return}
  db.collection('viaje').limit(200).onSnapshot(s=>{if(s.metadata.fromCache)return;clearTimeout(t);const n={};
    s.docs.forEach(d=>{const v=d.data().v;if(vale(d.id,v))n[d.id]=v});
    for(const c in pend)if(pend[c].v==null)delete n[c];else n[c]=pend[c].v;
    est=n;local();pintar();if(!Object.keys(pend).length)estado('Guardado.')},()=>{clearTimeout(t);db=null;estado(solo)});
  Object.keys(pend).forEach(guardar)})();
/* Sin señal */
if('serviceWorker'in navigator&&!window.claude&&/(^|\.)siemprelab\.cl$|^localhost$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('#sinsenal').hidden=false}).catch(()=>{}));
}
