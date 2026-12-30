# Tomás Díaz: AI, data and cloud architect

**[Open the page](https://tdm1010.github.io)** · [Español](README.md) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [My GitHub profile](https://github.com/tdm1010)

I love turning ideas into something real: AI agents and data platforms with an impact you can measure.

- **[Portfolio](PORTFOLIO.md)**: 24 projects in eight areas, with a drawing of how they are built.
- **The page** (`src/`): a brain of notes you travel through by zooming, a chat that answers and draws architectures, and demos to use.

## The demos

| Demo | What it does |
|---|---|
| WhatsApp Health Agent | Gives guidance on a symptom. The safety rules are in code, not in the instructions for the AI. |
| Lakehouse Analyst in Teams | Answers questions about a company’s data. Each person sees only what their role allows. |
| Moré AI | A Bible study assistant that quotes the real text. Its code lives in another repo. |

Companies, products and data in the demos are made up. The Bible text is the public domain Reina-Valera 1909.

## How the page is made

HTML, CSS and JavaScript, with no dependencies, no cookies and no trackers.

- `src/js/datos.js` and `src/js/arquitecturas.js` hold everything the chat knows, and nothing else.
- `src/js/mundo.js` draws the brain and its camera; `src/js/cerebro.js` moves through it and loads before the rest.
- `src/js/chat.js` is the chat. AI writes and code decides what is shown: figures and names that are not in the data do not get through.
- The AI behind the demos and the chat runs in [cerebro-publico](https://github.com/tdm1010/cerebro-publico), another repo: the notes it answers from, the invented data and the function that talks to Claude. `src/js/ia.js` holds the address; without one, the page uses saved answers.

| Command | What for |
|---|---|
| `node herramientas/armar.js folder` | Builds the finished page in that folder |
| `node herramientas/muestra.js` | Brings the saved questions, health notes, catalog and branches from cerebro-publico |
| `node herramientas/portafolio.js` | Writes the portfolio again |
