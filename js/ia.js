// La conexión con los agentes, que corren en el servidor de cerebro-publico.
// Una falla de red o de la IA se reintenta sola. Un tope no se reintenta: se dice cuándo se puede volver a preguntar.
// Ninguna falla apaga la IA: la siguiente pregunta siempre lo vuelve a intentar.
const SERVICIO = 'https://cerebro-publico-cyan.vercel.app/api';
globalThis.IA = (() => {
  const ESPERAS = [700, 2400], SILENCIO = 25000, AGUANTA = 12; // milisegundos entre intentos; sin noticias; segundos que vale la pena esperar
  const yo = {url:SERVICIO + '/chat', lista:null, get viva() { return !!this.url; }, get puede() { return this.viva; }, corre, flujo};
  const duerme = (ms, corta) => new Promise(r => { const t = setTimeout(r, ms); corta?.addEventListener('abort', () => { clearTimeout(t); r(); }, {once:true}); });

  // Lo que llega se junta en «r» y se avisa por «on»: texto(todo), paso(p), pieza(p), borra()
  function recibe(x, r, on) {
    if (x.borra) { r.texto = ''; r.piezas = []; on.borra?.(); }
    if (x.t) { r.texto += x.t; on.texto?.(r.texto); }
    if (x.p) { r.piezas.push(x.p); on.pieza?.(x.p); }
    if (x.paso) { r.pasos.push(x.paso); on.paso?.(x.paso); }
    for (const k of ['tabla', 'estado', 'sigue', 'apunte', 'revision', 'quedan', 'seg']) if (x[k] !== undefined) r[k] = x[k];
    if (x.alarma) r.alarma = x.alarma;
    if (x.fin) r.fin = true;
    if (x.error) r.fallo = x.error === 'espera' ? 'espera' : 'ia';
  }

  async function intenta(modo, datos, on, corta) {
    const r = {texto:'', piezas:[], pasos:[]}, c = new AbortController(), para = () => c.abort(); let reloj = setTimeout(para, SILENCIO);
    corta?.addEventListener('abort', para);
    try {
      const w = await fetch(yo.url, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({modo, ...datos}), signal:c.signal, credentials:'omit', referrerPolicy:'origin'});
      if (!w.ok) {
        const x = await w.json().catch(() => ({}));
        if (w.status === 429) { r.fallo = x.error === 'espera' ? 'espera' : 'tope'; r.en = +x.en || +w.headers.get('retry-after') || 60; } else r.fallo = w.status < 500 ? 'no' : 'ia';
        return r;
      }
      const lee = w.body.getReader(), d = new TextDecoder(); let resto = '';
      for (;;) {
        const {done, value} = await lee.read(); if (done) break;
        clearTimeout(reloj); reloj = setTimeout(para, SILENCIO); resto += d.decode(value, {stream:true});
        for (let i; (i = resto.indexOf('\n')) >= 0;) { const q = resto.slice(0, i); resto = resto.slice(i + 1); if (q.startsWith('data:')) recibe(JSON.parse(q.slice(5)), r, on); }
      }
      if (!r.fin && !r.fallo) r.fallo = 'red';
    } catch { r.fallo ||= 'red'; }
    finally { clearTimeout(reloj); corta?.removeEventListener('abort', para); }
    return r;
  }

  /** Pregunta a un agente. Devuelve lo que contestó; si no se pudo, trae «fallo» (red, ia, tope, espera, no) y, en los topes, «en» segundos. */
  async function corre(modo, datos, on = {}, corta) {
    let r;
    for (let n = 0; ; n++) {
      r = await intenta(modo, datos, on, corta);
      if (corta?.aborted || !r.fallo || r.fallo === 'tope' || r.fallo === 'no') break;
      if (r.texto.length > 40 && !on.entera) { delete r.fallo; r.cortada = true; break; } // se cortó con algo ya leído: eso se conserva
      if (n >= ESPERAS.length || r.en > AGUANTA) break;
      on.otra?.(n + 1); await duerme(r.en ? r.en * 1000 : ESPERAS[n], corta);
      if (corta?.aborted) break;
      on.borra?.();
    }
    if (r.fallo) r.texto = '';
    return r;
  }
  async function flujo(modo, datos, alLlegar, corta) { return (await corre(modo, datos, {texto:alLlegar}, corta)).texto || null; }

  // Solo se apaga si el propio servidor dice que está apagado
  yo.lista = fetch(SERVICIO + '/estado', {credentials:'omit', referrerPolicy:'origin', signal:AbortSignal.timeout?.(6000)}).then(r => r.json()).then(x => { if (x.ia === false) yo.url = ''; }).catch(() => {});
  /** Cuánto falta, en palabras: [inglés, español] */
  yo.falta = s => s < 90 ? ['in a minute', 'en un minuto'] : s < 3000 ? [`in ${Math.ceil(s / 60)} minutes`, `en ${Math.ceil(s / 60)} minutos`] : s < 5400 ? ['in an hour', 'en una hora'] : s < 72000 ? [`in ${Math.round(s / 3600)} hours`, `en ${Math.round(s / 3600)} horas`] : ['tomorrow', 'mañana'];
  return yo;
})();
