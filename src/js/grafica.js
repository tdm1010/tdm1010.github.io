// Gráficas de las tarjetas del analista: barras para comparar y línea para ver el tiempo. Un solo color, cifras a la vista y detalle al pasar o tocar.
globalThis.GRAFICA = (() => {
  const {el, svg} = X, MES = [['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']];
  const TOPE = 10, esMes = v => /^\d{4}-\d\d$/.test(v), esDia = v => /^\d{4}-\d\d-\d\d$/.test(v), esTiempo = v => esMes(String(v)) || esDia(String(v));
  const esClave = c => /^(id|n[úu]m(ero|\.)? de (cliente|paciente|pedido|producto|sucursal)|(customer|patient|order|product|branch) (id|no\.?|number)|year|a[ñn]o)\b|\bid$/i.test(c);
  /** Una fecha en palabras cortas: «2026-11» es «nov 2026». */
  const fecha = (v, l) => { const [a, m, d] = String(v).split('-'); return esMes(v) ? `${MES[l][m - 1]} ${a}` : esDia(v) ? `${+d} ${MES[l][m - 1]} ${a}` : String(v); };
  const corta = n => { const a = Math.abs(n), f = (x, u) => (n / x).toFixed(a / x < 10 && (n / x) % 1 ? 1 : 0) + u; return a >= 1e6 ? f(1e6, ' M') : a >= 1e4 ? f(1e3, ' k') : n.toLocaleString('en-US', {maximumFractionDigits:a < 10 ? 1 : 0}); };

  /** Decide si una tabla se puede dibujar. Devuelve null si dice más como tabla. */
  function mira(cols, filas) {
    const n = cols.length; if (filas.length < 2 || n < 2) return null;
    const texto = [...Array(n).keys()].filter(i => filas.every(f => f[i] === null || typeof f[i] === 'string')), num = [...Array(n).keys()].filter(i => !esClave(cols[i]) && filas.every(f => f[i] === null || typeof f[i] === 'number') && filas.some(f => f[i]));
    if (!texto.length || texto.length > 2 || !num.length) return null;
    const eje = texto[0], tiempo = filas.every(f => esTiempo(f[eje])); if (tiempo && (texto.length > 1 || filas.length < 3)) return null;
    const medidas = num.filter(i => tiempo || filas.every(f => (f[i] ?? 0) >= 0)).slice(0, 3); if (!medidas.length) return null;
    const dinero = medidas.find(i => /\((USD|MXN)\)/.test(cols[i])); return {tiempo, eje, medidas, inicia:dinero ?? medidas[0]};
  }

  const barras = (caja, g, k, filas, pinta) => {
    const L = filas.slice(0, TOPE), max = Math.max(...L.map(f => f[k] || 0)) || 1, alto = L.reduce((a, f, i) => (f[k] || 0) > (L[a][k] || 0) ? i : a, 0), u = el('ol', 'gr-b');
    L.forEach((f, i) => { const li = el('li', i === alto ? 'si' : ''), b = el('i'); b.style.setProperty('--w', Math.max(.6, 100 * (f[k] || 0) / max) + '%'); li.append(el('span', '', String(f[g.eje] ?? '')), el('b', '', pinta(f[k], k)), b); u.append(li); });
    caja.replaceChildren(u);
  };

  const linea = (caja, g, k, filas0, pinta, l) => {
    const filas = [...filas0].sort((a, b) => a[g.eje] < b[g.eje] ? -1 : 1), H = 210, arriba = 26, abajo = 26, d = el('div', 'gr-l'), nota = el('p', 'gr-n', null, {role:'status'}); caja.replaceChildren(d); let ancho = 0;
    const dibuja = () => { const W = d.clientWidth; if (!W || W === ancho) return; ancho = W;
      const V = filas.map(f => f[k] ?? 0), max = Math.max(...V), min = Math.min(0, ...V), paso = 10 ** Math.floor(Math.log10(max - min || 1)), cada = [1, 2, 2.5, 5, 10].map(q => q * paso / 2).find(q => (max - min) / q <= 4) || paso, techo = Math.ceil(max / cada) * cada, izq = 44, y = v => arriba + (H - arriba - abajo) * (1 - (v - min) / (techo - min)), x = i => izq + 8 + (W - izq - 24) * i / Math.max(1, V.length - 1);
      const s = svg('svg', {viewBox:`0 0 ${W} ${H}`, width:W, height:H, 'aria-hidden':'true'});
      for (let v = min; v <= techo + 1e-9; v += cada) { const t = svg('text', {x:izq - 6, y:y(v) + 4, 'text-anchor':'end'}); t.textContent = corta(v); s.append(svg('line', {x1:izq, x2:W - 8, y1:y(v), y2:y(v), class:v ? 'g' : 'g0'}), t); }
      const cab = Math.max(1, Math.ceil(V.length / Math.max(2, Math.floor((W - izq) / 78)))); filas.forEach((f, i) => { if ((V.length - 1 - i) % cab) return; const t = svg('text', {x:x(i), y:H - 6, 'text-anchor':i === V.length - 1 ? 'end' : i ? 'middle' : 'start'}); t.textContent = fecha(f[g.eje], l).replace(/ 20(\d\d)$/, ' $1'); s.append(t); });
      const pts = V.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('L'), mira = svg('line', {class:'m', y1:arriba, y2:H - abajo}), punto = svg('circle', {r:5, class:'p'});
      s.append(svg('path', {d:`M${pts}L${x(V.length - 1)} ${y(min)}L${x(0)} ${y(min)}Z`, class:'a'}), svg('path', {d:'M' + pts, class:'l'}), mira, punto); d.replaceChildren(s, nota);
      const ve = i => { i = Math.max(0, Math.min(V.length - 1, i)); mira.setAttribute('x1', x(i)); mira.setAttribute('x2', x(i)); punto.setAttribute('cx', x(i)); punto.setAttribute('cy', y(V[i])); nota.replaceChildren(el('span', '', fecha(filas[i][g.eje], l)), el('b', '', pinta(V[i], k))); d._i = i; };
      s.onpointermove = s.onpointerdown = e => { const r = s.getBoundingClientRect(); ve(Math.round(((e.clientX - r.left) - izq - 8) / (W - izq - 24) * (V.length - 1))); };
      ve(d._i ?? V.length - 1); };
    d.tabIndex = 0; d.setAttribute('role', 'group'); d.setAttribute('aria-label', l ? 'Gráfica en el tiempo. Usa las flechas.' : 'Chart over time. Use the arrow keys.'); d.onkeydown = e => { const q = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (!q) return; e.preventDefault(); const n = (d._i ?? 0) + q; d._i = Math.max(0, Math.min(filas.length - 1, n)); ancho = 0; dibuja(); };
    new ResizeObserver(dibuja).observe(d); requestAnimationFrame(dibuja);
  };

  /** Arma la gráfica con sus medidas a elegir. «pinta(valor, columna)» da el formato. */
  function crea(cols, filas, g, pinta, l) {
    const d = el('div', 'gr'), caja = el('div', 'gr-c'), pie = filas.length > TOPE && !g.tiempo ? el('p', 'gr-p', [`First ${TOPE} of ${filas.length}`, `Los primeros ${TOPE} de ${filas.length}`]) : null; let va = g.inicia;
    const dibuja = () => (g.tiempo ? linea : barras)(caja, g, va, filas, pinta, l);
    if (g.medidas.length > 1) { const m = el('div', 'gr-m', null, {role:'group', 'aria-label':['What to show','Qué mostrar']}); g.medidas.forEach(i => { const b = X.boton('', cols[i].charAt(0).toUpperCase() + cols[i].slice(1), () => { va = i; [...m.children].forEach(q => q.setAttribute('aria-pressed', String(q === b))); dibuja(); }); b.setAttribute('aria-pressed', String(i === va)); m.append(b); }); d.append(m); } else d.append(el('p', 'gr-u', cols[va]));
    d.append(caja); if (pie) d.append(pie); dibuja(); return d;
  }
  return {mira, crea, fecha, esTiempo, esClave};
})();
