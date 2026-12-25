// IA de verdad, por el servidor de cerebro-publico. Al abrir pregunta si está encendida; si no, o si se acabó el presupuesto, la página usa sus respuestas guardadas.
const SERVICIO = 'https://cerebro-publico-cyan.vercel.app/api';
globalThis.IA = { url:'', falla:0,
 lista:null, get puede() { return this.viva; },
 get viva() { return !!this.url && Date.now() > this.falla; },
 // Una respuesta que va llegando. «on» recibe texto(todo), paso(p). Devuelve {texto, tabla, estado, alarma} o null si no se pudo.
 async corre(modo, datos, on = {}, corta) { if (!this.viva) return null; const c = new AbortController(), s = () => c.abort(), r = {texto:''}; let llego = false, t = setTimeout(s, 20000), fin = false; corta?.addEventListener('abort', s);
  try { const w = await fetch(this.url, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({modo, ...datos}), signal:c.signal, credentials:'omit', referrerPolicy:'origin'}); if (!w.ok) { if (w.status !== 400 && w.status !== 413) this.falla = Date.now() + (w.status === 429 ? 60000 : 180000); return null; }
   llego = true; const l = w.body.getReader(), d = new TextDecoder(); let resto = ''; for (;;) { const {done, value} = await l.read(); if (done) break; clearTimeout(t); t = setTimeout(s, 15000); resto += d.decode(value, {stream:true}); let i; while ((i = resto.indexOf('\n')) >= 0) { const q = resto.slice(0, i); resto = resto.slice(i + 1); if (!q.startsWith('data:')) continue; const x = JSON.parse(q.slice(5)); if (x.borra) r.texto = ''; if (x.t) { r.texto += x.t; on.texto?.(r.texto); } if (x.paso) on.paso?.(x.paso); if (x.tabla) r.tabla = x.tabla; if (x.estado) r.estado = x.estado; if (x.alarma) r.alarma = true; if (x.fin) fin = true; if (x.error) { this.falla = Date.now() + 60000; return null; } } } }
  catch { if (!llego && !corta?.aborted) this.falla = Date.now() + 180000; } finally { clearTimeout(t); corta?.removeEventListener('abort', s); }
  return fin || corta?.aborted || (r.texto.length > 40 && !on.entera) ? r : null; },
 async flujo(modo, datos, alLlegar, corta) { return (await this.corre(modo, datos, {texto:alLlegar}, corta))?.texto || null; } };
IA.lista = fetch(SERVICIO + '/estado', {credentials:'omit', referrerPolicy:'origin', signal:AbortSignal.timeout?.(6000)}).then(r => r.json()).then(x => { if (x.ia) IA.url = SERVICIO + '/chat'; }).catch(() => {});
