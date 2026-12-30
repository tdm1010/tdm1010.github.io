// Cómo se dibuja cada pieza de una respuesta. El agente manda piezas con forma fija (lib/contrato.js en cerebro-publico) y aquí cada una
// tiene su diseño. Todo texto entra con textContent; lo único que se interpreta son las **negritas**.
globalThis.PIEZAS = (() => {
const {el, ic, boton, enlace} = X, {P, TEMAS, JOBS, APT, LI} = DATOS;
const GRUPO = {Arquitectura:'Architecture', IA:'AI', Datos:'Data', Nube:'Cloud', Producto:'Product', Liderazgo:'Leadership', Sectores:'Industries'};
const tema = id => TEMAS.find(t => t.p.includes(id)) || TEMAS.find(t => t.m?.includes(id)), color = id => `rgb(${MUNDO.COLOR[Math.max(0, TEMAS.indexOf(tema(id)))]})`;
const rico = (e, t) => { t.split('**').forEach((x, i) => { if (x) e.append(i % 2 ? el('b', '', x) : x); }); return e; };
const local = id => P[id] ? id : CHAT.deNota(id); // el servidor los llama por el nombre de su nota

// Por dónde pasa un proyecto, con cuatro iconos de su arquitectura
const tira = id => {
  const s = el('span', 'p-tira', null, {'aria-hidden':'true'}), I = [...new Set((DATOS.ARQ[id]?.z || []).flatMap(z => z.n.map(n => n[1])))], n = Math.min(4, I.length);
  Array.from({length:n}, (_, i) => I[Math.round(i * (I.length - 1) / Math.max(1, n - 1))]).forEach(k => {
    const [f, d, lleno, real] = ICONOS[k], u = el('i', real ? 'real' : ''); u.style.setProperty('--c', `rgb(${FAMILIAS[f][0]})`);
    u.append(real ? el('img', '', null, {src:real, alt:'', width:34, height:34, decoding:'async'}) : X.svg('svg', {viewBox:'0 0 24 24', width:20, height:20, class:lleno ? 'dq-m' : 'dq-g'}, X.svg('path', {d}))); s.append(u);
  });
  return s;
};
const estado = p => p.d ? [p.a + ', a design that wasn’t built', p.a + ', un diseño que no se construyó'] : p.a;

const D = {
  de(p) { const id = local(p.id); if (!id || p.sin) return null; const h = el('p', 'p-de'); h.style.setProperty('--c', color(id)); h.append(ic(tema(id).i, 18), el('strong', '', X.par(P[id].t)), el('span', '', estado(P[id]))); return h; },
  titular(p, c) { const h = el('h3', 'p-tit' + (p.t.length > 95 ? ' largo' : '')); p.t.split(' ').forEach((x, i, L) => { const s = el('span', '', x); s.style.setProperty('--i', i); h.append(s, i < L.length - 1 ? ' ' : ''); }); if (c.nueva) h.classList.add('nace'); return h; },
  parte(p) {
    const s = el('section', 'p-parte' + (p.h ? '' : ' sola')), d = el('div'); if (p.h) s.append(el('h4', '', p.h)); p.t.forEach(t => d.append(rico(el('p'), t)));
    if (p.p.length) { const u = el('ul'); p.p.forEach(([n, x]) => { const l = el('li'); if (n) l.append(el('strong', '', n)); l.append(rico(el('span'), x)); u.append(l); }); d.append(u); }
    s.append(d); return s;
  },
  tabla(p) {
    const s = el('section', 'p-tabla'), t = el('table'), h = el('tr'), b = el('tbody'); if (p.h) s.append(el('h4', '', p.h)); p.c.forEach(x => h.append(el('th', '', x, {scope:'col'})));
    p.f.forEach(f => { const r = el('tr'); f.forEach((x, i) => r.append(rico(el(i ? 'td' : 'th', '', null, i ? {'data-c':p.c[i] || ''} : {scope:'row'}), x))); b.append(r); });
    const th = el('thead'); th.append(h); t.append(th, b); s.append(t); return s;
  },
  cambio(p) { const s = el('section', 'p-cambio'), f = el('div'); if (p.h) s.append(el('h4', '', p.h)); const a = el('p'), d = el('p', 'hoy'); a.append(el('small', '', ['Before','Antes']), el('span', '', p.a)); d.append(el('small', '', ['Now','Ahora']), el('span', '', p.d)); f.append(a, ic('sig', 24), d); s.append(f); return s; },
  cifras(p) { const u = el('dl', 'p-cifras'); u.style.setProperty('--n', p.c.length); p.c.forEach(([a, b]) => { const d = el('div'); d.append(el('dt', '', b), el('dd', a.length > 9 ? 'l' : '', a)); u.append(d); }); return u; },
  visual(p) { const id = local(p.id), v = id && VISTA(id, p.v); if (!v) return null; const s = el('section', 'p-visual'); s.append(v); return s; },
  proyectos(p, c) {
    const d = el('div', 'p-pros'); p.p.forEach(([n, porque]) => {
      const id = local(n); if (!id) return; const b = boton('p-pro', null, () => c.proyecto(id)), t = el('span', 'p-pt'); b.style.setProperty('--c', color(id));
      t.append(el('strong', '', X.par(P[id].t)), el('span', '', porque || P[id].s)); if (P[id].d) t.append(el('small', '', ['Design, not built','Diseño, no construido'])); b.append(tira(id), t, ic('sig', 18)); d.append(b);
    }); return d.children.length ? d : null;
  },
  idea(p) { return el('blockquote', 'p-idea', p.t); },
  // Lo que solo vive en la página: mi trayectoria, mis herramientas, la lista completa, una demo o cómo escribirme
  aparte(p, c) {
    if (p.v === 'camino') { const u = el('ol', 'p-camino'); JOBS.forEach(([a, b, d]) => { const l = el('li'); l.append(el('strong', '', a), el('span', '', b), el('time', '', d.endsWith('–') ? [d + ' today', d + ' hoy'] : d)); u.append(l); }); return u; }
    if (p.v === 'aptitudes') { const u = el('dl', 'p-apt'); Object.entries(APT).forEach(([k, a]) => { const d = el('div'); d.append(el('dt', '', [GRUPO[k], k]), el('dd', '', a.slice(0, 7).join(', '))); u.append(d); }); return u; }
    if (p.v === 'todos') { const d = el('div', 'p-todos'); TEMAS.forEach(t => { const L = [...t.p, ...(t.m || [])], x = el('details'), y = el('summary'); y.append(ic(t.i, 20), el('strong', '', t.t), el('span', '', String(L.length)), ic('sig', 18)); x.append(y); L.forEach(id => { const b = boton('', null, () => c.proyecto(id)); b.append(el('strong', '', X.par(P[id].t)), el('span', '', P[id].s)); x.append(b); }); d.append(x); }); return d; }
    if (p.v === 'demo' && APPS[p.id]) { const b = boton('p-demo', null, () => PAGINA.abre(p.id, null, b)), d = el('span'); d.append(el('strong', '', APPS[p.id].t), el('span', '', APPS[p.id].s)); b.append(PAGINA.icono(p.id), d, el('span', 'p-abre', ['Open the demo','Abrir la demo'])); return b; }
    if (p.v === 'codigo') return enlace('p-liga', ['See my GitHub','Ver mi GitHub'], 'https://github.com/tdm1010', X.gato(18));
    if (p.v === 'escribe') return enlace('p-liga', ['Message me on LinkedIn','Escríbeme por LinkedIn'], LI, X.marca(18));
    return null;
  }
};
/** Todo lo dicho en una respuesta, en texto, para copiarlo */
const plano = L => L.flatMap(p => ({titular:() => [p.t], parte:() => [p.h, ...p.t, ...p.p.map(([n, x]) => `- ${n ? n + ': ' : ''}${x}`)], tabla:() => [p.h, ...p.f.map(f => f.map((x, i) => i && p.c[i] ? `${p.c[i]}: ${x}` : x).join(' · '))], cambio:() => [`${p.h}: ${p.a} → ${p.d}`], cifras:() => p.c.map(x => x.join(' ')), proyectos:() => p.p.map(([n, x]) => { const id = local(n); return id ? `- ${X.tx(P[id].t)}: ${x}` : ''; }), idea:() => [p.t]}[p.k]?.() || [])).filter(Boolean).join('\n').replace(/\*\*/g, '');
return {dibuja:(p, c = {}) => D[p.k]?.(p, c) || null, plano, local, color, tema, estado};
})();
