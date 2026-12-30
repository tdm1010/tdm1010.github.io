// La página nace en español. Solo si alguien eligió inglés se espera a tener sus textos, para no verla un instante en el otro idioma.
{ let en = false; try { en = localStorage.getItem('lengua') === 'en'; } catch {} if (en) { document.documentElement.className = 'aun resto'; setTimeout(() => document.documentElement.classList.remove('aun', 'resto'), 2500); } }
// Si un archivo no bajó bien (señal débil), la página se vuelve a cargar sola, una sola vez en 30 segundos.
addEventListener('error', e => { const t = e.target; if (t?.tagName !== 'SCRIPT' && t?.tagName !== 'LINK') return; try { const k = 'recarga', ya = +sessionStorage.getItem(k) || 0; if (Date.now() - ya < 3e4) return; sessionStorage.setItem(k, Date.now()); setTimeout(() => location.reload(), 600); } catch {} }, true);
