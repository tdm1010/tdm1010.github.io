// Cómo se dibuja cada pieza de una respuesta. El agente manda piezas con forma fija (lib/contrato.js en cerebro-publico) y aquí cada una
// tiene su diseño. Todo texto entra con textContent; lo único que se interpreta son las **negritas**.
globalThis.PIEZAS = (() => {
const {el, ic, boton, enlace} = X, {P, TEMAS, JOBS, APT, LI} = DATOS;
const GRUPO = {Arquitectura:'Architecture', IA:'AI', Datos:'Data', Nube:'Cloud', Producto:'Product', Liderazgo:'Leadership', Sectores:'Industries'};
const rico = (e, t) => { t.split('**').forEach((x, i) => { if (x) e.append(i % 2 ? el('b', '', x) : x); }); return e; };
const local = id => P[id] ? id : CHAT.deNota(id); // el servidor los llama por el nombre de su nota

// Los iconos de un proyecto, los mismos de su arquitectura
const tira = id => {
  const s = el('span', 'p-tira', null, {'aria-hidden':'true'}), Z = DATOS.ARQ[id]?.z || [], T = [...Z.map(z => z.i).filter(Boolean), ...Z.flatMap(z => z.n.map(n => OFICIAL(n[1], n[3])))], I = [...new Set([...T.filter(i => ICONOS[i][3]), ...T])].slice(0, 3);
  I.forEach(k => { const [f, d, lleno, real] = ICONOS[k], u = el('i', real ? 'real' : ''); u.style.setProperty('--c', `rgb(${FAMILIAS[f][0]})`); u.append(real ? el('img', '', null, {src:real, alt:'', width:30, height:30, decoding:'async'}) : X.svg('svg', {viewBox:'0 0 24 24', width:18, height:18, class:lleno ? 'dq-m' : 'dq-g'}, X.svg('path', {d}))); s.append(u); });
  return s;
};

// Un proyecto en una lista: sus iconos, su nombre y qué se dice de él. Al tocarlo, se pregunta por él
const renglon = (id, nombre, texto, c) => {
  const b = id ? boton('p-pro', null, () => c.proyecto?.(id)) : el('div', 'p-pro'), t = el('span'); t.append(el('strong', '', id ? X.par(P[id].t) : nombre), Array.isArray(texto) ? el('span', '', texto) : rico(el('span'), texto.charAt(0).toUpperCase() + texto.slice(1)));
  if (id && P[id].d) t.append(el('small', '', ['Architecture design','Diseño de arquitectura'])); b.append(id ? tira(id) : el('span', 'p-tira'), t); if (id) b.append(ic('sig', 16)); return b;
};

const D = {
  de() { return null; }, // de qué proyecto trata: lo usan el mapa y la memoria, no se escribe
  parte(p, c) {
    const s = el('section', 'p-parte'); if (p.h) s.append(el('h4', '', p.h)); p.t.forEach(t => s.append(rico(el('p'), t)));
    // Si la lista es de proyectos, cada uno es un renglón que se abre, con los iconos de su arquitectura
    const suyos = p.p.filter(x => x[2] && local(x[2])).length; if (suyos && suyos * 2 >= p.p.length) { const d = el('div', 'p-pros dice'); p.p.forEach(([n, x, i]) => d.append(renglon(i && local(i), n, x, c))); s.append(d); }
    else if (p.p.length) { const u = el(p.n ? 'ol' : 'ul'); p.p.forEach(([n, x]) => { const l = el('li'); if (n) l.append(el('b', '', n + (/[.?!:]$/.test(n) ? '' : ':')), ' '); u.append(rico(l, x)); }); s.append(u); }
    return s;
  },
  tabla(p) {
    const s = el('section', 'p-tabla'), t = el('table'), h = el('tr'), b = el('tbody'); if (p.h) s.append(el('h4', '', p.h)); p.c.forEach(x => h.append(el('th', '', x, {scope:'col'})));
    p.f.forEach(f => { const r = el('tr'); f.forEach((x, i) => r.append(rico(el(i ? 'td' : 'th', '', null, i ? {'data-c':p.c[i] || ''} : {scope:'row'}), x))); b.append(r); });
    const th = el('thead'); th.append(h); t.append(th, b); s.append(t); return s;
  },
  visual(p) { const id = local(p.id), v = id && VISTA(id, p.v); if (!v) return null; const s = el('section', 'p-visual'); s.append(v); return s; },
  proyectos(p, c) {
    const d = el('div', 'p-pros'); p.p.forEach(([n, porque]) => {
      const id = local(n); if (id) d.append(renglon(id, '', porque || P[id].s, c));
    }); return d.children.length ? d : null;
  },
  // Lo que solo vive en la página: mi trayectoria, mis herramientas, la lista completa, una demo o cómo escribirme
  aparte(p, c) {
    if (p.v === 'camino') { const u = el('ol', 'p-camino'); JOBS.forEach(([a, b, d]) => { const l = el('li'); l.append(el('strong', '', a), el('span', '', b), el('time', '', d.endsWith('–') ? [d + ' today', d + ' hoy'] : d)); u.append(l); }); return u; }
    if (p.v === 'aptitudes') { const u = el('dl', 'p-apt'); Object.entries(APT).forEach(([k, a]) => { const d = el('div'); d.append(el('dt', '', [GRUPO[k], k]), el('dd', '', a.slice(0, 7).join(', '))); u.append(d); }); return u; }
    if (p.v === 'todos') { const d = el('div', 'p-todos'); TEMAS.forEach(t => { const L = [...t.p, ...(t.m || [])], x = el('details'), y = el('summary'); y.append(ic(t.i, 20), el('strong', '', t.t), el('span', '', String(L.length)), ic('sig', 18)); x.append(y); L.forEach(id => { const b = boton('', null, () => c.proyecto(id)); b.append(el('strong', '', X.par(P[id].t)), el('span', '', P[id].s)); x.append(b); }); d.append(x); }); return d; }
    if (p.v === 'demo' && APPS[p.id]) { const b = boton('p-demo', null, () => PAGINA.abre(p.id, null, b)), d = el('span'); d.append(el('strong', '', APPS[p.id].t), el('span', '', APPS[p.id].s)); const a = el('span', 'p-abre liga'); a.append(ic('abre'), el('span', '', ['Open','Abrir'])); b.append(PAGINA.icono(p.id), d, a); return b; } // el mismo botón que en la sección de demos
    if (p.v === 'codigo') return enlace('p-liga', ['See my GitHub','Ver mi GitHub'], 'https://github.com/tdm1010', X.gato(18));
    if (p.v === 'escribe') return enlace('p-liga', ['Message me on LinkedIn','Escríbeme por LinkedIn'], LI, X.marca(18));
    return null;
  }
};
// Las respuestas guardadas antes traían titular, cifras y otras piezas: se leen como texto
const VIEJA = {titular:p => [p.t], idea:p => [p.t], cambio:p => [`${p.h}: ${p.a} → ${p.d}`], cifras:p => p.c.map(x => x.join(' '))};
const alDia = p => VIEJA[p.k] ? {k:'parte', h:'', t:VIEJA[p.k](p), p:[]} : p;
/** Todo lo dicho en una respuesta, en texto, para copiarlo */
const plano = L => L.map(alDia).flatMap(p => ({parte:() => [p.h, ...p.t, ...p.p.map(([n, x]) => `- ${n ? n + ': ' : ''}${x}`)], tabla:() => [p.h, ...p.f.map(f => f.map((x, i) => i && p.c[i] ? `${p.c[i]}: ${x}` : x).join(' · '))], proyectos:() => p.p.map(([n, x]) => { const id = local(n); return id ? `- ${X.tx(P[id].t)}: ${x}` : ''; })}[p.k]?.() || [])).filter(Boolean).join('\n').replace(/\*\*/g, '');
return {dibuja:(p, c = {}) => { p = alDia(p); return D[p.k]?.(p, c) || null; }, plano, local};
})();
