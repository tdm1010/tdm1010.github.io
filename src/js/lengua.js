// La página nace en español. Solo si alguien eligió inglés se espera a tener sus textos, para no verla un instante en el otro idioma.
{ let en = false; try { en = localStorage.getItem('lengua') === 'en'; } catch {} if (en) { document.documentElement.className = 'aun'; setTimeout(() => document.documentElement.classList.remove('aun'), 2500); } }
