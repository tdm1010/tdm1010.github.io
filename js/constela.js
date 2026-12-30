// El mapa que acompaña a la plática: cada punto es un proyecto, con el color de su área. Se encienden los que el agente está leyendo
// y se quedan marcados los que ya salieron. Es el mismo cerebro de la portada, visto de lejos.
globalThis.CONSTELA = (() => {
const VUELTA = Math.PI * 2, ORO = Math.PI * (3 - Math.sqrt(5));
const azar = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s), s ^= s + Math.imul(s ^ s >>> 7, 61 | s), ((s ^ s >>> 14) >>> 0) / 4294967296);

// Los puntos, sus uniones y el polvo de fondo son siempre los mismos: se calculan una vez
let red = null;
function arma() {
  if (red) return red;
  const {TEMAS, P} = DATOS, r = azar(77), puntos = [], lugar = new Map();
  TEMAS.forEach((t, k) => {
    const a = k / TEMAS.length * VUELTA - 1.2, cx = Math.cos(a) * .6, cy = Math.sin(a) * .62, ids = [...t.p, ...(t.m || [])].filter(id => P[id] && !lugar.has(id));
    ids.forEach((id, j) => {
      const d = .3 * Math.sqrt((j + .5) / Math.max(6, ids.length)), g = j * ORO + k;
      lugar.set(id, puntos.length); puntos.push({id, k, x:cx + Math.cos(g) * d, y:cy + Math.sin(g) * d, f:r() * VUELTA, luz:0, meta:0, visto:0});
    });
  });
  const uniones = [], une = (a, b) => { if (a !== b && !uniones.some(([x, y]) => x === a && y === b || x === b && y === a)) uniones.push([a, b]); };
  puntos.forEach((p, i) => {
    const cerca = puntos.map((q, j) => [j, (p.x - q.x) ** 2 + (p.y - q.y) ** 2]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]); cerca.slice(0, 2).forEach(([j]) => une(i, j));
    (CHAT.POR[p.id]?.f || []).forEach(id => { if (lugar.has(id)) une(i, lugar.get(id)); });
  });
  const polvo = Array.from({length:110}, () => { const a = r() * VUELTA, d = Math.sqrt(r()) * .98; return [Math.cos(a) * d, Math.sin(a) * d, .22 + r() * .34]; });
  return red = {puntos, lugar, uniones, polvo};
}

/** Dibuja el mapa en un lienzo. «toca» recibe el proyecto que se tocó; «mira», el que está debajo del cursor o null. */
return (lienzo, {toca, mira} = {}) => {
  const {lugar, uniones, polvo, puntos:base} = arma(), puntos = base.map(p => ({...p})), g = lienzo.getContext('2d'), {quieto} = X;
  let w = 0, h = 0, seVe = false, cuadro = 0, reloj = 0, antes = 0, bajo = -1;
  const lado = p => { const m = quieto.matches ? 0 : .012; return [w / 2 + (p.x + Math.sin(reloj * .00022 + p.f) * m) * w * .47, h / 2 + (p.y + Math.cos(reloj * .00019 + p.f) * m) * h * .47]; };
  const color = (k, a) => `rgba(${MUNDO.COLOR[k]},${a})`;

  function dibuja() {
    if (!w) return; g.clearRect(0, 0, w, h);
    const hay = puntos.some(p => p.meta), C = puntos.map(lado), z = Math.max(.8, Math.min(1.25, Math.min(w, h) / 280));
    for (const [x, y, a] of polvo) { g.fillStyle = `rgba(190,202,230,${a})`; g.fillRect(w / 2 + x * w * .49, h / 2 + y * h * .49, 1.3, 1.3); }
    for (const [i, j] of uniones) {
      const a = puntos[i], b = puntos[j], l = Math.min(a.luz, b.luz), v = .17 + .12 * Math.min(a.visto, b.visto) + .6 * l + .16 * Math.max(a.luz, b.luz);
      g.strokeStyle = l > .1 ? `rgba(243,220,182,${v})` : `rgba(178,192,224,${v})`; g.lineWidth = l > .1 ? 1.2 : .8; g.beginPath(); g.moveTo(...C[i]); g.lineTo(...C[j]); g.stroke();
    }
    puntos.forEach((p, i) => {
      const [x, y] = C[i], enc = Math.max(p.luz, i === bajo ? .8 : 0), r = (2.7 + p.visto * .9 + enc * 2.4) * z;
      if (enc > .02) { const R = r * 6, d = g.createRadialGradient(x, y, 0, x, y, R); d.addColorStop(0, color(p.k, .5 * enc)); d.addColorStop(1, color(p.k, 0)); g.fillStyle = d; g.beginPath(); g.arc(x, y, R, 0, VUELTA); g.fill(); }
      g.fillStyle = enc > .5 ? '#fff8ea' : color(p.k, Math.min(1, (hay ? .5 : .92) + p.visto * .4 + enc)); g.beginPath(); g.arc(x, y, r, 0, VUELTA); g.fill();
      if (p.visto > .5 && enc < .5) { g.strokeStyle = color(p.k, .45); g.lineWidth = 1; g.beginPath(); g.arc(x, y, r + 3.5, 0, VUELTA); g.stroke(); }
    });
  }
  const mueve = dt => { let sigue = false; puntos.forEach(p => { const d = p.meta - p.luz; if (Math.abs(d) > .004) { p.luz += d * Math.min(1, dt * .006); sigue = true; } else p.luz = p.meta; }); return sigue; };
  function paso(t) {
    cuadro = 0; if (!seVe || document.hidden) { antes = 0; return; }
    const dt = antes ? Math.min(60, t - antes) : 16; antes = t; reloj += dt;
    if (quieto.matches) { puntos.forEach(p => { p.luz = p.meta; }); dibuja(); return; }
    mueve(dt); dibuja(); anda();
  }
  const anda = () => { cuadro ||= requestAnimationFrame(paso); };
  const mide = () => { const a = lienzo.clientWidth, b = lienzo.clientHeight, z = Math.min(devicePixelRatio || 1, 2); if (!a || !b || a === w && b === h) return; w = a; h = b; lienzo.width = w * z; lienzo.height = h * z; g.setTransform(z, 0, 0, z, 0, 0); dibuja(); };
  new ResizeObserver(mide).observe(lienzo);
  new IntersectionObserver(([x]) => { seVe = x.isIntersecting; if (seVe) { mide(); anda(); } }).observe(lienzo);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) anda(); });

  if (toca) {
    const halla = (e, tope) => { const r = lienzo.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let m = -1, d = tope * tope; puntos.forEach((p, i) => { const [a, b] = lado(p), q = (a - x) ** 2 + (b - y) ** 2; if (q < d) { d = q; m = i; } }); return m; };
    const cambia = i => { if (i === bajo) return; bajo = i; lienzo.style.cursor = i < 0 ? '' : 'pointer'; mira?.(i < 0 ? null : puntos[i].id, i < 0 ? null : lado(puntos[i])); anda(); };
    lienzo.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') cambia(halla(e, 18)); });
    lienzo.addEventListener('pointerleave', () => cambia(-1));
    lienzo.addEventListener('click', e => { const i = halla(e, e.pointerType === 'touch' ? 26 : 18); if (i >= 0) { cambia(-1); toca(puntos[i].id); } });
  }
  return {
    /** Enciende estos proyectos y apaga los demás */
    lee(ids) { puntos.forEach(p => { p.meta = 0; }); ids.forEach(id => { const i = lugar.get(id); if (i !== undefined) puntos[i].meta = 1; }); anda(); },
    /** Marca los que ya salieron en esta plática */
    vistos(ids) { puntos.forEach(p => { p.visto = ids.has(p.id) ? 1 : 0; }); anda(); }
  };
};
})();
