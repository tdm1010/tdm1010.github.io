// La ficha completa de un proyecto: el reto, qué hice, su arquitectura, sus componentes y en qué terminó. Se abre en la misma ventana que los demos.
APPS.caso = {t:['Project','Proyecto'], color:'#191d27', crea() {
  const {el, ic, boton} = X, {P, CASO, TEMAS} = DATOS, n = el('div', 'caso'), cab = el('header', 'cs-cab'), area = el('p', 'cs-area'), zona = el('div', 'cs-zona'), vuelve = boton('cs-v', ['Back','Volver'], () => PAGINA.vuelve(), 'atras');
  cab.append(vuelve, area, el('span')); zona.tabIndex = -1; n.append(cab, zona);
  const parte = (t, ...h) => { const s = el('div', 'cs-s'); s.append(el('h3', '', t), ...h); return s; };
  const pon = id => { const p = P[id], c = CASO[id], k = TEMAS.findIndex(t => t.p.includes(id)), T = TEMAS[k], a = el('article', 'cs-col llega'), cl = el('header', 'cs-h'); n.style.setProperty('--c', `rgb(${MUNDO.COLOR[k]})`); APPS.caso.t = X.par(p.t);
    area.replaceChildren(ic(T.i, 18), el('span', '', T.t)); cl.append(el('p', 'cs-a', p.a), el('h2', '', X.par(p.t)), el('p', 'cs-sub', p.s)); a.append(cl);
    if (p.n) { const u = el('dl', 'a-cifras'); p.n.forEach(([x, y]) => { const d = el('div'); d.append(el('dt', '', y), el('dd', '', X.par(x))); u.append(d); }); a.append(u); }
    a.append(parte(['The challenge','El reto'], el('p', '', c.reto)));
    const h = el('ul', 'cs-l'); c.hice[0].forEach((x, i) => h.append(el('li', '', [x, c.hice[1][i]]))); a.append(parte(['What I did','Qué hice'], h), DIBUJO(id));
    const m = el('dl', 'cs-c'); c.comp.forEach(([x, y]) => { const d = el('div'); d.append(el('dt', '', X.par(x)), el('dd', '', y)); m.append(d); }); a.append(parte(['Components','Componentes'], m));
    a.append(parte(['The result','El resultado'], el('p', 'cs-r', c.res))); if (p.l) a.append(parte(['What I learned','Lo que aprendí'], el('p', '', p.l)));
    const z = el('div', 'cs-b'), q = boton('a-liga', ['Ask me about it','Pregúntame de esto'], () => PAGINA.abre('ask', CHAT.POR[id].q), 'chat'); z.append(q); if (APPS[p.demo]) z.append(boton('a-liga hueca', ['Open the demo','Abrir la demo'], () => PAGINA.abre(p.demo), 'abre')); a.append(z);
    const o = el('div', 'cs-o'); T.p.filter(i => i !== id).forEach(i => { const b = boton('', null, () => PAGINA.caso(i)), d = el('span'); d.append(el('strong', '', X.par(P[i].t)), el('span', '', P[i].s)); b.append(d, ic('sig', 20)); o.append(b); }); a.append(parte([`More in ${T.t[0]}`, `Más de ${T.t[1]}`], o));
    zona.replaceChildren(a); zona.scrollTop = 0; };
  return {n, pon, foco() { zona.focus({preventScroll:true}); }, pregunta() {}, escapa:() => false}; }};
