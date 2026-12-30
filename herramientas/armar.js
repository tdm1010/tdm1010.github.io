// Arma sitio/ (para publicar) y artefacto/ (para verla en Claude) en la carpeta que se le diga. Solo escribe, nunca borra: node herramientas/armar.js [carpeta]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), S = R + '/src', O = path.resolve(process.argv[2] || R + '/armado');
const lee = f => fs.readFileSync(S + '/' + f, 'utf8');
// IA_URL=http://localhost:8790/api arma la versión de prueba con el servidor local de cerebro-publico
const prueba = process.env.IA_URL, ia = (lee('js/ia.js').match(/SERVICIO = '(https:[^']+)'/) || [])[1], red = "'self'" + (prueba || ia ? ' ' + new URL(prueba || ia).origin : '');
const csp = (s, c, i, f) => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${s}; style-src ${c}; img-src ${i}; font-src ${f}; connect-src ${red}; frame-src 'self'; form-action 'none'; base-uri 'none'">`;
const M = process.env.MORE_VISITA || path.join(R, 'more/armado'), conMore = process.env.SIN_MORE !== '1' && fs.existsSync(M + '/index.html');
// La app de Moré AI vive en su propio repo. Si no está, la página se arma con las otras dos demos.
const h = conMore ? lee('index.html') : lee('index.html').replace(/<script src="js\/more\.js"[^>]*><\/script>\n/, '');
fs.cpSync(S, O + '/sitio', {recursive:true, filter:f => !f.endsWith('.DS_Store') && (conMore || !f.endsWith('/js/more.js'))});
// Cada archivo lleva la marca de su contenido: al cambiar algo, el navegador lo pide de nuevo y nunca mezcla lo viejo con lo nuevo
const marca = t => t.replace(/(href|src)="(\/?)((?:css|js)\/[\w-]+\.(?:css|js))"/g, (_, a, b, f) => `${a}="${b}${f}?v=${require('crypto').createHash('sha256').update(prueba && f === 'js/ia.js' ? prueba : lee(f)).digest('hex').slice(0, 8)}"`), limpia = csp("'self'", "'self'", "'self' data:", "'self'");
// Lo que leen los buscadores: el título completo y quién es la persona
const persona = `<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org', '@type':'Person', name:'Tomás Díaz Mancilla', url:'https://tdm1010.github.io/', image:'https://tdm1010.github.io/img/compartir.jpg', jobTitle:'Arquitecto de IA, datos y nube', sameAs:['https://www.linkedin.com/in/tomas-diaz-mancilla/', 'https://github.com/tdm1010']})}</script>`;
// La versión es la marca de toda la página. Va adentro y en version.txt: así una pestaña abierta sabe si ya hay otra (src/js/version.js)
const pag = marca(h).replace('<title>Tomás Díaz</title>', '<title>Tomás Díaz | Arquitecto de IA, datos y nube</title>').replace('</head>', persona + '\n</head>').replace('<!--CSP-->', limpia), version = require('crypto').createHash('sha256').update(pag).digest('hex').slice(0, 12);
fs.writeFileSync(O + '/sitio/index.html', pag.replace('</head>', `<meta name="version" content="${version}">\n</head>`)); fs.writeFileSync(O + '/sitio/version.txt', version + '\n'); fs.writeFileSync(O + '/sitio/404.html', marca(lee('404.html')).replace('<!--CSP-->', limpia)); if (prueba) fs.writeFileSync(O + '/sitio/js/ia.js', lee('js/ia.js').replace(/SERVICIO = '[^']+'/, `SERVICIO = '${prueba}'`));
// Moré AI: la app ya compilada, en su carpeta. Lleva su propia política de seguridad.
const politica = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'none'">`;
const mi = conMore && fs.readFileSync(M + '/index.html', 'utf8'); if (conMore) { fs.cpSync(M, O + '/sitio/more', {recursive:true}); fs.writeFileSync(O + '/sitio/more/index.html', mi.replace('<!--CSP-->', politica)); }
// Versión para verla como artefacto de Claude: los mismos archivos, con la IA de Claude en lugar del servidor. La política de seguridad la pone la plataforma.
const A = O + '/artefacto'; fs.cpSync(O + '/sitio', A, {recursive:true}); if (conMore) fs.writeFileSync(A + '/more/index.html', mi.replace('<!--CSP-->', '')); fs.writeFileSync(O + '/sitio/.nojekyll', '');
require('./cerebro-artefacto.js')(A); fs.copyFileSync(R + '/herramientas/ia-artefacto.js', A + '/js/ia.js');
fs.writeFileSync(A + '/index.html', h.replace('<!--CSP-->\n', '').replace(/(<title>.*<\/title>)/, '$1\n<meta name="claude:search" content="Personal portfolio page of an AI, data and cloud architect, in Spanish and English. Visitors travel through a brain of connected notes, zooming into areas and projects, ask in a chat that answers and draws each architecture, and open working app demos (a messaging health assistant, a data analyst in a work chat and a Bible study app). Dark greys, warm cream and sunrise gradients.">').replace('<script src="js/ia.js"', '<script src="js/servidor.js" defer></script>\n<script src="js/ia.js"'));
console.log('listo');
