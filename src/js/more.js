// Moré AI: la app real, en versión de visita, dentro de su propio marco (more/). Aquí solo se abre y se le presta la IA.
(() => {
const {el} = X;
APPS.more = {t:['Moré AI','Moré AI'], s:['My Bible study assistant. It speaks Spanish','Mi asistente de estudio bíblico'], color:'#263457', crea() {
  const n = el('div', 'mo'), f = el('iframe', '', null, {title:'Moré AI', src:'more/index.html', allow:'clipboard-write', lang:'es'}), esp = el('p', 'mo-esp', ['Opening Moré AI…','Abriendo Moré AI…'], {role:'status'}), cortes = new Map();
  const manda = x => f.contentWindow?.postMessage(x, '*');
  addEventListener('message', async e => { if (e.source !== f.contentWindow || !e.data?.more) return; const {more, id, historia} = e.data;
    if (more === 'listo') { n.classList.add('lista'); esp.remove(); return; }
    if (more === 'corta') { cortes.get(id)?.abort(); return; }
    if (more !== 'pide' || !Array.isArray(historia)) return;
    const c = new AbortController(); cortes.set(id, c); manda({id}); await IA.lista; let ult = 0, t = null;
    try { t = await IA.flujo('more', {idioma:1, historia}, q => { const a = performance.now(); if (a - ult > 60) { ult = a; manda({id, texto:q}); } }, c.signal); } catch {} cortes.delete(id); manda({id, fin:true, todo:t}); });
  n.append(f, esp);
  return {n, foco() {}, pregunta() {}, escapa:() => false}; }};
})();
