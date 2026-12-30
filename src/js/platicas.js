// Las pláticas, guardadas solo en el navegador de quien escribe: hasta 20, por 30 días. Sin cuenta. Aparte, el servidor anota preguntas y respuestas sin decir de quién son (lib/registro.js en cerebro-publico).
// Un turno: {q: pregunta, P: piezas de la respuesta, s: el apunte firmado que recuerda el agente {a, f}, r: cómo se armó, m: 1 si la dejé escrita}
globalThis.PLATICAS = (() => {
const CLAVE = 'platicas', DIAS = 30 * 864e5, MAXIMO = 20;
const texto = x => typeof x === 'string' || Array.isArray(x) && x.length === 2 && x.every(y => typeof y === 'string');
// Las pláticas de antes guardaban texto corrido: se abren igual, como párrafos
const alDia = t => t && texto(t.q) ? Array.isArray(t.P) ? t : typeof t.t === 'string' && t.t.trim() ? {q:t.q, P:[{k:'de', id:null}, {k:'parte', h:'', t:t.t.split(/\n+/).filter(x => x.trim()).map(x => x.replace(/^(?:[-•*]|#{1,4}|>)\s+/, '')), p:[]}], r:null} : null : null;
const escribe = L => { try { localStorage.setItem(CLAVE, JSON.stringify(L.sort((a, b) => b.f - a.f).slice(0, MAXIMO))); } catch {} };
const lee = () => { try {
  const L = JSON.parse(localStorage.getItem(CLAVE)); if (!Array.isArray(L)) return [];
  return L.filter(s => s && typeof s.id === 'string' && s.f > Date.now() - DIAS && Array.isArray(s.T)).map(s => ({...s, T:s.T.map(alDia).filter(Boolean)})).filter(s => s.T.length).sort((a, b) => b.f - a.f);
} catch { return []; } };
return {
  lee, nueva:() => ({id:Date.now().toString(36) + Math.random().toString(36).slice(2, 6), f:Date.now(), T:[]}),
  guarda(s) { escribe([s, ...lee().filter(x => x.id !== s.id)]); }, quita(id) { escribe(lee().filter(x => x.id !== id)); },
  /** La que estaba abierta en esta pestaña, para seguirla si la página se cambia sola por una versión nueva */
  get abierta() { try { return sessionStorage.getItem('platica'); } catch { return null; } },
  set abierta(id) { try { id ? sessionStorage.setItem('platica', id) : sessionStorage.removeItem('platica'); } catch {} }
};
})();
