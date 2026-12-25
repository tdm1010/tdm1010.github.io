// La misma IA de la página, pero dentro de un artefacto de Claude: contesta Claude con la cuenta de quien lo abre. Sin permiso o sin IA, todo sigue con las respuestas preparadas.
globalThis.IA = { url:'', falla:0, claude:null,
 lista:null, get puede() { return !!this.claude; },
 get viva() { return !!this.claude && Date.now() > this.falla; },
 fallo(e) { if (e?.code === 'cancelled') return; if (['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e?.code)) this.claude = null; else this.falla = Date.now() + 60000; },
 turnos(modo, datos) { const p = SERVIDOR.arma({modo, ...datos}); return p && [{role:'user', content:p.system + '\n\n---\nThe conversation starts now. Answer only the last message.'}, ...p.mensajes]; },
 async pide(modo, datos, corta) { const h = this.viva && this.turnos(modo, datos); if (!h) return null; try { return SERVIDOR.limpia(modo, (await this.claude(h, {cache:false, signal:corta})).text); } catch (e) { this.fallo(e); return null; } },
 async flujo(modo, datos, alLlegar, corta) { const h = this.viva && this.turnos(modo, datos); if (!h) return null; try { return (await this.claude(h, {cache:false, signal:corta, modelTier:modo === 'explica' ? 'quick' : 'default', onText:({text}) => alLlegar(text)})).text; } catch (e) { this.fallo(e); return corta?.aborted ? e?.text || '' : e?.code !== 'refused' && (e?.text || '').length > 40 ? e.text : null; } } };
IA.lista = globalThis.claude?.use?.('sample').then(s => { IA.claude = s; }, () => {});
