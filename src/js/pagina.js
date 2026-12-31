globalThis.PAGINA = (() => {
const {$, $$, el, ic, svg, boton, pon, quieto, dedo} = X, {P} = DATOS;
// ---- Íconos de las apps ----
let nd = 0; const icono = id => { const g = 'ig' + (++nd), C = {alba:['#3ddc75','#12a150'], teams:['#7b83eb','#444791'], more:['#33457a','#1c2747']}[id], s = svg('svg', {viewBox:'0 0 60 60', class:'icono', 'aria-hidden':'true'}, svg('defs', {}, svg('linearGradient', {id:g, x1:0, y1:0, x2:0, y2:1}, svg('stop', {offset:0, 'stop-color':C[0]}), svg('stop', {offset:1, 'stop-color':C[1]}))), svg('path', {d:'M30 0C52.5 0 60 7.5 60 30S52.5 60 30 60 0 52.5 0 30 7.5 0 30 0z', fill:`url(#${g})`}));
  if (id === 'alba') s.append(svg('path', {d:'M30 13c10 0 17.5 7 17.5 16S40 45 30 45c-2.6 0-5-.5-7.200-1.300L14 47l2.700-7.800C14 36.500 12.500 33 12.500 29 12.500 20 20 13 30 13z', fill:'#fff'}), svg('path', {d:'M30 21.500v15M22.500 29h15', stroke:C[1], 'stroke-width':4.6, 'stroke-linecap':'round'}));
  if (id === 'teams') s.append(svg('path', {d:'M17 14h26a5 5 0 015 5v17a5 5 0 01-5 5H28l-9 7v-7h-2a5 5 0 01-5-5V19a5 5 0 015-5z', fill:'#fff'}), svg('path', {d:'M22 34v-5M30 34V21M38 34v-9', stroke:C[1], 'stroke-width':4.4, 'stroke-linecap':'round'}));
  if (id === 'more') [[17,'#fff'],[11,'#EAC195'],[5,'#8EBBF2']].forEach(([r, c]) => s.append(svg('path', {d:`M${30 - r} 39a${r} ${r} 0 01${2 * r} 0`, fill:'none', stroke:c, 'stroke-width':3.6, 'stroke-linecap':'round'}))); return s; };

// ---- Recorrer la página: llevar a la persona a un punto, sin que se sienta un salto ----
const barra = $('#barra'), tope = () => barra.getBoundingClientRect().bottom + 14; let viaje = 0, llevando = 0; const alto = () => { viaje++; }; ['touchstart', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, alto, {passive:true, capture:true})); // si la persona toca algo, ella manda; la rueda se atiende más abajo
/** Baja o sube hasta que «e» queda bajo la barra, o a «aire» pixeles de arriba. Sin «e», hasta arriba. «e» también puede ser una función que diga a qué altura. Con «llega», arranca de inmediato y frena suave: es el paso de una sección a otra. Devuelve cuánto va a tardar. */
const lleva = (e, aire, llega) => { const yo = ++viaje, de = scrollY, donde = () => Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, typeof e === 'function' ? e() : e ? scrollY + e.getBoundingClientRect().top - (aire ?? tope()) : 0)), D = Math.abs(donde() - de); if (D < 3) return 0; iman(false); if (quieto.matches) { llevando = performance.now(); scrollTo({top:donde(), behavior:'instant'}); return 0; }
  const T = llega ? Math.min(920, 540 + D * .28) : Math.min(1150, 520 + D * .42), t0 = performance.now(), suave = llega ? u => 1 - (1 - u) ** 4 * (1 + 2 * u) : u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; let antes = de; llevando = t0; const paso = t => { if (yo !== viaje) return; if (Math.abs(scrollY - antes) > 60 && t - t0 > 60) return; const u = Math.max(0, Math.min(1, (t - t0) / T)), y = de + (donde() - de) * suave(u); llevando = performance.now(); scrollTo({top:y, behavior:'instant'}); antes = scrollY; if (u < 1) requestAnimationFrame(paso); }; requestAnimationFrame(paso); return T; };

// ---- Dónde se para cada sección: centrada en lo que se ve debajo de la barra. Si no cabe, su principio queda bajo la barra ----
const regla = el('i', 'regla', null, {'aria-hidden':'true'}); document.body.append(regla); /* mide lo que ocupa la barra */ const PIE = 78; // lo que ocupa abajo el botón de preguntar
/** Entre qué alturas de la página se lee bien una sección: [donde empieza, donde termina]. Si cabe completa, las dos son la misma */
const lugar = (a, b = a) => { const y = scrollY, B = regla.offsetHeight, H = innerHeight, t = a.getBoundingClientRect().top + y, f = b.getBoundingClientRect().bottom + y, h = f - t, libre = H - B - (h <= H - B - PIE - 12 ? PIE : 0); /* si casi cabe, se aprovecha también lo de abajo */ if (h <= libre - 12) { const x = t - B - (libre - h) / 2; return [x, x]; } return [t - B - 10, Math.max(t - B - 10, f - H + PIE)]; };
const PARADAS = [() => [0, 0], () => { const n = $('#ask'); const L = lugar($('.i-ini')); return agente?.hay() ? [L[0], Math.max(L[0], n.offsetTop + n.offsetHeight - innerHeight)] : L; }, () => lugar($('#demos .titulo'), $('#vitrina')), () => lugar($('#life .titulo'), $('.album')), () => { const m = document.documentElement.scrollHeight - innerHeight, [x] = lugar($('.adios')); return m - x < 160 ? [m, m] : [x, m]; }];
const demos = () => { campo(false, true); lleva(() => PARADAS[2]()[0]); };
// ---- El paso entre secciones: un gesto, una sección ----
// Con la rueda o el panel táctil, la página se va de inmediato a la sección que sigue y se para centrada. Si la sección es más alta que la pantalla, o es la plática, se recorre libre y se detiene en su orilla; el siguiente gesto pasa a la otra.
// Con el dedo lo hace el navegador (scroll-snap), que respeta el impulso: cada sección es un «imán» del alto que ocupa. Con «reducir movimiento», todo queda libre
const fondo = () => document.documentElement.scrollHeight - innerHeight, paradas = () => PARADAS.map(f => f().map(x => Math.max(0, Math.min(fondo(), x))));
const imanes = el('div', 'imanes', null, {'aria-hidden':'true'}); PARADAS.forEach(() => imanes.append(el('i'))); document.body.append(imanes);
const libre = () => quieto.matches || v.open || !!$('html.con-lado') || dock.classList.contains('teclado') || !!agente?.sola();
const coloca = () => paradas().forEach(([a, b], k) => { const e = imanes.children[k].style; e.top = Math.round(a) + 'px'; e.height = Math.floor(b - a + innerHeight) + 'px'; });
function iman(si) { if (si) coloca(); document.documentElement.classList.toggle('iman', si); }
{ let dura = 0, ultimo = -1e4, previa = 0, pico = 0, lado = 0, suma = 0, usado = false, meta = null, L = null; // dura: hasta cuándo va el paso; usado: este gesto ya hizo lo suyo
  /** La sección a la que se va desde «y»: [cuál, a qué orilla] */
  const otra = (y, s) => { const k = s > 0 ? L.findIndex(x => x[0] > y + 2) : L.findLastIndex(x => x[1] < y - 2); return k < 0 ? null : [k, s > 0 ? 0 : 1]; };
  const dentro = y => L.find(([a, b]) => y >= a - 2 && y <= b + 2);
  const quita = () => { const c = $('#dock textarea'); if (!(c && document.activeElement === c && c.value.trim())) campo(false, true); };
  const pasa = (y, s) => { const o = otra(y, s); if (!o) return 0; if (o[0]) quita(); return lleva(() => paradas()[o[0]][o[1]], 0, true); };
  // Dentro de una sección alta: sigue a la mano, sin pasarse de la orilla
  const corre = (a, tau) => { if (meta !== null) { meta = a; return; } meta = a; iman(false); const yo = ++viaje; let y = scrollY, t0 = performance.now(); const f = t => { if (yo !== viaje) { meta = null; return; } y += (meta - y) * (1 - Math.exp(-Math.max(1, t - t0) / tau)); t0 = t; const fin = Math.abs(meta - y) < .6; scrollTo({top:fin ? meta : y, behavior:'instant'}); if (fin) meta = null; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const suyo = (e, s) => { for (let n = e.target; n && n !== document.body && n.nodeType === 1; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY) && (s > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return true; };
  addEventListener('wheel', e => { const s = Math.sign(e.deltaY); if (e.ctrlKey || !s && !e.deltaX) return; if (libre() || Math.abs(e.deltaX) > Math.abs(e.deltaY) || suyo(e, s)) { viaje++; return; }
    e.preventDefault(); const t = performance.now(), d = e.deltaY * [1, 18, innerHeight][e.deltaMode], f = Math.abs(d), pausa = t - ultimo > 180 || s !== lado; ultimo = t; lado = s;
    if (t < dura) { if (pausa) { usado = false; pico = 0; } previa = f; pico = Math.max(pico, f); return; }
    // El impulso de un panel táctil solo baja: si vuelve a subir, o si la mano sigue empujando igual, es otro gesto
    const nuevo = pausa || f > previa * 2.4 + 10 || (t > dura + 380 && f >= pico * .8); if (nuevo || !L) { usado = false; suma = 0; pico = f; previa = f; L = paradas(); } else { previa = Math.min(previa, f); pico = Math.max(pico, f); } if (usado) return;
    const y = meta ?? scrollY, S = dentro(y); if (S && (s > 0 ? y < S[1] - 2 : y > S[0] + 2)) { const a = Math.max(S[0], Math.min(S[1], y + d)); corre(a, f >= 90 ? 85 : 26); if (a === S[s > 0 ? 1 : 0]) { usado = true; dura = t; previa = f; } return; }
    suma += f; if (suma < 8) return; usado = true; meta = null; dura = t + pasa(y, s); previa = f; }, {passive:false});
  addEventListener('keydown', e => { const s = e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey) ? 1 : e.key === 'PageUp' || e.key === ' ' ? -1 : 0; if (!s || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || libre() || e.target.closest?.('input,textarea,button,a,summary,select,[contenteditable]')) return; e.preventDefault(); L = paradas(); const y = scrollY, S = dentro(y); if (S && (s > 0 ? y < S[1] - 2 : y > S[0] + 2)) { quita(); lleva(() => Math.max(S[0], Math.min(S[1], y + s * (innerHeight - regla.offsetHeight - PIE))), 0, true); } else pasa(y, s); });
  addEventListener('touchstart', () => { if (!dock.contains(document.activeElement)) iman(dedo.matches && !libre() && !$('#ask [aria-busy=true]')); }, {passive:true, capture:true});
  new ResizeObserver(() => { L = null; if ($('html.iman')) coloca(); }).observe(document.body); }

// ---- El agente vive en la página ----
let agente = null; const pregunta = (t, fija) => agente.pregunta(t, fija), caso = p => pregunta(CHAT.POR[p].q, CHAT.POR[p]);

// ---- Ventana de las demos: crece desde donde se tocó, tiene su dirección y «atrás» la cierra ----
const DEMOS = ['alba','teams','more'].filter(id => APPS[id]), deLugar = () => DEMOS.find(k => k === location.hash.slice(1)), v = $('#ventana'), escena = $('#escena'), tema = $('meta[name=theme-color]'), hechas = {}; let abierta = null, empujada = false, origen = null, anima = null;
$('#cerrar').append(ic('atras'), el('span', '', ['Back','Volver'])); $('#cerrar').onclick = () => cierra();
const recorte = e => { const r = e?.isConnected && e.getBoundingClientRect(); if (!r || !r.width || r.bottom < 0 || r.top > innerHeight) return null; return `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round ${Math.min(24, r.height * .24)}px)`; };
// Mientras una ventana está abierta, la página se queda clavada donde iba: ni el teclado ni «atrás» la mueven
// Al soltarla, Safari todavía acomoda su barra y el teclado: se cuida el lugar un momento, hasta que la persona toca
let yPag = 0, cuida = 0; /** Una ventana está abierta, o se acaba de cerrar y la página está volviendo a su lugar */ const clavada = () => document.documentElement.classList.contains('quieta') || performance.now() < cuida, suya = () => { cuida = 0; }; ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, suya, {passive:true, capture:true}));
const regresa = t => { cuida = t; const paso = () => { if (performance.now() >= cuida) return; if (Math.abs(scrollY - yPag) > 1) scrollTo({top:yPag, behavior:'instant'}); if (performance.now() < cuida) requestAnimationFrame(paso); }; paso(); };
const recuerda = modo => { try { history.scrollRestoration = modo; } catch {} }, clava = () => { yPag = scrollY; recuerda('manual'); document.documentElement.classList.add('quieta'); document.body.style.top = -yPag + 'px'; }, libera = () => { document.documentElement.classList.remove('quieta', 'tecla'); document.body.style.top = ''; regresa(performance.now() + 700); recuerda('auto'); };
const muestra = (id, de) => { anima?.cancel(); if (!hechas[id]) { hechas[id] = APPS[id].crea(); escena.append(hechas[id].n); } for (const k in hechas) hechas[k].n.hidden = k !== id; const ya = v.open; abierta = id; v.dataset.app = id; pon($('#v-titulo'), APPS[id].t); tema.content = innerWidth <= 700 ? APPS[id].color : '#12151d'; document.documentElement.style.setProperty('--fa', APPS[id].color);
  if (!ya) { origen = de || null; clava(); v.showModal(); v.focus({preventScroll:true}); if (!quieto.matches) { const r = recorte(de), k = r ? [{clipPath:r, opacity:.4}, {opacity:1, offset:.25}, {clipPath:'inset(0px 0px 0px 0px round 0px)', opacity:1}] : [{transform:'translateY(26px)', opacity:0}, {transform:'none', opacity:1}]; anima = v.animate(k, {duration:r ? 460 : 260, easing:'cubic-bezier(.22,.9,.24,1)'}); if (r) escena.animate([{transform:'scale(.94)'}, {transform:'none'}], {duration:420, easing:'cubic-bezier(.22,.9,.24,1)'}); } }
  hechas[id].alVer?.(); hechas[id].foco?.(); };
const oculta = () => { if (!abierta) return; abierta = null; document.activeElement?.blur?.(); const fin = () => { v.close(); v.style.cssText = ''; libera(); v.classList.remove('apretado', 'teclado'); tema.content = '#191d27'; origen?.closest?.('button')?.focus({preventScroll:true, ...(X.dedo.matches && {focusVisible:false})}); }; if (quieto.matches || !v.open) return fin(); anima?.cancel(); const r = recorte(origen); anima = v.animate(r ? [{clipPath:'inset(0px 0px 0px 0px round 0px)', opacity:1}, {opacity:1, offset:.7}, {clipPath:r, opacity:0}] : [{transform:'none', opacity:1}, {transform:'translateY(26px)', opacity:0}], {duration:r ? 300 : 200, easing:'cubic-bezier(.4,0,.2,1)', fill:'forwards'}); const a = anima; a.onfinish = () => { fin(); a.cancel(); }; };
const cierra = () => { if (!v.open) return; if (empujada) { empujada = false; const a = abierta; history.back(); setTimeout(() => { if (abierta === a) oculta(); }, 250); } else { try { history.replaceState(null, '', location.pathname + location.search); } catch {} oculta(); } };
/** Abre una demo. Con «ask» no se abre nada: la pregunta se hace en la página. */
const abre = (id, t, de, _, fija) => { if (id === 'ask') return t ? pregunta(t, fija) : agente.sigue(); if (abierta === id) return; const ya = v.open; if (!ya) recuerda('manual'); try { history[ya ? 'replaceState' : 'pushState']({app:id}, '', '#' + id); if (!ya) empujada = true; } catch { empujada = false; } muestra(id, de); };
addEventListener('popstate', () => { const id = deLugar(); if (id) { muestra(id); empujada = !!history.state?.app; } else { empujada = false; oculta(); } });
v.addEventListener('close', () => { if (!abierta || v.open) return; if (empujada) history.back(); else oculta(); }); // si la cerró el navegador
v.addEventListener('cancel', e => { e.preventDefault(); if (hechas[abierta]?.escapa?.()) return; cierra(); });
// Con el teclado abierto, la ventana mide lo que de verdad se ve, y el campo de la página se para justo encima
const vv = globalThis.visualViewport, dock = $('#dock'), sobre = () => { if (!vv || vv.scale > 1.05) return; const con = !v.open && dock.contains(document.activeElement) ? Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) : 0; dock.style.transform = con > 60 ? `translateY(${-con}px)` : ''; dock.classList.toggle('teclado', con > 60 || !v.open && dock.contains(document.activeElement) && document.documentElement.clientHeight - vv.height > 120); }, teclado = () => { sobre(); if (!vv || !v.open || !abierta || vv.scale > 1.05) return; const escribe = document.activeElement?.matches?.('textarea,input,iframe'), con = !!escribe && Math.max(innerHeight, document.documentElement.clientHeight) - vv.height > 120; /* con el teclado, Safari encoge innerHeight; clientHeight no */ v.classList.toggle('teclado', con); v.classList.toggle('apretado', con && vv.height < 190); document.documentElement.classList.toggle('tecla', con); v.style.height = con ? Math.max(48, vv.height) + 'px' : ''; v.style.top = con ? vv.offsetTop + 'px' : ''; }; vv?.addEventListener('resize', teclado); vv?.addEventListener('scroll', teclado); /* al girar o soltar el campo, Safari avisa antes de terminar: se mide otra vez ya quieto */ let t9 = []; const luego = () => { teclado(); t9.forEach(clearTimeout); t9 = [420, 1100].map(ms => setTimeout(teclado, ms)); }; addEventListener('resize', luego); [v, dock].forEach(e => { e.addEventListener('focusout', luego); e.addEventListener('focusin', luego); });

// Al tocar el campo, Safari empuja la página entera para enseñarlo. Aquí se enfoca sin mover nada, y el campo sube solo con el teclado (sobre)
{ let y0 = 0; dock.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, {passive:true}); dock.addEventListener('touchend', e => { const c = e.target.closest('textarea'); if (!c || c === document.activeElement || Math.abs(e.changedTouches[0].clientY - y0) > 8) return; e.preventDefault(); c.focus({preventScroll:true}); }); }

// ---- Demos: nombre, ícono y botón. La app aparece hasta que se abre ----
DEMOS.forEach(id => { const a = APPS[id], c = el('canvas', 'fig', null, {'aria-hidden':'true'}), b = boton('demo ' + id, null, () => abre(id, null, c), null, {'aria-label':['Open demo: ' + a.t[0], 'Abrir demo: ' + a.t[1]]}), d = el('span', 'd-t'); d.append(el('strong', '', a.t), el('span', '', a.s)); b.append(c, d, (() => { const a = el('span', 'd-a liga'); a.append(ic('abre'), el('span', '', ['Open','Abrir'])); return a; })()); $('#vitrina').append(b); const f = FIGURA(c, id); b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && f.viva(1)); b.addEventListener('pointerleave', () => f.viva(0)); b.addEventListener('focus', () => b.matches(':focus-visible') && f.viva(1)); b.addEventListener('blur', () => f.viva(0)); });

// ---- La barra y el campo. La barra va suelta en la portada, oscura de noche y clara de día; en la plática se difumina y sale al subir, al acercar el mouse o con el teclado.
// El campo se ve en la portada y mientras se pregunta. En cuanto la persona se desplaza, para arriba o para abajo, se quita y queda al centro el botón de preguntar, que se abre hasta ser el campo ----
const PORTADA = () => scrollY < innerHeight * .06; let abrio = 0;
/** Muestra o quita el campo. Devuelve verdadero si cambió. En la portada solo se quita si se obliga */
const campo = (si, obliga) => { const no = !si && (obliga || !PORTADA()); if (si) abrio = performance.now(); if (dock.classList.contains('recogido') === !!no) return false; dock.classList.toggle('recogido', !!no); if (no && dock.contains(document.activeElement)) document.activeElement.blur(); return true; };
{ const dias = $$('.dia'), mesa = $('#mesa'), QUIETO = 2600; let q = 0, antes = scrollY, corrido = 0, subio = -1e4, cerca = false, reloj = 0;
  const enDia = y => [...dias].some(d => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  const tono = () => { q = 0; if (v.open) return; const y = barra.getBoundingClientRect(), t = performance.now(), va = scrollY < innerHeight * .28 ? 'portada' : mesa.getBoundingClientRect().bottom > innerHeight * .5 ? 'platica' : 'fuera'; barra.dataset.tono = scrollY < 24 ? 'alto' : enDia(y.top + y.height / 2) ? 'dia' : 'noche'; dock.dataset.va = va;
    document.documentElement.classList.toggle('sin-barra', va === 'platica' && !!agente?.hay() && !cerca && t - subio > QUIETO && !barra.contains(document.activeElement)); }; // sin plática no hay nada que tapar
  const pide = () => { q ||= requestAnimationFrame(tono); }, luego = () => { clearTimeout(reloj); reloj = setTimeout(pide, QUIETO + 40); };
  addEventListener('scroll', () => { const d = scrollY - antes, t = performance.now(), sola = t - llevando < 120, c = $('#dock textarea'); if (clavada()) { antes = scrollY; return; } // sola: la página se mueve por su cuenta, no por la persona
    if (Math.abs(d) > 3) { antes = scrollY; subio = d < 0 ? t : -1e4; luego(); }
    if (sola) { corrido = 0; if (scrollY < 4 && d < 0) campo(true); antes = scrollY; } else if (PORTADA()) { corrido = 0; campo(true); } else { corrido += Math.abs(d); if (corrido > 10 && t - abrio > 700 && !v.open && !(c && document.activeElement === c && c.value.trim())) campo(false); }
    pide(); }, {passive:true}); addEventListener('resize', pide);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const c = e.clientY < 96; if (c !== cerca) { cerca = c; pide(); } }, {passive:true}); ['focusin', 'focusout'].forEach(k => barra.addEventListener(k, () => setTimeout(pide))); tono(); campo(false); }

// El cerebro vive en cerebro.js, que corre antes que todo esto
X.iconos();

$('#barra .cer').addEventListener('click', e => { e.preventDefault(); lleva(); }); $('#barra a[href="#demos"]').addEventListener('click', e => { e.preventDefault(); demos(); }); $('.salto').addEventListener('click', e => { e.preventDefault(); campo(true); void dock.offsetWidth; $('#dock textarea').focus({preventScroll:true}); });
$('#idioma').onclick = () => { X.idioma(X.L ? 0 : 1); try { localStorage.setItem('lengua', X.L ? 'es' : 'en'); } catch {} }; X.oyen.push(l => { $('#idioma').setAttribute('aria-label', l ? 'Switch to English' : 'Cambiar a español'); document.title = l ? 'Tomás Díaz | Arquitecto de IA, datos y nube' : 'Tomás Díaz | AI, data and cloud architect'; }); X.inicia();
// Las fotos de abajo se piden al terminar la portada, para que ya estén cuando alguien llegue. Con ahorro de datos esperan su turno
addEventListener('load', () => setTimeout(() => { if (!navigator.connection?.saveData) $$('.album img, .adios img').forEach(i => { i.loading = 'eager'; }); }, 1200));
globalThis.PAGINA = {abre, caso, pregunta, cierra, icono, lleva, campo, sube:() => lleva()};
agente = APPS.ask.crea();
// Con una plática limpia no hay a dónde regresar: la página empieza arriba, salvo que se haya cambiado sola o que venga con una dirección
if (!VERSION.cambio && !location.hash) { recuerda('manual'); const arriba = () => scrollTo({top:0, behavior:'instant'}), suelta = () => { removeEventListener('scroll', arriba); toca.forEach(k => removeEventListener(k, suelta, true)); }, toca = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'click'];
  // Safari regresa a la posición anterior un poco después de cargar: se le gana hasta que la persona toque algo
  arriba(); addEventListener('scroll', arriba); toca.forEach(k => addEventListener(k, suelta, {capture:true, passive:true})); addEventListener('load', () => { arriba(); setTimeout(suelta, 600); }, {once:true}); }
// Al salir se anota lo mismo: si no, el navegador regresa a media página, donde ya no está la plática de antes
addEventListener('pagehide', () => recuerda(VERSION.cambio ? 'auto' : 'manual'));
// Con enlace directo a una demo no hay de dónde crecer: aparece de una vez. «#chat» y «#proyecto-…» llevan a la plática
if (deLugar()) { muestra(deLugar()); anima?.finish?.(); }
{ const h = location.hash.slice(1), p = h.replace(/^proyecto-/, ''), va = p !== h && P[p]; if (va || h === 'chat') { try { history.replaceState(null, '', location.pathname + location.search); } catch {} if (va) { agente.nueva(); caso(p); } else agente.sigue(); } }
// Si la página se acaba de cambiar por una versión nueva, sigue en el mismo idioma y hace la pregunta que quedó pendiente
const queda = VERSION.pendiente(); if (queda) { if (queda.l !== X.L) X.idioma(queda.l); if (queda.q) { const f = CHAT.POR[queda.q.id]; agente.directo(f ? f.q : queda.q.t, f); } }
return PAGINA;
})();
