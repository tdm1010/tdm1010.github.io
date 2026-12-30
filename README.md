# Tomás Díaz: arquitecto de IA, datos y nube

**[Abrir la página](https://tdm1010.github.io)** · [English](README.en.md) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [Mi perfil de GitHub](https://github.com/tdm1010)

Me apasiona volver reales las ideas: agentes de IA y plataformas de datos con un impacto que se puede medir.

- **[Portafolio](PORTAFOLIO.md)**: 24 proyectos en ocho áreas, con el dibujo de cómo están construidos.
- **La página** (`src/`): un cerebro de notas que se navega con zoom, un chat que contesta y dibuja arquitecturas, y demos para usar.

## Las demos

| Demo | Qué hace |
|---|---|
| Agente de salud en WhatsApp | Orienta sobre un malestar. Las reglas de seguridad están en código, no en las instrucciones de la IA. |
| Lakehouse Analyst en Teams | Contesta preguntas sobre los datos de una empresa. Cada persona ve solo lo que su puesto permite. |
| Moré AI | Asistente de estudio bíblico que cita el texto real. Su código vive en otro repo. |

Las empresas, los productos y los datos de las demos son inventados. El texto bíblico es la Reina-Valera 1909, de dominio público.

## Cómo está hecha la página

HTML, CSS y JavaScript, sin dependencias, sin cookies y sin rastreadores.

- `src/js/datos.js` y `src/js/arquitecturas.js` tienen todo lo que el chat sabe, y nada más.
- `src/js/mundo.js` dibuja el cerebro y su cámara; `src/js/cerebro.js` lo navega y carga antes que lo demás.
- `src/js/chat.js` es el chat. La IA escribe y el código decide qué se muestra: las cifras y los nombres que no están en los datos no pasan.
- La IA de las demos y del chat corre en [cerebro-publico](https://github.com/tdm1010/cerebro-publico), otro repo: las notas de donde contesta, los datos inventados y la función que habla con Claude. `src/js/ia.js` dice a qué dirección se conecta; sin dirección, la página usa respuestas guardadas.

| Comando | Para qué |
|---|---|
| `node herramientas/armar.js carpeta` | Arma la página lista en esa carpeta |
| `node herramientas/muestra.js` | Trae de cerebro-publico las preguntas guardadas, las fichas de salud, el catálogo y las sucursales |
| `node herramientas/portafolio.js` | Vuelve a escribir el portafolio |
