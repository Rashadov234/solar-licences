# Solar licences in Lebanon

One-page site in Arabic and English, built with React and Vite.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or later. In the VS Code terminal, inside this folder:

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

`npm run build` creates the final site in `dist`, and `npm run preview` shows that build.

## Put it on Vercel

Either way, Vercel recognises Vite by itself and needs no settings.

- **From GitHub:** push this folder to a repository, then import it at https://vercel.com/new.
- **From the terminal:** run `npx vercel`, then `npx vercel --prod`.

Do not upload `node_modules` or `dist`. They are already in `.gitignore`.

## Where things are

| Folder           | What it holds                                                           |
| ---------------- | ----------------------------------------------------------------------- |
| `src/App.jsx`    | The page: its sections, in order                                        |
| `src/sections`   | One file per section, with its texts at the top                         |
| `src/components` | Parts used by the sections (cards, badges, map, landscape…)             |
| `src/data`       | The content: events, licences, decisions, sources, map outlines         |
| `src/context`    | Shared state: language, selected licence, document viewer               |
| `src/hooks`      | The year player and the menu highlight                                  |
| `src/styles`     | Colours and page defaults. Every other style sits beside its component  |
| `src/config.js`  | Deadline, and where the scans and PDFs are                              |
| `public/pages`   | Scanned pages of the decisions, named `{decision id}-{page number}.jpg` |

## Common changes

- **Edit a text:** every text is a pair, `{ ar: '…', en: '…' }`. Content is in `src/data`, and titles are at the top of each file in `src/sections`.
- **Add an event:** add an entry to `src/data/events.js`. The timeline and the year slider pick it up. Update the event count in `src/sections/Hero.jsx` by hand.
- **Add a source:** add it to `src/data/sources.js`, then use its key wherever a `sources` list appears.
- **Host the PDFs here:** put them in `public/pdf` and change `PDF_BASE_URL` in `src/config.js`. For now the buttons open the PDFs on the current site.
