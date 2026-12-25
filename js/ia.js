// IA de verdad. Sin dirección queda apagada y la página usa sus respuestas preparadas. Si falla o se acaba lo gratis del día, igual.
globalThis.IA = { url:'', falla:0,
 lista:null, get puede() { return !!this.url; },
 get viva() { return !!this.url && Date.now() > this.falla; },
 async llama(cuerpo, corta) { const r = await fetch(this.url, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(cuerpo), signal:corta, credentials:'omit', referrerPolicy:'origin'}); if (!r.ok) { if (r.status === 503) this.falla = Date.now() + 60000; throw new Error(r.status); } return r; },
 // Una respuesta completa en datos
 async pide(modo, datos, corta) { if (!this.viva) return null; const c = new AbortController(), t = setTimeout(() => c.abort(), 15000), s = () => c.abort(); corta?.addEventListener('abort', s); try { return await (await this.llama({modo, ...datos}, c.signal)).json(); } catch { return null; } finally { clearTimeout(t); corta?.removeEventListener('abort', s); } },
 // Una respuesta que va llegando. alLlegar recibe todo el texto hasta ese momento. Devuelve el texto o null si no llegó nada.
 async flujo(modo, datos, alLlegar, corta) { if (!this.viva) return null; const c = new AbortController(), s = () => c.abort(); let t = setTimeout(s, 20000), todo = ''; corta?.addEventListener('abort', s);
  try { const l = (await this.llama({modo, ...datos}, c.signal)).body.getReader(), d = new TextDecoder(); let resto = ''; for (;;) { const {done, value} = await l.read(); if (done) break; clearTimeout(t); t = setTimeout(s, 12000); resto += d.decode(value, {stream:true}); let i; while ((i = resto.indexOf('\n')) >= 0) { const q = resto.slice(0, i); resto = resto.slice(i + 1); if (q.startsWith('data:')) { const x = JSON.parse(q.slice(5)); if (x.t) { todo += x.t; alLlegar(todo); } } } } return todo || null; }
  catch { return corta?.aborted || todo.length > 40 ? todo : null; } finally { clearTimeout(t); corta?.removeEventListener('abort', s); } } };
