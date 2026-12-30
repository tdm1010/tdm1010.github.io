// Una pestaña que se queda abierta sigue con la página de ese día. Aquí se revisa si ya hay otra versión y se cambia sola, sin perder la plática.
// Se cambia cuando no estorba: con la pestaña escondida, al volver a ella, o tras 5 minutos sin tocarla. Nunca con algo a medio escribir, una respuesta en camino, una demo abierta o el cerebro a medio recorrer.
// Si alguien pregunta desde una versión vieja, primero se cambia y luego se hace esa misma pregunta (la guarda agente.js con «antes»).
globalThis.VERSION = (() => {
const MIA = document.querySelector('meta[name=version]')?.content, MIN = 6e4, CADA = 10 * MIN, QUIETA = 5 * MIN, OTRA_VEZ = 15 * MIN, CLAVE = 'version';
let nueva = null, vista = 0, tocada = Date.now();
const lee = k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } };
const libre = () => !document.querySelector('.para') && ![...document.querySelectorAll('textarea,input')].some(e => e.value.trim()) && !document.querySelector('#ventana[open]') && document.querySelector('#cerebro')?.dataset.nivel === '0';
// Si después de cambiarse sigue igual (la red guardó la de antes), no insiste: espera un rato. Sin dónde anotarlo no se cambia, para no dar vueltas
function cambia(q) {
  const x = lee(CLAVE); if (x?.v === nueva && Date.now() - x.t < OTRA_VEZ) return false;
  try { sessionStorage.setItem(CLAVE, JSON.stringify({v:nueva, t:Date.now(), l:X.L, ...(q && {q})})); } catch { return false; }
  location.reload(); return true;
}
async function mira(espera = 5000) {
  if (!MIA || nueva) return; vista = Date.now();
  try { const w = await fetch('version.txt', {cache:'no-store', credentials:'omit', signal:AbortSignal.timeout(espera)}), t = w.ok ? (await w.text()).trim() : ''; if (/^[0-9a-f]{12}$/.test(t) && t !== MIA) nueva = t; } catch {} // sin red se queda como está
}
const siSePuede = () => { if (nueva && libre()) cambia(); };
['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(k => addEventListener(k, () => { tocada = Date.now(); }, {passive:true, capture:true}));
async function vuelve() { if (document.hidden) return siSePuede(); const t = Date.now(); if (t - vista > MIN) await mira(); if (tocada < t) siSePuede(); }
if (MIA) {
  vista = Date.now(); document.addEventListener('visibilitychange', vuelve); addEventListener('focus', vuelve); addEventListener('pageshow', e => { if (e.persisted) vuelve(); });
  setInterval(async () => { await mira(); if (document.hidden || Date.now() - tocada > QUIETA) siSePuede(); }, CADA);
}
return {
  /** Verdadero si la página se acaba de recargar sola por una versión nueva */
  get cambio() { return lee(CLAVE)?.l !== undefined; },
  /** Antes de preguntar. Verdadero si la página se va a cambiar: la pregunta se hace sola al volver. */
  async antes(q) { if (MIA && Date.now() - vista > CADA) await mira(1200); return !!nueva && cambia(q); },
  /** Lo que quedó pendiente antes de cambiarse: el idioma y la pregunta. Se entrega una vez. */
  pendiente() { const x = lee(CLAVE); if (!x || x.l === undefined) return null; try { sessionStorage.setItem(CLAVE, JSON.stringify({v:x.v, t:x.t})); } catch {} return {l:x.l, q:x.q}; }
};
})();
