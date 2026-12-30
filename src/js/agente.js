// Mi agente. Vive dentro de la página, no en una ventana: debajo de la portada va la plática y el campo para preguntar va abajo.
// Al desplazarse, el campo se quita y queda un botón para abrirlo (pagina.js). Se sube y se baja por todo como en cualquier página. Mientras contesta, el cerebro de la portada (cerebro.js) acompaña y enciende las notas que está leyendo.
// El agente corre en cerebro-publico (modo «agente»), que revisa cada pieza antes de mandarla. Aquí se pide, se dibuja y se guarda en el navegador.
// Si la IA no puede contestar, sale lo que dejé escrito y se dice.
APPS.ask = (() => {
const {$, el, ic, tx, boton, enlace, foto, forma, cuadro, espera, lengua, pon, quieto} = X, {P, LI} = DATOS, POR = CHAT.POR, {local, dibuja} = PIEZAS;
const PREGUNTAS = [
  ['What kinds of agents has he built?','¿Qué tipos de agentes ha hecho?'],
  ['Explain one of his architectures','Explícame una de sus arquitecturas'],
  ['What would he do with my company’s data?','¿Qué haría con los datos de mi empresa?'],
  ['Which project was the hardest?','¿Cuál fue su proyecto más difícil?']
];

// Lo primero al bajar de la portada: qué es este cerebro y por dónde empezar a preguntar
function inicio(va) {
  const d = el('div', 'i-ini'), u = el('ul', 'i-pre'), n = el('ul', 'f-n');
  [['734',['notes: what I decided, tested and learned','notas: lo que decidí, probé y aprendí']], ['2,133',['links: how one idea leads to another','enlaces: cómo una idea lleva a otra']], ['8',['areas: each color is one','áreas: cada color es una']]].forEach(([a, t]) => { const l = el('li'); l.append(el('b', '', a), el('span', '', t)); n.append(l); });
  PREGUNTAS.forEach(q => { const l = el('li'); l.append(boton('', q, () => va(q), 'sig')); u.append(l); });
  // En celular y tableta, el cerebro de la portada baja a este hueco. Con lugar a los lados ya está a la derecha
  const cer = el('div', 'i-cer', null, {'aria-hidden':'true'}); cer.onclick = e => CEREBRO.toca(e);
  d.append(cer, el('h2', '', ['This is my brain','Este es mi cerebro']), el('p', 'f-d', [`My AI agents read it before they start working. You can ask it about my ${Object.keys(P).length} projects: what I did in each one and how it works.`,`Mis agentes de IA lo leen antes de empezar a trabajar. Tú le puedes preguntar por mis ${Object.keys(P).length} proyectos: qué hice en cada uno y cómo funciona.`]), n, u); return d;
}

// ---- Cuando la IA no puede contestar: lo que dejé escrito, con las mismas piezas ----
function escrita(r) {
  const base = P[r.id] ? r.id : null, z = [{k:'de', id:base}], punto = x => /^[-•]\s+/.test(x), L = CHAT.escrito(r, X.L).split(/\n+/).map(x => x.trim()).filter(Boolean);
  z.push({k:'parte', h:'', t:L.filter(x => !punto(x)), p:L.filter(punto).map(x => ['', x.replace(/^[-•]\s+/, '')])});
  const de = r.a || base, v = r.vis || (r.a ? 'arquitectura' : null); if (de && v) z.push({k:'visual', id:de, v});
  if (r.p?.length) z.push({k:'proyectos', p:r.p.filter(i => i !== base).slice(0, 3).map(i => [i, ''])});
  if (r.g) z.push({k:'aparte', v:'aptitudes'});
  z.push({k:'sigue', q:(r.f || ['arqs', 'strengths']).map(i => POR[i]?.q && tx(POR[i].q)).filter(Boolean).slice(0, 2)}); return z;
}
// Lo que solo vive en la página y acompaña a ciertas respuestas: mi trayectoria, la lista completa, una demo, cómo escribirme
function aparte(r, piezas, vistas) { // vistas: lo que ya salió en la plática; se le suma lo que sale aquí, para que nada venga dos veces
  const z = [], de = local(piezas.find(p => p.k === 'de')?.id), pon = (v, id) => { const clave = v + (id || ''); if (vistas.has(clave)) return; vistas.add(clave); z.push({k:'aparte', v, ...(id && {id})}); };
  if (r?.j) pon('camino'); if (r?.todo) pon('todos'); (r?.d || []).forEach(id => pon('demo', id)); if (P[de]?.demo) pon('demo', P[de].demo);
  if (r?.gh || r?.yo) z.push({k:'aparte', v:'codigo'}); if (r?.li) z.push({k:'aparte', v:'escribe'}); return z;
}
const MOTIVO = {
  tope:e => [`The agent has a daily limit per person, and you’ve reached it. It’s back ${IA.falta(e)[0]}. This is what Tomás left written:`, `El agente tiene un tope diario por persona y ya llegaste. Vuelve ${IA.falta(e)[1]}. Esto lo dejó escrito Tomás:`],
  espera:e => [`Too many questions in a row. The agent is back ${IA.falta(e)[0]}. This is what Tomás left written:`, `Van muchas preguntas seguidas. El agente vuelve ${IA.falta(e)[1]}. Esto lo dejó escrito Tomás:`],
  otro:() => ['The agent couldn’t answer right now. This is what Tomás left written:','El agente no pudo contestar en este momento. Esto lo dejó escrito Tomás:']
};

const crea = () => {
  const n = $('#ask'), dock = $('#dock'), lado = el('aside', 'g-lado', null, {'aria-label':['Your chats','Tus pláticas']}), velo = el('div', 'g-velo'), col = el('div', 'a-col'), hilo = el('div', 'a-hilo', null, {role:'log', 'aria-label':['Conversation','Conversación']});
  let s = PLATICAS.nueva(), turno = 0, frena = null, previa = null; // s: la plática abierta; previa: el último proyecto del que se habló

  // ---- El campo, con las pláticas de antes a un toque ----
  const bm = boton('g-menu', null, () => cajon(true), 'menu', {'aria-label':['Your chats','Tus pláticas'], 'aria-expanded':'false'}), f = forma('cuadro', ['Ask about my work','Pregunta por mi trabajo'], {max:600, antes:[bm]}), sug = el('div', 'd-sug');
  dock.append(sug, f);
  // En la portada, sobre el campo: por dónde empezar, o seguir la plática que ya estaba
  const sugiere = () => { const u = s.T.at(-1); sug.replaceChildren(...(u ? [boton('', ['Continue: ' + tx(u.q), 'Seguir en: ' + tx(u.q)], () => baja(hilo.lastElementChild), 'baja')] : PREGUNTAS.slice(0, 3).map(q => boton('', q, () => pide(q))))); };

  // ---- Las pláticas de antes, en un cajón ----
  const lista = el('ul', 'g-his'), vacio = el('p', 'g-vacio', ['Your chats will show up here.','Aquí van a quedar tus pláticas.']), deshace = el('div', 'g-des'), fin = el('div', 'g-pie');
  fin.append(el('p', '', ['Your chats stay in this browser for 30 days. I keep a copy of the questions and answers, without your name, for 90 days, to improve the agent.','Tus pláticas se quedan en este navegador por 30 días. Yo guardo copia de las preguntas y respuestas, sin tu nombre, por 90 días, para mejorar el agente.']));
  const cab = el('div', 'g-cab'); cab.append(el('h2', '', ['Your chats','Tus pláticas']), boton('g-x', null, () => cajon(false), 'x', {'aria-label':['Close','Cerrar']}));
  lado.append(cab, boton('g-l', ['New chat','Nueva plática'], () => { cajon(false); otra(); }, 'mas'), lista, vacio, deshace, fin); document.body.append(velo, lado); lado.inert = true;
  function cajon(si) {
    const antes = document.documentElement.classList.contains('con-lado'); document.documentElement.classList.toggle('con-lado', si); bm.setAttribute('aria-expanded', si); lado.inert = !si; [$('main'), dock, $('#barra')].forEach(e => { e.inert = si; });
    if (si) cab.lastChild.focus({preventScroll:true}); else if (antes) bm.focus({preventScroll:true, ...(X.dedo.matches && {focusVisible:false})});
  }
  const otra = () => { empieza(); baja(n); c.foco(); };
  velo.onclick = () => cajon(false); addEventListener('keydown', e => { if (e.key === 'Escape' && !lado.inert) { e.preventDefault(); cajon(false); } });
  let quitada = null, reloj = 0;
  function quita(x) {
    PLATICAS.quita(x.id); clearTimeout(reloj); quitada = x; const era = s.id === x.id; if (era) empieza();
    deshace.replaceChildren(el('span', '', ['Chat deleted','Plática borrada']), boton('', ['Undo','Deshacer'], () => { clearTimeout(reloj); PLATICAS.guarda(quitada); deshace.replaceChildren(); if (era) abre(quitada); enlista(); })); reloj = setTimeout(() => deshace.replaceChildren(), 7000); enlista();
  }
  function enlista() {
    const L = PLATICAS.lee(); vacio.hidden = !!L.length; sugiere();
    lista.replaceChildren(...L.map(x => { const li = el('li', x.id === s.id ? 'si' : ''), t = tx(x.T[0].q), b = boton('', t, () => { abre(x); cajon(false); baja(hilo.lastElementChild); }); if (x.id === s.id) b.setAttribute('aria-current', 'true'); li.append(b, boton('g-x', null, () => quita(x), 'x', {'aria-label':['Delete: ' + t, 'Borrar: ' + t]})); return li; }));
  }

  const MAPA = ['Each dot is a project. The lines join the ones that share a tool or an area.','Cada punto es un proyecto. Las líneas unen los que comparten herramienta o área.'], {lee, mira, vistos, piensa, pie, conectados} = CEREBRO;
  // El cerebro se queda en lo que dice la respuesta que se está leyendo: de cerca si habla de un proyecto, completo y con sus puntos encendidos si habla de varios
  let viendo = null; const enfoca = t => { viendo = t; const de = local(t?.P.find(p => p.k === 'de')?.id), L = de ? [de] : [...new Set((t?.P || []).flatMap(p => p.k === 'parte' ? p.p.map(x => x[2] && local(x[2])) : p.k === 'proyectos' ? p.p.map(x => local(x[0])) : []).filter(Boolean))], n = de ? conectados(de) : L.length; lee(L); mira(de || null);
    pie(de && n > 1 ? [`Connected to ${n} projects. Tap a dot to ask about it.`, `Conectado con ${n} proyectos. Toca un punto para preguntar por él.`] : L.length > 1 ? [`The ${n} projects in this answer.`, `Los ${n} proyectos de esta respuesta.`] : MAPA); };
  let mide = 0; addEventListener('scroll', () => { mide ||= requestAnimationFrame(() => { mide = 0; if (frena) return; const y = innerHeight * .42, g = [...hilo.children].find(x => { const q = x.getBoundingClientRect(); return q.top <= y && q.bottom > y; }), t = g?._t || null; if (t !== viendo && (t || scrollY > innerHeight * .3)) enfoca(t); }); }, {passive:true});
  col.append(inicio(q => pide(q)), hilo); n.append(col);
  const c = cuadro(f, t => { suelta(); va(t); }), proyecto = id => pide(POR[id].q, POR[id]), baja = e => PAGINA.lleva(e, e === n ? undefined : 26);
  const ultimo = g => { hilo.querySelectorAll('.ultimo').forEach(x => x.classList.remove('ultimo')); g.classList.add('ultimo'); };

  // ---- Un turno ya contestado ----
  const ctx = {proyecto};
  const salieron = () => new Set(s.T.flatMap(t => t.P.flatMap(p => p.k === 'de' ? [local(p.id)] : p.k === 'proyectos' ? p.p.map(x => local(x[0])) : [])).filter(Boolean)), apartes = () => new Set(s.T.flatMap(t => t.P.filter(p => p.k === 'aparte').map(p => p.v + (p.id || ''))));
  const pregunta = q => { const e = el('p', 'e-q'); e.append(el('span', '', q)); return e; }, quien = () => { const e = el('div', 'e-yo'); e.append(foto('cara', '', 38, 38)); return e; };
  function comoSeArmo(t) {
    const d = el('div', 'e-pie'), r = t.r; d.append(CHARLA.copia('a-ib', () => PIEZAS.plano(t.P)));
    if (t.m) { d.append(el('p', '', ['Written by Tomás beforehand','Lo dejó escrito Tomás'])); return d; }
    if (!r) return d;
    const x = el('details'), y = el('summary'), z = el('div'), L = r.ids.filter(id => P[id]), n1 = r.notas || L.length, partes = i => [n1 && [`${n1} ${n1 > 1 ? 'notes' : 'note'} read`, `${n1} ${n1 > 1 ? 'notas leídas' : 'nota leída'}`][i], r.cifras && [`${r.cifras} ${r.cifras > 1 ? 'figures' : 'figure'} checked`, `${r.cifras} ${r.cifras > 1 ? 'cifras revisadas' : 'cifra revisada'}`][i], r.seg && `${r.seg} s`].filter(Boolean).join(' · ');
    y.append(el('span', '', [partes(0), partes(1)]), ic('sig', 16)); z.append(el('p', '', ['Before it goes out, code compares every figure and every project with Tomás’s notes. What isn’t there doesn’t get said.','Antes de salir, un programa compara cada cifra y cada proyecto con las notas de Tomás. Lo que no está ahí, no se dice.']));
    if (r.quitadas) z.append(el('p', '', r.quitadas > 1 ? [`This time it removed ${r.quitadas} things.`, `Esta vez quitó ${r.quitadas} cosas.`] : ['This time it removed one thing.','Esta vez quitó una cosa.']));
    if (L.length) { const u = el('ul'); L.forEach(id => { const l = el('li'); l.append(boton('', X.par(P[id].t), () => proyecto(id))); u.append(l); }); z.append(u); }
    x.append(y, z); d.append(x); return d;
  }
  // Lo que casi siempre sigue de un proyecto, por si la IA sugirió menos de dos
  const SIEMPRE = [['problemas', ['What problems came up and how did he solve them?','¿Qué problemas tuvo y cómo los resolvió?']], ['decisiones', ['What did he decide, and why?','¿Qué decidió y por qué?']], ['arquitectura', ['How is it built?','¿Cómo está construido?']]];
  function sigue(t) {
    const Q = t.P.filter(p => p.k === 'sigue').flatMap(p => p.q), ya = new Set(s.T.map(x => CHAT.norm(tx(x.q)))), L = Q.filter(q => !ya.has(CHAT.norm(q))).slice(0, 2), de = local(t.P.find(p => p.k === 'de')?.id);
    if (de) SIEMPRE.forEach(([v, q]) => { if (L.length < 2 && !q.some(x => ya.has(CHAT.norm(x))) && !s.T.some(x => x.P.some(p => p.k === 'visual' && p.v === v && local(p.id) === de)) && VISTA(de, v)) L.push(q); });
    const d = el('nav', 'e-sig', null, {'aria-label':['Next question','La siguiente pregunta']}); L.forEach(q => d.append(boton('', q, () => pide(q), 'sig'))); d.append(boton('e-nueva', ['New chat','Nueva plática'], otra, 'mas')); return d;
  }
  function quieta(t) { const g = el('article', 'a-turno'); g._t = t; const res = el('div', 'a-res'); g.append(pregunta(t.q), quien(), res); if (t.aviso) res.append(el('p', 'e-aviso', t.aviso)); res.append(...t.P.map(p => dibuja(p, ctx)).filter(Boolean)); g.append(comoSeArmo(t)); return g; }

  // Una pregunta que se toca se escribe sola en el campo y se manda, como si la persona la hubiera escrito. Si toca o escribe otra cosa, se detiene
  let sola = null; const suelta = () => { const x = sola; sola = null; if (!x) return; clearTimeout(x.t); f.classList.remove('sola'); c.campo.value = x.antes; c.mide(); };
  async function pide(txt, fija) {
    const q = tx(txt); suelta(); deja(); if (quieto.matches || document.hidden) { PAGINA.campo(true); return va(txt, fija); }
    const yo = sola = {antes:c.campo.value}, T = Math.max(420, Math.min(950, q.length * 17)), t0 = performance.now(), abria = PAGINA.campo(true); f.classList.add('sola'); c.campo.value = ''; c.mide();
    const dura = ms => new Promise(r => { yo.t = setTimeout(r, ms); }); await dura(abria ? 260 : 60); const t1 = performance.now(); let k = 0;
    while (sola === yo && k < q.length) { k = Math.min(q.length, Math.ceil((performance.now() - t1) / T * q.length)); c.campo.value = q.slice(0, k); c.mide(); await dura(24); }
    if (sola !== yo) return; await dura(190); if (sola !== yo) return; const b = $('[type=submit]', f); b.classList.add('toca'); await dura(150); b.classList.remove('toca'); if (sola !== yo) return; suelta(); va(txt, fija);
  }
  c.campo.addEventListener('beforeinput', suelta); f.addEventListener('submit', e => { if (sola) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  let termina = null; // cierra la respuesta que está en camino: si ya dijo algo, la deja completa; si no, la quita
  const deja = () => { const x = termina; termina = null; x?.(); turno++; frena?.(); frena = null; c.ocupa(null); enfoca(null); piensa(false); };
  function empieza() { deja(); previa = null; s = PLATICAS.nueva(); PLATICAS.abierta = null; hilo.replaceChildren(); vistos(new Set()); enlista(); }
  function abre(x) {
    if (x.id === s.id && s.T.length) return; deja(); s = x; PLATICAS.abierta = x.id; previa = local([...x.T].reverse().map(t => t.P.find(p => p.k === 'de')?.id).find(Boolean)) || null;
    const G = x.T.map(quieta), q = sigue(x.T.at(-1)); if (q) G.at(-1).append(q); hilo.replaceChildren(...G); vistos(salieron()); ultimo(G.at(-1)); enfoca(x.T.at(-1)); enlista();
  }

  // ---- Una pregunta nueva ----
  async function va(txt, fija) {
    const par = Array.isArray(txt) ? txt : null, q = par ? tx(par) : txt.trim(); if (!q) return; deja();
    const mio = turno; if (await VERSION.antes({t:txt, id:fija?.id}) || mio !== turno) return; // si hay página nueva, se cambia y allá se hace esta pregunta
    const corta = new AbortController(), sesion = s, l = par ? X.L : lengua(q); if (l !== X.L) X.idioma(l); // quien escribe en inglés ve en inglés también los visuales y lo demás
    hilo.querySelectorAll('.e-sig').forEach(x => x.remove());
    const g = el('article', 'a-turno'), res = el('div', 'a-res'), esp = el('div', 'e-espera', null, {role:'status'}), que = el('p', '', ['Looking through Tomás’s notes','Buscando en las notas de Tomás']), lugar = el('div', 'e-lugar'); esp.append(que, lugar); res.append(esp); g.append(pregunta(par || q), quien(), res); hilo.append(g); ultimo(g); piensa(true, lugar); sug.replaceChildren(); baja(g);
    const leidas = new Set(), desde = performance.now(); let nLee = 0;
    // Lo que va leyendo se enciende en el mapa y se dice por su nombre
    const enciende = ids => { const L = ids.map(local).filter(Boolean); if (!L.length) return; L.forEach(id => leidas.add(id)); lee(L); let k = 0; const yo = ++nLee, di = () => { if (yo !== nLee || !que.isConnected) return; const id = L[k++ % L.length], t = X.par(P[id].t); mira(id); que.classList.remove('nv'); void que.offsetWidth; que.classList.add('nv'); pon(que, ['Reading ' + t[0], 'Leyendo ' + t[1]]); setTimeout(di, 2900); }; /* primero se aleja y busca; luego se acerca */ setTimeout(di, quieto.matches ? 0 : Math.max(0, 1000 - (performance.now() - desde))); pie(L.length > 1 ? [`Reading ${L.length} projects and what they connect to.`, `Leyendo ${L.length} proyectos y con qué se conectan.`] : ['Reading a project and what it connects to.','Leyendo un proyecto y con qué se conecta.']); };

    const T = {q:par || q, P:[], r:null}, cola = [], seVe = p => !['de', 'sigue'].includes(p.k), hayAlgo = () => T.P.concat(cola).some(seVe); let pl = null, escribiendo = false, listo = null, para = false, lote = 0, hecho = false;
    // Las piezas se escriben una tras otra, de corrido, aunque lleguen juntas
    const pone = p => { T.P.push(p); const e = dibuja(p, ctx); if (seVe(p) && esp.isConnected) { esp.remove(); piensa(false); } if (e) res.append(e); if (seVe(p) && sesion === s) enfoca(T); return e; };
    const escribe = async () => { if (escribiendo) return; escribiendo = true; const yo = lote; while (cola.length && yo === lote) { const e = pone(cola.shift()); if (e) { pl = CHARLA.pluma(e, () => cola.length * 220); await pl.fin; } } if (yo === lote) { escribiendo = false; pl = null; listo?.(); } };
    const mete = p => { cola.push(p); escribe(); }, vacia = () => new Promise(r => { listo = r; if (!escribiendo) r(); }), deUna = () => { lote++; pl?.ya(); pl = null; escribiendo = false; };
    const borra = () => { deUna(); cola.length = 0; T.P = []; res.replaceChildren(esp); piensa(true, lugar); }; res.setAttribute('aria-busy', 'true');
    const guarda = () => { const i = sesion.T.indexOf(T); if (i < 0) sesion.T.push(T); sesion.T = sesion.T.slice(-40); sesion.f = Date.now(); PLATICAS.guarda(sesion); };
    // Al terminar: cómo se armó, la siguiente pregunta y la plática guardada
    const cierra = () => { if (hecho) return; hecho = true; termina = null; esp.remove(); res.removeAttribute('aria-busy'); frena = null; c.ocupa(null); piensa(false); g._t = T; const de = local(T.P.find(p => p.k === 'de')?.id) || local(T.P.find(p => p.k === 'proyectos')?.p[0]?.[0]); if (de) previa = de;
      guarda(); if (sesion === s) { enfoca(T); PLATICAS.abierta = s.id; enlista(); vistos(salieron()); }
      [comoSeArmo(T), sigue(T)].filter(Boolean).forEach((e, i) => { e.classList.add('llega'); e.style.animationDelay = i * 90 + 'ms'; g.append(e); }); };
    termina = () => { corta.abort(); if (!hayAlgo()) { hecho = true; g.remove(); return; } deUna(); while (cola.length) pone(cola.shift()); cierra(); g.querySelector('.e-sig')?.remove(); };
    frena = () => { para = true; corta.abort(); const Q = cola.filter(p => p.k === 'sigue'); cola.length = 0; T.P.push(...Q); pl?.ya(); }; c.ocupa(() => { frena?.(); });

    const r = fija || CHAT.responder(q, previa, previa), platica = s.T.slice(-8).map(t => ({q:tx(t.q), ...(t.s && {a:t.s.a, f:t.s.f})}));
    await Promise.race([IA.lista, espera(3000)]); if (mio !== turno) return;
    const x = IA.puede ? await IA.corre('agente', {idioma:X.L, pregunta:q, nota:fija && P[fija.id] ? CHAT.nota(fija.id) : null, platica}, {entera:true, pieza:mete, borra, paso(p) { if (p.k === 'lee' && p.ids) enciende(p.ids); if (p.k === 'busca' && p.q) { nLee++; pon(que, [`Looking for “${p.q}” in the notes`, `Buscando «${p.q}» en las notas`]); } }}, corta.signal) : {fallo:'ia', piezas:[]};
    if (mio !== turno) return;
    if (para) { if (!hayAlgo()) { hecho = true; termina = null; g.remove(); deja(); if (!par) { c.campo.value = q; c.mide(); } const u = hilo.lastElementChild; if (u) ultimo(u); sugiere(); return; } }
    else if (x.fallo || !hayAlgo()) {
      // Sin IA: lo que dejé escrito. Si de eso no escribí nada, se dice y ya
      borra(); T.m = 1; T.aviso = (MOTIVO[x.fallo] || MOTIVO.otro)(x.en || 60); res.insertBefore(el('p', 'e-aviso llega', T.aviso), esp); escrita(r || {id:'nose'}).forEach(mete);
    } else { T.r = {ids:[...leidas], ...(x.revision || {}), seg:Math.round(x.seg) || 0}; if (x.apunte) T.s = {a:x.apunte.a, f:x.apunte.f}; }
    if (!para) { aparte(r && (fija || ['experience', 'contact', 'codigo', 'projects', 'inventado'].includes(r.id) || T.m) ? r : null, T.P.concat(cola), apartes()).forEach(mete); PLATICAS.guarda({...sesion, f:Date.now(), T:[...sesion.T, {...T, P:T.P.concat(cola)}].slice(-40)}); /* completa desde ya, por si se cierra la página mientras se escribe */ }
    await vacia(); if (mio === turno) cierra();
  }

  // Al desplazarse, el campo se quita y queda este botón. Al tocarlo vuelve, listo para escribir; con Esc se quita
  dock.append(boton('d-abre', ['Ask me','Pregúntame'], () => { PAGINA.campo(true); void f.offsetWidth; c.campo.focus({preventScroll:true}); }, 'chat'));
  c.campo.addEventListener('keydown', e => { if (e.key === 'Escape' && PAGINA.campo(false)) { e.preventDefault(); $('.d-abre').focus({preventScroll:true}); } });

  // Cada visita empieza con una plática limpia; las de antes quedan en el cajón. Solo sigue la misma si la página se cambió sola por una versión nueva
  { const x = VERSION.cambio && PLATICAS.lee().find(y => y.id === PLATICAS.abierta); if (x) abre(x); else empieza(); } X.oyen.push(enlista);
  return {pregunta:pide, directo:va, nueva:empieza, foco:c.foco, /** Verdadero si hay plática */ hay:() => !!hilo.childElementCount, /** Verdadero si se está escribiendo sola una pregunta */ sola:() => !!sola, sigue:() => baja(hilo.lastElementChild || n)};
};
return {crea};
})();
