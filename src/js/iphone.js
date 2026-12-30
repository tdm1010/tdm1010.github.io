// Un iPhone 17 Pro con sus medidas reales: pantalla de 402 × 874 puntos dentro de un cuerpo de 430 × 902.
// Nunca se recorta ni se aplasta: si no cabe, se reduce completo, en proporción.
globalThis.IPHONE = (() => {
  const {el, svg} = X, ANCHO = 430, ALTO = 902, AIRE = 20;
  const senales = () => svg('svg', {viewBox:'0 0 79 14', width:79, height:14},
    svg('path', {d:'M0 9.200a1 1 0 011-1h1.400a1 1 0 011 1v2.600a1 1 0 01-1 1H1a1 1 0 01-1-1zM5.200 6.800a1 1 0 011-1h1.400a1 1 0 011 1v5a1 1 0 01-1 1H6.200a1 1 0 01-1-1zM10.400 4a1 1 0 011-1h1.400a1 1 0 011 1v7.800a1 1 0 01-1 1h-1.400a1 1 0 01-1-1zM15.600 1.400a1 1 0 011-1H18a1 1 0 011 1v10.400a1 1 0 01-1 1h-1.400a1 1 0 01-1-1z', fill:'currentColor'}),
    svg('path', {d:'M34.500 2.900c2.500 0 4.800 1 6.500 2.600l1.200-1.300A11.200 11.200 0 0034.500 1.100c-3 0-5.700 1.200-7.700 3.100L28 5.500a9.400 9.400 0 016.500-2.600zm0 4c1.400 0 2.700.5 3.700 1.400l1.200-1.300a7.200 7.200 0 00-9.800 0l1.200 1.300c1-.9 2.300-1.400 3.700-1.400zm2.200 3L34.500 12.300 32.300 9.900a3.200 3.200 0 014.400 0z', fill:'currentColor'}),
    svg('rect', {x:50.5, y:.9, width:24, height:12, rx:3.8, fill:'none', stroke:'currentColor', opacity:.4}), svg('rect', {x:52, y:2.4, width:21, height:9, rx:2.5, fill:'currentColor'}), svg('path', {d:'M76 4.800v4.200c.8-.3 1.400-1.200 1.400-2.100s-.6-1.800-1.400-2.100z', fill:'currentColor', opacity:.45}));

  /** Pone «app» dentro del teléfono. Devuelve la pieza que se coloca en la pantalla y la hora, para mantenerla al día. */
  const viste = app => {
    const marco = el('div', 'ip'), cuerpo = el('div', 'ip-c'), pantalla = el('div', 'ip-p'), barra = el('div', 'ip-b', null, {'aria-hidden':'true'}), hora = el('b'), raya = el('i', 'ip-r', null, {'aria-hidden':'true'});
    barra.append(hora, el('i', 'ip-i'), senales()); pantalla.append(barra, app, raya);
    for (const b of ['accion', 'mas', 'menos', 'lado']) cuerpo.append(el('i', 'ip-t ' + b, null, {'aria-hidden':'true'}));
    cuerpo.append(pantalla); marco.append(cuerpo); return {marco, hora};
  };
  const ajusta = (marco, sitio) => { const mide = () => { const h = sitio.clientHeight, w = sitio.clientWidth; if (h && w) marco.style.setProperty('--z', Math.min(1, (h - AIRE * 2) / ALTO, (w - AIRE * 2) / ANCHO).toFixed(4)); }; new ResizeObserver(mide).observe(sitio); mide(); };
  return {viste, ajusta};
})();
