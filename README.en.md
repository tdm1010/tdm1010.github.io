# Tomás Díaz: AI, data and cloud architect

**[Open the page](https://tdm1010.github.io)** · [Español](README.md) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/)

I love turning ideas into something real: AI agents and data platforms with an impact you can measure.

- **[Portfolio](PORTFOLIO.md)**: 24 projects in eight areas, with a drawing of how they are built.
- **The page** (`src/`): a brain of notes you travel through by zooming, a chat that answers and draws architectures, and demos to use.

## The demos

| Demo | What it does |
|---|---|
| WhatsApp Health Agent | Gives guidance on a symptom. The safety rules are in code, not in the instructions for the AI. |
| Lakehouse Analyst in Teams | Answers questions about a company’s data. Each person sees only what their role allows. |
| Moré AI | A Bible study assistant that quotes the real text. Its code lives in another repo and it isn’t on the live page yet. |

Companies, products and data in the demos are made up. The Bible text is the public domain Reina-Valera 1909.

## How the page is made

HTML, CSS and JavaScript, with no dependencies, no cookies and no trackers.

- `src/js/datos.js` and `src/js/arquitecturas.js` hold everything the chat knows, and nothing else.
- `src/js/mundo.js` draws the brain and its camera; `src/js/pagina.js` moves through it.
- `src/js/chat.js` is the chat. AI writes and code decides what is shown: figures and names that are not in the data do not get through.
- `servidor/` is the small service that connects the page to an AI model. `servidor/prueba/` runs it on a Mac, with no internet. It is not switched on yet on the published page: the chat answers with prepared answers.

| Command | What for |
|---|---|
| `node herramientas/armar.js folder` | Builds the finished page in that folder |
| `node herramientas/sabe.js` | Passes the data to the service |
| `node herramientas/portafolio.js` | Writes the portfolio again |
