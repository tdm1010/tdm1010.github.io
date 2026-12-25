// Pasa datos.js (ya público) a hechos para el servidor de IA: node herramientas/sabe.js
const fs = require('fs'), path = require('path'); require('../src/js/datos.js'); require('../src/js/arquitecturas.js'); require('../src/js/casos.js');
const {P, JOBS, R, APT, ARQ, CASO} = DATOS, u = (x, l) => Array.isArray(x) ? x[l] : x, H = {};
for (const [id, p] of Object.entries(P)) H[id] = [0, 1].map(l => `${u(p.t, l)} (${p.a}): ${p.r[l][0] ?? p.r[l]}${p.n ? ' ' + p.n.map(n => `${u(n[0], l)} ${u(n[1], l)}`).join('; ') + '.' : ''}${p.l ? (l ? ' Lo que aprendí: ' : ' What I learned: ') + p.l[l] : ''}${p.st ? ' ' + p.st : ''}`);
for (const r of R) if (r.q) H[r.id] = [0, 1].map(l => `${r.q[l]} ${r.r[l].replace(/\n/g, ' ')}${r.n ? ' ' + r.n.map(n => `${u(n[0], l)} ${u(n[1], l)}`).join('; ') + '.' : ''}`);
const paso = (s, l) => s.g ? `${s.g[l]} (${s.n.map(n => paso(n, l)).join('; ')})` : `${s[1][l]}${s[2] ? ` [${u(s[2], l)}]` : ''}`;
for (const [id, a] of Object.entries(ARQ)) H['arq-' + id] = [0, 1].map(l => `${l ? 'Arquitectura de' : 'Architecture of'} ${P[id] ? u(P[id].t, l) : l ? 'mi forma de trabajar con IA' : 'how I work with AI'}: ${a.p.map(s => paso(s, l)).join(' → ')}. ${l ? 'Por qué así' : 'Why this way'}: ${a.w[l]}`);
for (const [id, c] of Object.entries(CASO)) H['caso-' + id] = [0, 1].map(l => `${l ? 'A fondo' : 'In depth'}, ${u(P[id].t, l)}: ${c.reto[l]} ${l ? 'Qué hice' : 'What I did'}: ${c.hice[l].join(' ')} ${l ? 'Componentes' : 'Components'}: ${c.comp.map(([n, d]) => `${u(n, l)}: ${d[l]}`).join(' ')} ${l ? 'Resultado' : 'Result'}: ${c.res[l]}`);
const JOB = JOBS.map(j => j.map(x => u(x, 0)).join(', ')).join('\n'), AP = Object.values(APT).flat().join(', ');
fs.writeFileSync(path.join(__dirname, '../servidor/hechos.js'), `// Generado con herramientas/sabe.js. Solo lo que ya es público en la página.\nexport const HECHOS = ${JSON.stringify(H)};\nexport const EMPLEOS = ${JSON.stringify(JOB)};\nexport const APTITUDES = ${JSON.stringify(AP)};\n`);
console.log(Object.keys(H).length + ' hechos', Object.keys(H).join(' '));
