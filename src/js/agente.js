// Mi agente: se lee como una entrevista. Quien pregunta ve su pregunta, un titular y la respuesta armada por piezas; al lado, el mapa de mi
// cerebro enciende las notas que se están leyendo. El agente corre en cerebro-publico (modo «agente»), que revisa cada pieza antes de mandarla.
// Aquí se pide, se dibuja y se guarda en el navegador. Si la IA no puede contestar, sale lo que dejé escrito y se dice.
APPS.ask = (() => {
const {el, ic, tx, boton, enlace, foto, forma, cuadro, espera, lengua, pon, quieto} = X, {P, LI} = DATOS, POR = CHAT.POR, {local, dibuja} = PIEZAS;
const PREGUNTAS = [
  ['Explain one of your architectures','Explícame una de tus arquitecturas'],
  ['What would you do with my company’s data?','¿Qué harías con los datos de mi empresa?'],
  ['How do you keep AI from making things up?','¿Cómo evitas que la IA invente cosas?'],
  ['Which project was the hardest?','¿Cuál fue tu proyecto más difícil?']
];
const TEMAS = [['agentes',['AI agents','Agentes de IA']], ['data',['Data','Datos']], ['nube',['Cloud','Nube']], ['pharma',['Health and pharma','Salud y farma']], ['energy',['Energy','Energía']], ['credito',['Credit and finance','Crédito y finanzas']]];
const campoDe = () => forma('cuadro', ['Ask your question','Escribe tu pregunta'], {max:600});

// Lo primero que se ve: qué se puede preguntar aquí. En la portada de la página va sin el mapa y sin los temas
function inicio(va, corto) {
  const d = el('div', 'i-ini' + (corto ? ' corto' : '')), t = el('div', 'i-txt'), u = el('ul', 'i-pre');
  if (!corto) t.append(el('h3', '', ['Ask me the hard questions.','Hazme las preguntas difíciles.']));
  t.append(el('p', '', ['What I’ve built, why I built it that way and what went wrong along the way.','Qué he construido, por qué lo hice así y qué salió mal en el camino.']));
  PREGUNTAS.forEach(q => { const l = el('li'); l.append(boton('', q, () => va(q), 'sig')); u.append(l); }); t.append(u);
  if (!corto) {
    const m = el('div', 'i-temas'); m.append(el('span', '', ['Or by topic','O por tema'])); TEMAS.forEach(([id, x]) => m.append(boton('', x, () => va(POR[id].q, POR[id])))); t.append(m);
    const mapa = el('div', 'i-mapa'), c = el('canvas', '', null, {'aria-hidden':'true'}); mapa.append(c, foto('cara', '', 104, 104, 'Tomás Díaz')); d.append(mapa); CONSTELA(c);
  }
  d.append(t); return d;
}

// ---- Cuando la IA no puede contestar: lo que dejé escrito, con las mismas piezas ----
function escrita(r) {
  const base = P[r.id] ? r.id : null, L = CHAT.escrito(r, X.L).split(/\n+/).map(x => x.trim()).filter(Boolean), z = [{k:'de', id:base}], m = L[0].match(/^(.{20,150}?[^E\s][.!?])\s+(?=[\p{Lu}¿¡*])(.+)$/u);
  const [tit, resto] = m ? [m[1], [m[2], ...L.slice(1)]] : L[0].length <= 150 && !/^[-•*]/.test(L[0]) ? [L[0], L.slice(1)] : [null, L]; if (tit) z.push({k:'titular', t:tit.replace(/\*\*/g, '')});
  const punto = x => /^[-•]\s+/.test(x), limpia = x => x.replace(/^[-•]\s+/, ''); if (resto.length) z.push({k:'parte', h:'', t:resto.filter(x => !punto(x)), p:resto.filter(punto).map(x => ['', limpia(x)])});
  if (r.n) z.push({k:'cifras', c:r.n.map(([a, b]) => [tx(a), tx(b)])});
  const de = r.a || base, v = r.vis || (r.a ? 'arquitectura' : null); if (de && v) z.push({k:'visual', id:de, v});
  if (r.p?.length) z.push({k:'proyectos', p:r.p.filter(i => i !== base).slice(0, 3).map(i => [i, ''])});
  if (r.g) z.push({k:'aparte', v:'aptitudes'});
  z.push({k:'sigue', q:(r.f || ['arqs', 'strengths']).map(i => POR[i]?.q && tx(POR[i].q)).filter(Boolean).slice(0, 2)}); return z;
}
// Lo que solo vive en la página y acompaña a ciertas respuestas: mi trayectoria, la lista completa, una demo, cómo escribirme
function aparte(r, piezas, vistas) {
  const z = [], de = local(piezas.find(p => p.k === 'de')?.id), pon = (v, id) => { const clave = v + (id || ''); if (!vistas.has(clave)) z.push({k:'aparte', v, ...(id && {id})}); };
  if (r?.j) pon('camino'); if (r?.todo) pon('todos'); (r?.d || []).forEach(id => pon('demo', id)); if (P[de]?.demo) pon('demo', P[de].demo);
  if (r?.gh || r?.yo) z.push({k:'aparte', v:'codigo'}); if (r?.li) z.push({k:'aparte', v:'escribe'}); return z;
}
const MOTIVO = {
  tope:e => [`My agent has a daily limit per person, and you’ve reached it. It’s back ${IA.falta(e)[0]}. This is what I left written:`, `Mi agente tiene un tope diario por persona y ya llegaste. Vuelve ${IA.falta(e)[1]}. Esto lo dejé escrito:`],
  espera:e => [`Too many questions in a row. My agent is back ${IA.falta(e)[0]}. This is what I left written:`, `Van muchas preguntas seguidas. Mi agente vuelve ${IA.falta(e)[1]}. Esto lo dejé escrito:`],
  otro:() => ['My agent couldn’t answer right now. This is what I left written:','Mi agente no pudo contestar en este momento. Esto lo dejé escrito:']
};

const crea = () => {
  const n = el('div', 'ask'), lado = el('aside', 'g-lado', null, {'aria-label':['Your chats','Tus pláticas']}), velo = el('div', 'g-velo'), centro = el('div', 'g-centro'), cab = el('header', 'a-cab'), quien = el('div', 'a-quien'), qt = el('div'), caja = el('div', 'a-caja'), zona = el('div', 'a-zona'), col = el('div', 'a-col', null, {role:'log', 'aria-label':['Conversation','Conversación']}), pie = el('div', 'a-pie'), f = campoDe();
  let s = PLATICAS.nueva(), turno = 0, frena = null, previa = null; // s: la plática abierta; previa: el último proyecto del que se habló

  // ---- La cabeza, en celular y tableta ----
  qt.append(el('strong', '', 'Tomás Díaz'), el('small', '', ['Answered by my AI agent','Contesta mi agente de IA'])); quien.append(foto('cara', '', 40, 40), qt);
  const cerebro = c => boton(c, ['My brain','Mi cerebro'], () => PAGINA.alCerebro(P[previa] ? previa : null), 'red'), bm = boton('a-ib g-menu', null, () => cajon(!n.classList.contains('con-lado')), 'menu', {'aria-label':['Your chats','Tus pláticas'], 'aria-expanded':'false'});
  cab.append(el('i', 'a-asa'), bm, quien, cerebro('g-cer'));

  // ---- A un lado: volver, empezar otra y las pláticas de antes ----
  const lista = el('ul', 'g-his'), vacio = el('p', 'g-vacio', ['Your chats will show up here.','Aquí van a quedar tus pláticas.']), deshace = el('div', 'g-des'), fin = el('div', 'g-pie'), redes = el('div', 'g-redes');
  redes.append(enlace('', 'LinkedIn', LI, X.marca(17)), enlace('', 'GitHub', 'https://github.com/tdm1010', X.gato(17)), boton('', ['Español','English'], () => document.querySelector('#idioma').click()));
  fin.append(el('p', '', ['Your chats stay only in this browser, for 30 days.','Tus pláticas se quedan solo en este navegador, por 30 días.']), redes);
  lado.append(cerebro('g-l'), boton('g-l', ['New chat','Nueva plática'], () => { empieza(); cajon(false); c.foco(); }, 'mas'), el('h2', '', ['Your chats','Tus pláticas']), lista, vacio, deshace, fin);
  const ancho = matchMedia('(min-width:1101px)');
  function cajon(si) {
    if (ancho.matches) si = false; const antes = n.classList.contains('con-lado'); n.classList.toggle('con-lado', si); bm.setAttribute('aria-expanded', si); lado.inert = !si && !ancho.matches; centro.inert = si;
    if (si) lado.querySelector('button').focus({preventScroll:true}); else if (antes && lado.contains(document.activeElement)) bm.focus({preventScroll:true});
  }
  velo.onclick = () => cajon(false); ancho.addEventListener('change', () => cajon(false));
  let quitada = null, reloj = 0;
  function quita(x) {
    PLATICAS.quita(x.id); clearTimeout(reloj); quitada = x; const era = s.id === x.id; if (era) empieza();
    deshace.replaceChildren(el('span', '', ['Chat deleted','Plática borrada']), boton('', ['Undo','Deshacer'], () => { clearTimeout(reloj); PLATICAS.guarda(quitada); deshace.replaceChildren(); if (era) abre(quitada); enlista(); })); reloj = setTimeout(() => deshace.replaceChildren(), 7000); enlista();
  }
  function enlista() {
    const L = PLATICAS.lee(); vacio.hidden = !!L.length;
    lista.replaceChildren(...L.map(x => { const li = el('li', x.id === s.id ? 'si' : ''), t = tx(x.T[0].q), b = boton('', t, () => { abre(x); cajon(false); }); if (x.id === s.id) b.setAttribute('aria-current', 'true'); li.append(b, boton('g-x', null, () => quita(x), 'x', {'aria-label':['Delete: ' + t, 'Borrar: ' + t]})); return li; }));
  }

  // ---- Al otro lado, si hay lugar: el mapa ----
  const guia = el('aside', 'm-lado', null, {'aria-hidden':'true'}), lienzo = el('canvas'), rot = el('span', 'm-rot'), leyenda = el('p', 'm-pie'), MAPA = ['Each dot is a project. The ones I’m reading light up.','Cada punto es un proyecto. Se encienden los que estoy leyendo.']; rot.hidden = true; pon(leyenda, MAPA); guia.append(lienzo, rot, leyenda);
  const mapa = CONSTELA(lienzo, {toca:id => proyecto(id), mira(id, xy) { rot.hidden = !id; if (id) { pon(rot, X.par(P[id].t)); rot.style.left = xy[0] + 'px'; rot.style.top = xy[1] + 'px'; } }});
  const nombres = L => { const N = L.slice(0, 3).map(id => X.par(P[id].t)), mas = L.length - N.length; return [0, 1].map(i => N.map(x => x[i]).join(', ') + (mas > 0 ? [` and ${mas} more`, ` y ${mas} más`][i] : '')); };

  const nota = el('p', 'a-nota', ['My AI agent answers, with what I’ve published.','Contesta mi agente de IA, con lo que he publicado.']);
  zona.append(col); zona.tabIndex = -1; caja.append(zona); pie.append(f, nota); centro.append(cab, caja, pie); n.append(centro, guia, velo, lado);
  const lee = CHARLA.lector(zona, col, caja), c = cuadro(f, t => { desde = f.getBoundingClientRect(); va(t); }), proyecto = id => va(POR[id].q, POR[id]);

  // La pregunta sale de donde se tocó y sube a su lugar junto con toda la plática, en un solo movimiento
  let desde = null; const SUAVE = {duration:620, easing:'cubic-bezier(.22,.9,.24,1)'}; n.addEventListener('click', e => { const b = e.target.closest('.i-ini button, .e-sig button, .p-pro'); if (b) desde = b.getBoundingClientRect(); }, true);
  const alto = () => col.style.setProperty('--hueco', zona.clientHeight - 28 + 'px'), ultimo = g => { col.querySelectorAll('.ultimo').forEach(x => x.classList.remove('ultimo')); g.classList.add('ultimo'); };
  function sube(g) {
    const yo = g.firstChild, y0 = zona.scrollTop, o = desde; desde = null; alto(); ultimo(g); zona.scrollTop = g.offsetTop - 6; lee.mira(); if (quieto.matches) return;
    const d = zona.scrollTop - y0, r = yo.getBoundingClientRect(); if (d) col.animate([{transform:`translateY(${d}px)`}, {transform:'none'}], SUAVE);
    const y = Math.max(-240, Math.min(360, (o ? o.top : pie.getBoundingClientRect().top) - r.top - d)); yo.animate([{transform:`translateY(${y}px)`, opacity:0}, {opacity:1, offset:.4}, {transform:'none', opacity:1}], SUAVE);
  }

  // ---- Un turno ya contestado ----
  const pinta = () => n.classList.toggle('va', !!col.querySelector('.a-turno')), ctx = {proyecto};
  const salieron = () => new Set(s.T.flatMap(t => t.P.flatMap(p => p.k === 'de' ? [local(p.id)] : p.k === 'proyectos' ? p.p.map(x => local(x[0])) : [])).filter(Boolean)), apartes = () => new Set(s.T.flatMap(t => t.P.filter(p => p.k === 'aparte').map(p => p.v + (p.id || ''))));
  const pregunta = q => { const e = el('p', 'e-q'); e.append(el('span', '', q)); return e; };
  function comoSeArmo(t) {
    const d = el('div', 'e-pie'), r = t.r; d.append(CHARLA.copia('a-ib', () => PIEZAS.plano(t.P)));
    if (t.m) { d.append(el('p', '', ['Written by me beforehand','Lo dejé escrito yo'])); return d; }
    if (!r) return d;
    const x = el('details'), y = el('summary'), z = el('div'), L = r.ids.filter(id => P[id]), n1 = r.notas || L.length, partes = i => [n1 && [`${n1} ${n1 > 1 ? 'notes' : 'note'} read`, `${n1} ${n1 > 1 ? 'notas leídas' : 'nota leída'}`][i], r.cifras && [`${r.cifras} ${r.cifras > 1 ? 'figures' : 'figure'} checked`, `${r.cifras} ${r.cifras > 1 ? 'cifras revisadas' : 'cifra revisada'}`][i], r.seg && `${r.seg} s`].filter(Boolean).join(' · ');
    y.append(el('span', '', [partes(0), partes(1)]), ic('sig', 16)); z.append(el('p', '', ['Before it goes out, code compares every figure and every project with my notes. What isn’t there doesn’t get said.','Antes de salir, un programa compara cada cifra y cada proyecto con mis notas. Lo que no está ahí, no se dice.']));
    if (r.quitadas) z.append(el('p', '', r.quitadas > 1 ? [`This time it removed ${r.quitadas} things.`, `Esta vez quitó ${r.quitadas} cosas.`] : ['This time it removed one thing.','Esta vez quitó una cosa.']));
    if (L.length) { const u = el('ul'); L.forEach(id => { const l = el('li'); l.append(boton('', X.par(P[id].t), () => proyecto(id))); u.append(l); }); z.append(u); }
    x.append(y, z); x.addEventListener('toggle', () => lee.mira()); d.append(x); return d;
  }
  function sigue(t) {
    const Q = t.P.filter(p => p.k === 'sigue').flatMap(p => p.q), ya = new Set(s.T.map(x => CHAT.norm(tx(x.q)))), L = Q.filter(q => !ya.has(CHAT.norm(q))).slice(0, 2); if (!L.length) return null;
    const d = el('nav', 'e-sig', null, {'aria-label':['Next question','La siguiente pregunta']}); L.forEach(q => d.append(boton('', q, () => va(q), 'sig'))); return d;
  }
  function quieta(t, i) { const g = el('article', 'a-turno'), res = el('div', 'a-res'); g.append(pregunta(t.q), res); if (t.aviso) res.append(el('p', 'e-aviso', t.aviso)); res.append(...t.P.map(p => dibuja(p.k === 'de' && s.T.slice(0, i).some(x => x.P.some(y => y.k === 'de' && y.id === p.id)) ? {...p, sin:1} : p, ctx)).filter(Boolean)); g.append(comoSeArmo(t)); return g; }

  const deja = () => { turno++; frena?.(); frena = null; c.ocupa(null); mapa.lee([]); };
  function empieza() { deja(); previa = null; s = PLATICAS.nueva(); PLATICAS.abierta = null; const d = inicio(va); d.classList.add('llega'); col.replaceChildren(d); mapa.vistos(new Set()); alto(); pinta(); zona.scrollTop = 0; lee.mira(); enlista(); }
  function abre(x) {
    if (x.id === s.id && s.T.length) return; deja(); s = x; PLATICAS.abierta = x.id; previa = local([...x.T].reverse().map(t => t.P.find(p => p.k === 'de')?.id).find(Boolean)) || null;
    const G = x.T.map(quieta), q = sigue(x.T.at(-1)); if (q) G.at(-1).append(q); col.replaceChildren(...G); mapa.vistos(salieron()); alto(); ultimo(G.at(-1)); pinta(); requestAnimationFrame(() => { zona.scrollTop = G.at(-1).offsetTop - 6; lee.mira(); }); enlista();
  }

  // ---- Una pregunta nueva ----
  async function va(txt, fija) {
    const par = Array.isArray(txt) ? txt : null, q = par ? tx(par) : txt.trim(); if (!q) return; deja();
    const mio = turno, corta = new AbortController(), sesion = s, l = par ? X.L : lengua(q); if (l !== X.L) X.idioma(l); // quien escribe en inglés ve en inglés también los visuales y lo demás
    col.querySelector('.i-ini')?.remove(); col.querySelectorAll('.e-sig').forEach(x => x.remove());
    const g = el('article', 'a-turno'), res = el('div', 'a-res'), esp = el('div', 'e-espera', null, {role:'status'}), que = el('p', '', ['Looking through my notes','Buscando en mis notas']), chico = el('canvas', '', null, {'aria-hidden':'true'}); esp.append(chico, que); res.append(esp); g.append(pregunta(par || q), res); col.append(g); pinta(); sube(g);
    const mapita = CONSTELA(chico), leidas = new Set(); let nLee = 0;
    // Lo que va leyendo se enciende en el mapa y se dice por su nombre
    const enciende = ids => { const L = ids.map(local).filter(Boolean); if (!L.length) return; L.forEach(id => leidas.add(id)); mapa.lee(L); mapita.lee(L); let k = 0; const yo = ++nLee, di = () => { if (yo !== nLee || !que.isConnected) return; const t = X.par(P[L[k++ % L.length]].t); que.classList.remove('nv'); void que.offsetWidth; que.classList.add('nv'); pon(que, ['Reading ' + t[0], 'Leyendo ' + t[1]]); setTimeout(di, 1200); }; di(); pon(leyenda, nombres(L)); };

    const T = {q:par || q, P:[], r:null}, cola = []; let sale = null, listo = null, para = false;
    // Las piezas entran una por una, a ritmo parejo aunque lleguen juntas
    const entra = p => { T.P.push(p); const e = dibuja(p.k === 'de' && s.T.some(x => x.P.some(y => y.k === 'de' && y.id === p.id)) ? {...p, sin:1} : p, {...ctx, nueva:true}); if (p.k !== 'de') esp.remove(); if (!e) return 0; if (p.k !== 'titular') e.classList.add('llega'); res.append(e); lee.mira(); return p.k === 'titular' ? 420 : p.k === 'de' ? 60 : 240; };
    const saca = () => { sale = null; if (mio !== turno) return; const p = cola.shift(); if (!p) { listo?.(); return; } const ms = entra(p); sale = setTimeout(saca, quieto.matches ? 0 : ms); };
    const mete = p => { cola.push(p); if (!sale) saca(); }, vacia = () => new Promise(r => { listo = r; if (!sale && !cola.length) r(); });
    const borra = () => { cola.length = 0; clearTimeout(sale); sale = null; T.P = []; res.replaceChildren(esp); };
    frena = () => { para = true; corta.abort(); }; c.ocupa(() => { frena?.(); });

    const r = fija || CHAT.responder(q, previa, previa), platica = s.T.slice(-8).map(t => ({q:tx(t.q), ...(t.s && {a:t.s.a, f:t.s.f})}));
    await Promise.race([IA.lista, espera(3000)]); if (mio !== turno) return;
    const x = IA.puede ? await IA.corre('agente', {idioma:X.L, pregunta:q, nota:fija && P[fija.id] ? CHAT.nota(fija.id) : null, platica}, {entera:true, pieza:mete, borra, paso(p) { if (p.k === 'lee' && p.ids) enciende(p.ids); if (p.k === 'busca' && p.q) { nLee++; pon(que, [`Looking for “${p.q}” in my notes`, `Buscando «${p.q}» en mis notas`]); } }}, corta.signal) : {fallo:'ia', piezas:[]};
    if (mio !== turno) return;
    const hayAlgo = () => T.P.concat(cola).some(p => p.k === 'titular' || p.k === 'parte');
    if (para) { cola.length = 0; clearTimeout(sale); if (!hayAlgo()) { g.remove(); frena = null; c.ocupa(null); mapa.lee([]); if (!par) { c.campo.value = q; c.mide(); } if (!s.T.length) empieza(); else { pinta(); } return; } }
    else if (x.fallo || !hayAlgo()) {
      // Sin IA: lo que dejé escrito. Si de eso no escribí nada, se dice y ya
      borra(); T.m = 1; T.aviso = (MOTIVO[x.fallo] || MOTIVO.otro)(x.en || 60); res.insertBefore(el('p', 'e-aviso llega', T.aviso), esp); escrita(r || {id:'nose'}).forEach(mete);
    } else { T.r = {ids:[...leidas], ...(x.revision || {}), seg:Math.round(x.seg) || 0}; if (x.apunte) T.s = {a:x.apunte.a, f:x.apunte.f}; }
    if (!para) { aparte(r && (fija || ['experience', 'contact', 'codigo', 'projects', 'inventado'].includes(r.id) || T.m) ? r : null, T.P.concat(cola), apartes()).forEach(mete); await vacia(); if (mio !== turno) return; }

    esp.remove(); frena = null; c.ocupa(null); mapa.lee([]); pon(leyenda, MAPA); const de = local(T.P.find(p => p.k === 'de')?.id) || local(T.P.find(p => p.k === 'proyectos')?.p[0]?.[0]); if (de) previa = de;
    if (sesion === s) { s.T.push(T); s.T = s.T.slice(-40); s.f = Date.now(); PLATICAS.guarda(s); PLATICAS.abierta = s.id; enlista(); mapa.vistos(salieron()); }
    const p = comoSeArmo(T), sg = sigue(T); [p, sg].filter(Boolean).forEach((e, i) => { e.classList.add('llega'); e.style.animationDelay = i * 90 + 'ms'; g.append(e); }); lee.mira();
  }

  // Al abrir la página otra vez en la misma pestaña, sigue la plática que estaba abierta
  { const x = PLATICAS.lee().find(y => y.id === PLATICAS.abierta); if (x) abre(x); else empieza(); } lado.inert = !ancho.matches; X.oyen.push(enlista);
  return {n, foco:c.foco, campo:c.campo, pregunta:va, nueva:empieza, alVer() { alto(); const u = col.querySelector('.ultimo'); if (u && !zona.scrollTop) zona.scrollTop = u.offsetTop - 6; lee.mira(); }, get titulo() { return s.T.length ? tx(s.T[0].q) : null; }, escapa() { if (!n.classList.contains('con-lado')) return false; cajon(false); return true; }};
};

// En la portada de la página solo se escoge o se escribe la pregunta. Al hacerlo, se abre el agente
const portada = () => {
  const n = el('div', 'ask emb'), f = campoDe(), c = el('div', 'a-pie'), ir = (t, fija) => PAGINA.abre('ask', t, n.parentNode, false, fija), k = cuadro(f, t => ir(t)); c.append(f);
  const vuelve = boton('g-vuelve', null, () => PAGINA.abre('ask', null, n.parentNode), 'chat'); vuelve.hidden = true; vuelve.append(el('span')); n.append(inicio(ir, true), vuelve, c);
  k.campo.addEventListener('focus', () => { if (X.hoja()) { k.campo.blur(); PAGINA.abre('ask', null, null, true); } });
  return {n, mira(t) { vuelve.hidden = !t; n.classList.toggle('con-vuelve', !!t); if (t) pon(vuelve.lastChild, ['Back to: ' + t, 'Volver a: ' + t]); }};
};
return {t:['Ask me','Pregúntame'], color:'#191d27', crea, portada};
})();
