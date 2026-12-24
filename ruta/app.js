/* Ruta Austral. Los datos están en datos.js, el trazado y los créditos en mapa.js. */
{
const DIAS=DIAS_B,NOCHES=NOCHES_B,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* Un tono por día, inspirado en su paisaje. Tiñe la sección completa */
const TONO=['#3f86b3','#2a5fae','#2f8d96','#148a80','#1a7fa3','#b5622a','#8a6234','#56705f','#7c7836','#5f7d3c','#178064','#2c5cab','#4b7a3c'];
const NS=Object.fromEntries(NOCHES.map(n=>[n.id,n])),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const plata=n=>'$'+Math.round(n).toLocaleString('es-CL'),mil=n=>plata(Math.round(n/1000)*1000),lnk=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const CH=x=>encodeURIComponent(x+(/Chile|Aysén/.test(x)?'':', Aysén, Chile'));
const ruta=g=>`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${CH(g[0])}&destination=${CH(g.at(-1))}${g.length>2?'&waypoints='+g.slice(1,-1).map(CH).join('%7C'):''}`;
const lugar=m=>'https://www.google.com/maps/search/?api=1&query='+(Array.isArray(m)?m.join('%2C'):CH(m));
const num=d=>d.f.split(' ')[1],sem=d=>d.f.split(' ')[0],SEM={lun:'lunes',mar:'martes',mié:'miércoles',jue:'jueves',vie:'viernes',sáb:'sábado',dom:'domingo'};
const FL='<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',FI='<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const IC={carpa:'M3 20L12 4l9 16zM9 20l3-6 3 6',olla:'M5 10h14v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM2 10h20M9 6V3M15 6V3',mochila:'M6 9a6 6 0 0 1 12 0v12H6zM9 3.4V2h6v1.4M9 21v-7h6v7',cerro:'M2 20L9 7l4 7 3-4 6 10z',botiquin:'M4 7h16v13H4zM9 7V4h6v3M12 10.5v6M9 13.5h6',avion:'M2 12l20-8-7 17-4-7zM11 14l11-10',fecha:'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',auto:'M3 16v-4l3-5h10l4 5h1v4zM7 18.5v.01M17 18.5v.01M3 12h17',carro:'M3 4h3l2 11h10l2-8H7M9 19.5v.01M17 19.5v.01',lluvia:'M7 14a4 4 0 0 1 .5-8A5 5 0 0 1 17 7.5a3.3 3.3 0 0 1 0 6.5zM8 17l-1 3M12 17l-1 3M16 17l-1 3',kayak:'M2 14c5 4 15 4 20 0-5-1.4-15-1.4-20 0zM6 20L18 5',barco:'M3 14h18l-3 6H6zM7 14V9h9v5M11 9V5',reloj:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',bencina:'M5 21V4h9v17M3 21h13M8 8h3M14 11h3v6a1.5 1.5 0 0 0 3 0V9l-3-3',plata:'M2 6h20v12H2zM12 9a3 3 0 1 0 .01 0M6 12v.01M18 12v.01',obras:'M3 20l4-6h5l4 6zM11 10l6-7M15 2l5 4',fono:'M6 3h3l2 5-2.5 2a12 12 0 0 0 5.500 5.500L16 13l5 2v3c0 2-1 3-3 3C10 21 3 14 3 6c0-2 1-3 3-3z',mapa:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',ripio:'M3 21L10 3h4l7 18M12 6v3M12 12v3M12 18v3',cama:'M3 5v15M3 16h18M21 20v-6a3 3 0 0 0-3-3H10v5M6.500 11.500v.01',entrada:'M3 7h18v3.500a2 2 0 0 0 0 4V18H3v-3.500a2 2 0 0 0 0-4zM14 8v.01M14 12v.01M14 16v.01'};
const ico=n=>`<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
$$('[data-ic]').forEach(s=>s.innerHTML=`<path d="${IC[s.dataset.ic]}"/>`);
/* Cuenta regresiva: el día local contra el 26 de diciembre */
const hoy=new Date(),dias=Math.round((new Date(2026,11,26)-new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()))/864e5),enViaje=dias<=0&&dias>-DIAS.length;
$('#cuenta').innerHTML=dias>0?`<b>${dias}</b>${dias===1?'día para partir':'días para partir'}`:enViaje?`<b>${1-dias}</b>de ${DIAS.length} días de viaje`:'Ya volvieron';
/* Resumen */
const PORT=['coyhaique-0','exploradores-1','capillas-marmol-0','chile-chico-0','confluencia-baker-5','parque-patagonia-5','tortel-9','villa-ohiggins-8','ripio-0','tamango','rafting','cerro-castillo-6','carretera-austral-2'];
const kmax=Math.max(...DIAS.map(d=>d.km));
$('#comp').innerHTML=DIAS.map((d,i)=>`<a href="#dia-${num(d)}" data-v="${i}" style="--tono:${TONO[i]};--k:${d.km/kmax*100}%"><time>${sem(d)} ${num(d)}</time><img src="fotos/c/${PORT[i]}.jpg" alt="" loading="lazy"><strong>${d.t}</strong><span>${d.noche?d.a:'Vuelo a Santiago'}</span><span>${d.km} km, ${d.h}</span></a>`).join('');
/* La foto grande del índice cambia con la fila que se mira */
$('#vista').innerHTML=DIAS.map((d,i)=>`<img src="fotos/c/${PORT[i]}.jpg" alt="" loading="lazy" class="${i?'':'si'}">`).join('');
const mirarFila=e=>{const a=e.target.closest('a');if(a)$$('#vista img').forEach((m,i)=>m.classList.toggle('si',i==a.dataset.v))};
$('#comp').addEventListener('pointerover',mirarFila);$('#comp').addEventListener('focusin',mirarFila);
const kms=D=>D.reduce((a,d)=>a+d.km,0),bencina=km=>km/11*1650/2;
const horas=Math.round(DIAS.reduce((a,d)=>a+(+(/(\d+) h/.exec(d.h)||[])[1]||0)*60+(+(/h (\d+)/.exec(d.h)||/^(\d+) min/.exec(d.h)||[])[1]||0),0)/60);
$('#resumen').innerHTML=`Trece días y ${kms(DIAS).toLocaleString('es-CL')} km hasta donde se acaba el camino, con unas ${horas} horas de auto en total.`.split(' ').map((p,i)=>`<span style="--i:${i}">${p}</span>`).join(' ');
$('#gida').href=ruta(RUTA.ida);$('#gvuelta').href=ruta(RUTA.vuelta);
/* Mapa: acerca al tramo del día y lo dibuja en el sentido del viaje */
const K=47*Math.PI/180,k=200,X=o=>210+(o+72.6)*Math.cos(K)*k,Y=a=>(-45.43-a)*k,pts=c=>c.map(([o,a],i)=>(i?'L':'M')+X(o).toFixed(1)+' '+Y(a).toFixed(1)).join('');
const PT=[['Balmaceda',-71.69,-45.916,1],['Coyhaique',-72.068,-45.571,-1],['Cerro Castillo',-72.164,-46.121,-1],['Río Tranquilo',-72.674,-46.624,-1],['Exploradores',-73.148,-46.514,-1,-10],['Chile Chico',-71.722,-46.541,-1,-14],['Jeinimeni',-72,-46.834,1],['Guadal',-72.704,-46.844,1,14],['Bertrand',-72.803,-46.998,-1],['Cochrane',-72.573,-47.254,1],['Tortel',-73.533,-47.796,-1,-12],["Villa O'Higgins",-72.56,-48.468,-1]];
const mapa=$('#mapa'),TODO=[-20,-10,460,660];let vista=TODO,lejos=false,animo=0;
mapa.innerHTML=GEO.lagos.map(l=>`<path d="${pts(l)}Z" fill="var(--agua)"/>`).join('')+[...new Set(DIAS.flatMap(d=>d.tr))].map(t=>`<path class="via" d="${pts(GEO.tramos[t])}"/>`).join('')+'<g id="hoy"></g>'+PT.map(([n,o,a])=>`<circle class="pt" cx="${X(o)}" cy="${Y(a)}"/><text>${n}</text>`).join('')+PT.map(([n,o,a])=>`<circle class="toca" data-p="${n}" cx="${X(o)}" cy="${Y(a)}"/>`).join('');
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
/* Tocar un pueblo lleva al primer día en que pasan por ahí */
const PUEBLO={Balmaceda:26,Coyhaique:26,'Cerro Castillo':26,'Río Tranquilo':27,Exploradores:27,'Chile Chico':28,Guadal:28,Jeinimeni:29,Bertrand:30,Cochrane:30,Tortel:1,"Villa O'Higgins":2};
mapa.addEventListener('click',e=>{const p=e.target.dataset?.p;if(p)verDia(DIAS.findIndex(d=>+num(d)===PUEBLO[p]))});
/* Días */
const pie=f=>PIE[f]||FOTOS[f]?.[0]||'';
const linea=x=>{if(x.c)return`<li class="cam"><div>${String(x.c[0]).replace('.',',')} km, ${x.c[1]}</div></li>`;const[h,t,s,e]=x;
  const lk=(e.u?lnk(e.u,e.b):'')+(e.m?lnk(lugar(e.m),'Abrir en Maps'):'');
  return`<li class="${e.t}"><time>${h}</time><i></i><div><h4>${t}${e.o?' <span class="sub">(opcional)</span>':''}</h4>${s?`<p>${s}</p>`:''}${e.$?`<p><strong>${e.$}</strong></p>`:''}${e.q?`<p class="sub">Por confirmar: ${e.q}.</p>`:''}${lk?`<div class="lk">${lk}</div>`:''}</div></li>`};
$('#ir').innerHTML=DIAS.map((d,i)=>`<button id="t-${num(d)}" data-i="${i}" aria-pressed="false" aria-label="${SEM[sem(d)]} ${num(d)}, ${d.t}">${sem(d)}<b>${num(d)}</b></button>`).join('');
let act=-1;
function verDia(i,ir){if(i<0||i>=DIAS.length)return;
  if(i!==act){const d=DIAS[i],s=act<0?0:i>act?1:-1,paso=(j,T)=>DIAS[j]?`<button data-i="${j}" data-ir="1">${T==='Anterior'?FI:''}<span><small>${T}, ${sem(DIAS[j])} ${num(DIAS[j])}</small>${DIAS[j].t}</span>${T==='Siguiente'?FL:''}</button>`:'';act=i;$('#dia-a-dia').style.setProperty('--tono',TONO[i]);if(window.teñir){teñir();setTimeout(teñir,900)}
    $('#dias').innerHTML=`<article class="dia" id="dia-${num(d)}" style="--s:${s}"><div class="rot"><span>Día ${i+1} de ${DIAS.length}</span><span>${SEM[sem(d)]} ${+num(d)} de ${d.f.split(' ')[2]==='ene'?'enero':'diciembre'}</span><span>${d.km} km, ${d.h}</span></div><div class="cab"><h3>${d.t}</h3><p><strong>${d.de===d.a?d.a:`${d.de} a ${d.a}`}.</strong> ${d.d}</p></div><div class="fotos">${d.fotos.map((f,j)=>`<button class="foto" data-foto="${j}" aria-label="Agrandar foto${pie(f)?': '+pie(f):''}"><img src="fotos/${f}.jpg" alt="${pie(f)||d.t}">${pie(f)?`<span>${pie(f)}</span>`:''}</button>`).join('')}</div><div class="ley"><span><i class="p1"></i>Parada en el camino</span><span><i></i>Panorama</span><span><i class="p3"></i>Dormir</span></div><ol class="hh">${d.l.map(linea).join('')}</ol><div class="pie"><p id="costodia"></p><div class="row">${d.noche?`<a class="btn" href="#n-${d.noche}" id="camadia"></a>`:''}<a class="btn" href="${ruta(d.g)}" target="_blank" rel="noopener">Ruta del día en Maps</a></div></div><div class="pasos">${paso(i-1,'Anterior')}${paso(i+1,'Siguiente')}</div></article>`;
    $$('#ir button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const b=$('#ir').children[i],c=$('#ir');c.scrollTo({left:b.offsetLeft-c.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:quieto?'auto':'smooth'});
    if(enViaje&&i===-dias){const m=hoy.getHours()*60+hoy.getMinutes(),L=$$('#dias .hh li:not(.cam)').filter(l=>{const t=/(\d+):(\d+)/.exec(l.querySelector('time').textContent);return t&&t[1]*60+ +t[2]<=m}).at(-1);L?.classList.add('ahora')}
    dibujar(i);if(!lejos)s?volar(encuadre(d)):poner0(encuadre(d));costoDia()}
  if(ir)$('#viaje').scrollIntoView()}
/* Cambiar de día deslizando, o con las flechas del teclado */
let sx=0,sy=0,vale0=false;$('#dias').addEventListener('touchstart',e=>{vale0=!e.target.closest('.fotos');sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
$('#dias').addEventListener('touchend',e=>{if(!vale0)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>70&&Math.abs(x)>Math.abs(y)*2)verDia(act+(x<0?1:-1),true)},{passive:true});
addEventListener('keydown',e=>{if(e.metaKey||e.altKey||e.ctrlKey||document.querySelector('dialog[open]')||/INPUT|SUMMARY/.test(e.target.tagName))return;const k={ArrowLeft:-1,ArrowRight:1}[e.key],b=$('#viaje').getBoundingClientRect();if(k&&b.top<innerHeight*.6&&b.bottom>innerHeight*.4)verDia(act+k,b.top<0)});
/* Fotos en grande */
const visor=$('#visor');let vi=0;
function foto(j){const F=DIAS[act].fotos;vi=(j+F.length)%F.length;const im=visor.querySelector('img'),n=im.cloneNode();n.src=`fotos/${F[vi]}.jpg`;n.alt=pie(F[vi])||DIAS[act].t;im.replaceWith(n);visor.querySelector('p').textContent=`${n.alt} (${vi+1} de ${F.length})`;$('#vprev').hidden=$('#vnext').hidden=F.length<2}
$('#vprev').onclick=()=>foto(vi-1);$('#vnext').onclick=()=>foto(vi+1);$('#vcerrar').onclick=()=>visor.close();
visor.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')foto(vi-1);if(e.key==='ArrowRight')foto(vi+1)});
let tx=0;visor.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});visor.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)foto(vi+(dx<0?1:-1))});
/* Estado */
const MODOS={mezcla:'Mezcla',techo:'Con techo',carpa:'Camping'};
let est={modo:'carpa','listo-eq-carpa':true},db=null;const pend={},cola={},LLAVE='ruta-austral';
const modo=()=>est.modo||'mezcla',comida=()=>est.comida||'mitad',val=c=>est[c]??FIJO[c],hay=id=>val('listo-'+id)===true;
const reco=n=>n.op.find(o=>o[1]===(modo()==='techo'?'h':modo()==='carpa'?'c':n.mix)),elegida=n=>n.op.find(o=>o[0]===val('dormir-'+n.id)),cama=n=>elegida(n)||reco(n);
const IDS=CHECK.flatMap(([,,it,dos])=>it.flatMap(([id])=>dos?[id+'-a',id+'-j']:[id]));
const VALIDOS=new Set(IDS.map(i=>'listo-eq-'+i).concat(LISTA.map(l=>'listo-'+l[0])));
const vale=(c,v)=>c in FIJO&&v===false?true:c.startsWith('dormir-')?!!NS[c.slice(7)]?.op.some(o=>o[0]===v):c==='modo'?Object.hasOwn(MODOS,v):c==='comida'?Object.hasOwn(COSTO.comida,v):VALIDOS.has(c)&&v===true;
const filtra=g=>Object.fromEntries(Object.entries(g||{}).filter(([c,v])=>vale(c,v)));
const local=()=>{try{localStorage.setItem(LLAVE,JSON.stringify(est))}catch(e){}},estado=t=>$$('.estado').forEach(e=>e.textContent=t);
try{const g=JSON.parse(localStorage.getItem(LLAVE));if(g)est=filtra(g)}catch(e){}
function guardar(c){pend[c]={v:est[c]??null};local();if(!db)return;estado('Guardando…');
  cola[c]=(cola[c]||Promise.resolve()).then(async()=>{if(!(c in pend))return;const x=pend[c];
    try{await db.doc('viaje/'+c).set({v:x.v,at:Date.now()});if(pend[c]===x)delete pend[c];if(!Object.keys(pend).length)estado('Guardado.')}catch(e){estado('No se pudo guardar en línea. Queda en este aparato.')}})}
const poner=(c,v)=>{if(v!=null)est[c]=v;else if(c in FIJO)est[c]=false;else delete est[c];guardar(c);pintar()};
/* Dormir */
const enlaces=(n,o)=>{const e=o[5],a=[],[,m1,d1]=n.ini.split('-'),[,m2,d2]=n.fin.split('-'),mes=m=>m==='01'?'enero':'diciembre',fe=`checkin=${n.ini}&checkout=${n.fin}&group_adults=2&no_rooms=1&selected_currency=CLP`;
  if(e.b)a.push(lnk(`https://www.booking.com/hotel/cl/${e.b}.es.html?${fe}`,'Ver en Booking'));
  if(e.s)a.push(lnk(`https://www.booking.com/searchresults.es.html?ss=${encodeURIComponent(e.s)}&${fe}`,'Buscar en Booking'));
  if(e.w)a.push(CONSULTAS[e.w]?lnk('https://wa.me/'+e.w,'WhatsApp'):lnk(`https://wa.me/${e.w}?text=${encodeURIComponent(`Hola, ¿tienen espacio para 2 personas ${o[1]==='c'?'en carpa':'en pieza'}, llegando el ${+d1} de ${mes(m1)} y saliendo el ${+d2} de ${mes(m2)}? Andamos en auto. ¿Cuánto sale por noche y cómo se reserva?`)}`,'WhatsApp'));
  if(e.u)a.push(lnk(e.u,'Su página'));a.push(lnk(lugar(e.m||`${o[0].split(',')[0].replace('Tiny house en','Camping').replace('Tiendas de','Refugio')} ${n.l.split(',')[0]}`),'Maps'));return a.join('')};
const opcion=(n,o)=>{const i=n.op.indexOf(o),si=elegida(n)===o,c=CONSULTAS[o[5].w];return`<div class="opc ${si?'si':''}"><button class="op" id="b-${n.id}-${i}" data-c="dormir-${n.id}" data-v="${o[0]}" aria-pressed="${si}"><i></i><span>${si?'<em>Elegida</em>':o===reco(n)?'<em>Recomendada</em>':''}${o[0]}<small>${o[3]}</small></span><b>${o[4]?'~':''}${plata(o[2])}</b></button>${c?`<p class="cons ${c[1]?'ya':''}">${c[0]}.</p>`:''}<div class="lk">${enlaces(n,o)}</div></div>`};
const FN={castillo:'cerro-castillo-1',tranquilo:'capillas-marmol-6',chilechicoB:'chile-chico-4',cochraneB:'cochrane-2',tortelB:'tortel-7',ohigginsB:'villa-ohiggins-8',cochrane2B:'cochrane-1',bertrandB:'puerto-bertrand-3',castilloB2:'cerro-castillo-6'};
FN.tortelB='tortel-5';
$('#noches').innerHTML=NOCHES.map(n=>`<section class="noche" id="n-${n.id}"><header><img src="fotos/c/${FN[n.id]}.jpg" alt="" loading="lazy"><b>${n.f}<span>${n.n===1?'1 noche':n.n+' noches'}</span></b><h3>${n.l}</h3></header><div class="cu"><p class="${n.urge?'urg':'sub'}">${n.nota}</p><div class="top"></div><details><summary></summary><div></div></details></div></section>`).join('');
/* Estrellas fijas y campamento: una carpa o cabaña por noche, que se prende al elegirla */
$('#astros').innerHTML=Array.from({length:110},(_,i)=>[(i*397)%1440,(i*i*31+i*57)%230+6,i%3]).filter(([x,y])=>(x>720||y<46)&&Math.hypot(x-1085,y-95)>60&&x<1380).map(([x,y,k])=>`<circle class="e${k}" cx="${x}" cy="${y}" r="${[1,1.6,2.1][k]}"/>`).join('');
const CARPA='<path class="luz" d="M6 42L30 8l24 34z"/><path class="osc" d="M30 8l24 34H40z"/><path class="pta" d="M30 18l7 24H23z"/>',CASA='<path class="luz" d="M11 22h38v20H11z"/><path class="osc" d="M5 24L30 6l25 18z"/><path class="pta" d="M26 28h8v14h-8zM15 27h7v7h-7zM38 27h7v7h-7z"/>';
let campo='';
function pintarCampo(){const f=NOCHES.map(n=>`<button id="v-${n.id}" data-n="${n.id}" style="--n:${n.n}" aria-label="${n.f}, ${n.l}, ${elegida(n)?'elegida':'sin elegir'}">${Array.from({length:n.n},(_,i)=>`<span><svg viewBox="0 0 60 44" aria-hidden="true" class="${elegida(n)?'si':''}">${cama(n)[1]==='c'?CARPA:CASA}</svg>${new Date(n.ini+'T12:00').getDate()+i>31?1:new Date(n.ini+'T12:00').getDate()+i}</span>`).join('')}</button>`).join('');if(f!==campo){campo=f;$('#fila').innerHTML=f}}
/* Tocar una carpa lleva a su noche. En el celular las noches pasan de lado */
function irNoche(id){const n=$('#n-'+id),c=$('#noches');if(c.scrollWidth>c.clientWidth+4){c.scrollTo({left:n.offsetLeft-c.offsetLeft-16,behavior:quieto?'auto':'smooth'});const t=c.getBoundingClientRect();if(t.top>innerHeight*.5||t.top<57)scrollBy({top:t.top-80,behavior:quieto?'auto':'smooth'})}else n.scrollIntoView();if(!quieto)n.animate([{transform:'none'},{transform:'translateY(-8px)'},{transform:'none'}],{duration:500,delay:350,easing:'ease-out'})}
const firma={};
function pintarNoches(){pintarCampo();for(const n of NOCHES){const t=cama(n),f=t[0]+!!elegida(n)+modo();if(firma[n.id]===f)continue;firma[n.id]=f;const s=$('#n-'+n.id);s.classList.toggle('lista',!!elegida(n));const resto=n.op.filter(o=>o!==t),orden=[['h','Hostal o cabaña'],['c','Camping']];if(t[1]==='c')orden.reverse();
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
const tipo=id=>id.startsWith('n-')?'cama':id==='salfa'?'auto':/^(kayak|muertos|rafting)/.test(id)?'kayak':'entrada';
$('#lista').innerHTML=LISTA.map(([id,t,s,u,b])=>{const n=id.startsWith('n-')&&NS[id.slice(2)],k=tipo(id),d=n?+n.ini.slice(8):+((/[a-zé]+ (\d+)/.exec(t)||[])[1]||26);return`<li class="t-${k}"><div class="talon">${ico(k)}<b>${d}</b>${d>20?'dic':'ene'}</div><div class="cpo"><label><span><em>Lo próximo</em><strong>${n?`Dormir en ${n.l}`:t}</strong><small>${n?'':s}</small></span><input type="checkbox" id="l-${id}" data-k="listo-${id}"></label><a class="btn" href="${n?'#'+id:u}" ${!n&&u[0]==='h'?'target="_blank" rel="noopener"':''}>${n?'Ver opciones':b}</a><span class="sello" aria-hidden="true">Listo</span></div></li>`}).join('');
const ck=(id,t,c='',x='')=>`<label class="${c}"><input type="checkbox" id="q-${id}" data-k="listo-eq-${id}" ${x?`aria-label="${x}"`:''}><span class="${c?'':'tx'}">${t}</span></label>`;
const CI=['carpa','olla','mochila','cerro','botiquin','avion','fecha','auto','carro','carro','auto'],ancho=matchMedia('(min-width:861px)').matches;
$('#grupos').innerHTML='<p class="fin">No falta nada. Solo queda partir.</p>'+CHECK.map(([t,nota,it,dos],i)=>`<details class="gru ${dos?'du':''}" ${ancho||!i?'open':''}><summary><span class="ci c${i%5}">${ico(CI[i])}</span><h3>${t}</h3><small></small></summary>${nota?`<p class="sub">${nota}</p>`:''}<ul>${it.map(([id,x])=>dos?`<li class="par"><span><span class="tx">${x}</span></span>${ck(id+'-a','Agus','ag',x+', Agus')}${ck(id+'-j','Jo','jo',x+', Jo')}</li>`:`<li>${ck(id,x)}</li>`).join('')}</ul></details>`).join('');
$('#filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#grupos').dataset.f=b.dataset.f;if(b.dataset.f!=='todo')$$('.gru').forEach(g=>g.open=true);$$('#filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));pintarListas()};
function pintarListas(){$$('input[data-k]').forEach(i=>i.checked=val(i.dataset.k)===true);$$('#lista li').forEach((l,j)=>{const id=LISTA[j][0],n=id.startsWith('n-')&&NS[id.slice(2)];l.classList.toggle('ok',hay(id));if(n)l.querySelector('small').textContent=elegida(n)?elegida(n)[0]:`Falta elegir. Recomendada: ${reco(n)[0]}`});
  const pr=$$('#lista li'),sig=pr.findIndex(l=>!l.classList.contains('ok'));pr.forEach((l,i)=>l.classList.toggle('sig',i===sig));$('#van').innerHTML=`<b>${pr.filter(l=>l.classList.contains('ok')).length}</b> de ${pr.length} listas`;
  const f=$('#grupos').dataset.f,q=f==='a'?'.ag input':f==='j'?'.jo input':'input';let si=0,todo=0;
  $$('.gru').forEach(g=>{const I=[...g.querySelectorAll(q)],ya=I.filter(i=>i.checked).length;if(!I.length)return;si+=ya;todo+=I.length;g.classList.toggle('ok',ya===I.length);g.querySelector('summary small').textContent=`${ya} de ${I.length}`;g.querySelectorAll('li').forEach(l=>l.classList.toggle('ok',[...l.querySelectorAll(q)].every(i=>i.checked)))});
  $('#avance b').textContent=si;$('#avance span').textContent=` de ${todo} cosas listas`;$('#lleno').style.transform=`translateY(${260*(1-si/todo)}px)`}
function pintarVa(ya){const R=LISTA.filter(l=>hay(l[0])).length,C=IDS.filter(i=>hay('eq-'+i)).length;
  const f=[['dormir','Noches con cama',ya,12],['reservar','Reservas listas',R,LISTA.length],['checklist','Cosas de la checklist',C,IDS.length]];if(!$('#va').children.length)$('#va').innerHTML=f.map(([h,t],i)=>`<a href="#${h}" class="m${i}"><b></b><span>${t}</span><i><u></u></i></a>`).join('');
  f.forEach(([,,a,b],i)=>{const e=$('#va').children[i];e.querySelector('b').innerHTML=`${a}<small>de ${b}</small>`;e.querySelector('u').style.transform=`scaleX(${a/b})`})}
/* Estado del viaje: tres listas, y lo marcado pasa a Listo */
$('#al').textContent=`Actualizado el ${ESTADO_AL}. Al marcar algo, pasa a la lista de lo que ya está.`;
function pintarEstado(){const fila=([k,f,t,s,u,b])=>`<li><label><input type="checkbox" id="e-${k}" data-k="listo-${k}" ${hay(k)?'checked':''}><span><small>${f}</small><strong>${t}</strong><span class="sub">${s}</span></span></label>${u&&!hay(k)?`<a href="${u}" target="_blank" rel="noopener">${b}</a>`:''}</li>`,ya=ESTADO.flatMap(g=>g[2]).filter(x=>hay(x[0]));
  const G=ESTADO.map(([t,c,I])=>{const q=I.filter(x=>!hay(x[0]));return`<article class="es-${c}"><h3>${t}<b>${q.length}</b></h3>${q.length?`<ul>${q.map(fila).join('')}</ul>`:'<p class="sub">No queda nada aquí.</p>'}</article>`});$('#estado').innerHTML=`<div>${G[0]}<article class="es-listo"><h3>Listo<b>${ya.length+HECHO.length}</b></h3><ul>${HECHO.map(t=>`<li><strong>${t}</strong></li>`).join('')}${ya.map(fila).join('')}</ul></article></div><div>${G.slice(1).join('')}</div>`}
/* Reservas: se ven seis desde la que sigue, y el resto con un botón */
let todas=false;function cortar(){const L=$$('#lista li'),p=Math.max(0,L.findIndex(l=>!l.classList.contains('ok'))),d=Math.min(p,L.length-6);L.forEach((l,i)=>l.hidden=!todas&&(i<d||i>=d+6));$('#mas17').textContent=todas?'Ver solo las que siguen':`Ver las ${L.length}`}
$('#mas17').onclick=()=>{todas=!todas;cortar();if(!todas)$('#reservar').scrollIntoView()};
function pintar(){const foco=document.activeElement?.id;pintarNoches();
  const ya=NOCHES.reduce((a,n)=>a+(elegida(n)?n.n:0),0),com=COSTO.comida[comida()][1],V={auto:COSTO.auto/2,com:com*DIAS.length,pan:DIAS.reduce((a,d)=>a+d.act,0),ben:bencina(kms(DIAS)),dor:NOCHES.reduce((a,n)=>a+cama(n)[2]*n.n,0)/2};
  const suma=Object.values(V).reduce((a,b)=>a+b);for(const c in V){$('#f-'+c).style.flexGrow=V[c]/1000;$(`#f-${c} b`).textContent=mil(V[c]);$(`#f-${c} i`).textContent=Math.round(V[c]/suma*100)+' %'}$('#f-com small').textContent=plata(com)+' al día';contar(suma);
  $('#base').textContent=ya===12?'Con lo que eligieron para dormir.':ya?`Con ${ya} de 12 noches elegidas, y el resto según la opción de abajo.`:'Todavía no eligen dónde dormir, así que usa la opción de abajo.';
  for(const[c,v]of[['modo',modo()],['comida',comida()]])$$(`[data-c=${c}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  $('#suma').innerHTML=`<b>${ya}</b><span><strong>de 12 noches elegidas.</strong> Toquen una opción y se prende su luz.</span>`;
  costoDia();pintarEstado();pintarListas();pintarVa(ya);if(foco&&document.activeElement?.id!==foco)document.getElementById(foco)?.focus({preventScroll:true})}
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
  if(b.dataset.n)return irNoche(b.dataset.n);
  if(b.dataset.foto){foto(+b.dataset.foto);return visor.showModal()}
  if(b.dataset.c){const c=b.dataset.c,cm=c.startsWith('dormir-'),v=cm&&val(c)===b.dataset.v?null:b.dataset.v;poner(c,v);if(cm&&v){const f=NOCHES.filter(n=>!elegida(n));avisar(f.length?`Elegida. ${f.length===1?'Falta 1 lugar':`Faltan ${f.length} lugares`} por elegir.`:'Listo, ya tienen cama para todo el viaje.',f.length?[['Ver el siguiente',()=>irNoche(f[0].id)]]:[],6000)}}});
document.addEventListener('change',e=>{const c=e.target.dataset.k;if(c)poner(c,e.target.checked||null);if(c?.startsWith('listo-eq-')&&e.target.checked&&!quieto)$('#mochi').animate([{transform:'none'},{transform:'translateY(-8px) rotate(-2deg)'},{transform:'none'}],{duration:320,easing:'ease-out'})});
addEventListener('hashchange',porHash);addEventListener('popstate',porHash);
const enl=$$('#nav .enl a'),secs=enl.map(a=>$(a.getAttribute('href')));let cual=-1;
const mirar=()=>{let j=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)j=i});if(j===cual)return;cual=j;enl.forEach((a,i)=>i===j?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));$('#donde').textContent=j<0?'Menú':enl[j].textContent;$$('#menu a').forEach((a,i)=>a.toggleAttribute('aria-current',i===j))};
addEventListener('scroll',mirar,{passive:true});
/* Menú a pantalla completa en el celular */
const menu=$('#menu');$('#abrir').onclick=()=>menu.showModal();$('#cerrar').onclick=()=>menu.close();menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});
/* Portada: una ventana muestra los lugares del viaje. Sigue al cursor, y al tocarla se abre ese día */
const hero=$('#hero'),lente=$('#lente'),VENT=[[1,'exploradores-1'],[2,'capillas-marmol-0'],[3,'chile-chico-0'],[4,'confluencia-baker-5'],[5,'parque-patagonia-5'],[6,'tortel-9'],[10,'rafting'],[11,'cerro-castillo-6']];let meta=null,lx=0,ly=0,andando=0,ven=0,cambio=performance.now();
function ventana(){ven=(ven+1)%VENT.length;const[i,f]=VENT[ven],d=DIAS[i],m=new Image();m.alt='';m.src=`fotos/${f}.jpg`;const pon=()=>{const v=lente.querySelectorAll('img');lente.prepend(m);v.forEach((x,k)=>{x.before(m);if(!quieto&&x.animate)m.animate([{clipPath:'inset(0 0 100%)'},{clipPath:'inset(0)'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'});setTimeout(()=>x.remove(),quieto?0:700)});lente.append(m,lente.querySelector('span'));lente.hash='dia-'+num(d);lente.querySelector('span').textContent=`${sem(d)} ${num(d)}, ${d.t}`;lente.setAttribute('aria-label',`Ver el ${SEM[sem(d)]} ${num(d)}: ${d.t}`)};m.complete?pon():m.onload=pon}
function lupa(t){const W=hero.clientWidth,H=hero.clientHeight,w=lente.offsetWidth,h=lente.offsetHeight,q=t/1000,cel=W<700;
  const[mx,my]=meta||[W*(cel?.5:.72)+W*(cel?.14:.1)*Math.sin(q*.42),H*(cel?.58:.72)+H*.03*Math.sin(q*.63)];
  if(!lx){lx=mx;ly=my}lx+=(mx-lx)*.08;ly+=(my-ly)*.08;const x=Math.min(W-w-18,Math.max(18,lx-w/2)),y=Math.min(H*.8-h,Math.max(70,ly-h/2));lente.style.transform=`translate(${x}px,${y}px)`;
  if(t-cambio>3200&&!document.hidden){cambio=t;ventana()}
  andando=!quieto&&scrollY<H&&!document.hidden?requestAnimationFrame(lupa):0}
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=hero.getBoundingClientRect();meta=[e.clientX-b.left,e.clientY-b.top]});hero.addEventListener('pointerleave',()=>meta=null);
const despierta=()=>{if(!andando)andando=requestAnimationFrame(lupa)};document.addEventListener('visibilitychange',despierta);addEventListener('resize',despierta);despierta();
/* El menú toma el color de la sección que se está viendo */
const HOJAS=$$('main>section,footer');window.teñir=()=>{const s=HOJAS.findLast(x=>x.getBoundingClientRect().top<90)||HOJAS[0];$('#nav').style.backgroundColor=getComputedStyle(s).getPropertyValue('--nav')};addEventListener('scroll',teñir,{passive:true});
/* La hoja tapa la portada, que se va oscureciendo. Arriba, una línea marca cuánto se ha leído */
const nav0=$('#nav');const avance=()=>{const p=Math.min(1,scrollY/hero.clientHeight);hero.style.setProperty('--p',p);hero.style.visibility=p<1?'':'hidden';$('#nav').classList.toggle('fija',nav0.getBoundingClientRect().top<1);$('#avanza').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;if(p<1)despierta()};
addEventListener('scroll',avance,{passive:true});
/* El autito avanza por la pista a medida que se baja */
const pista=$('#pista'),autito=$('#autito');let turno=0;
const rodar=()=>{turno=0;const b=pista.getBoundingClientRect();if(b.bottom<-50||b.top>innerHeight+50)return;const p=Math.min(1,Math.max(0,1-b.top/innerHeight));autito.style.transform=`translateX(${p*(b.width-autito.clientWidth)}px)`};
if(quieto)autito.style.transform='translateX(30vw)';else addEventListener('scroll',()=>{turno=turno||requestAnimationFrame(rodar)},{passive:true});
$('#cred').innerHTML='Fotos de Wikimedia Commons, achicadas: '+Object.entries(FOTOS).map(([f,x])=>`<a href="${x[3]}" target="_blank" rel="noopener">${x[0]||f.replace(/-\d+$/,'').replace(/-/g,' ')}</a>, ${x[1].replace(/[<>&]/g,'')}, ${x[2]}`).join('; ')+'.';
verDia(enViaje?-dias:0);pintar();cortar();teñir();mirar();avance();porHash();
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
