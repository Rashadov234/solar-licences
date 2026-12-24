# Data and content

All facts and text live in JSON. Components read them and hold no data of their own.

- `src/data/`: facts about the licences, shared by several parts of the page.
- `src/content/sections/`: text for each main section, one file per section.
- `src/content/components/`: text for shared components. `common.json` holds strings used in several places.

Every visible text is `{ "ar": "…", "en": "…" }`. A plain string, such as a company name, is the same in both languages.
Text with `{placeholders}` is filled in by `fill()` in `src/text.js`.
Wherever a file lists `sources`, each item is a key of `data/sources.json`.

## src/data

| File | Holds |
| --- | --- |
| `site.json` | `pdfBaseUrl`: where the decision PDFs are hosted. To host them with the site, put them in `public/pdf` and set this to `/pdf/`. `scanBaseUrl`: folder of the page scans (`public/pages`). `deadline`: the announced deadline (YYYY-MM-DD) and `deadlineSources`. `timeline`: first and last year of the year slider. `defaultLicenceId`: the licence shown first on the map. |
| `programme.json` | `megawattsPerLicence`, and `milestones`: the years when licences were granted, the first contracts were signed, construction started, and C.D.N signed its contract. |
| `licences.json` | `notPublished`: the label shown for unpublished information. `statuses`: where a licence can stand (label, and the tone of the Badge component). `licences`: the 11 licences. Fields are described below. |
| `regions.json` | Regions with licences. `pricePerKwh` is in US cents, under the 2022 terms. |
| `events.json` | `eventTypes`, in the order of the timeline filters. `events`, oldest first. `officialTextMissing`: we know of the event but did not find its official text. |
| `decisions.json` | `decisions`: the Cabinet decisions we hold. `id` is also the file name of the scans (`public/pages/{id}-{page}.jpg`) and of the PDF (`{id}.pdf`). `missingDecisions`: decisions we know of but did not find. `knownFrom` names the source that tells us about each one. |
| `sources.json` | Every source the page cites. `kind`: `official` (official document or website), `media` (media or third party) or `statement` (an official statement held by Gherbal, with no public link). `documentId` opens the document viewer. `url` opens an outside website, in the viewer if it is a PDF. `pdf`: a PDF of our own in `public/docs`, shown in the viewer instead of `url`; the viewer's "open in a new tab" link still opens `url`. |
| `funnel.json` | The funnel stages, from the 2017 replies to the plants producing power. |
| `open-questions.json` | `missingDocuments`: official documents we did not find. `sourceDisagreements`: points on which the sources disagree. |
| `sections.json` | Main sections, in page order. The `id` is also the link anchor, for example `#money`. |
| `pages.json` | The sub pages: their `path`, the `sections` they hold, in order, and an optional `label` (otherwise the label of their only section). Links to a section go to the page that holds it. A new page also needs a rewrite in `vercel.json`, and its sections need a component in `SECTION_COMPONENTS` in `src/App.jsx`. |
| `lebanon-map.json` | Governorate outlines (Natural Earth, public domain, simplified) and the marker position of each licence. Only licence 4 (Bino) sits near its real location. |

### Licence fields

| Field | Meaning |
| --- | --- |
| `region` | key of `regions.json` |
| `status` | key of `statuses` |
| `ownerChangedIn` | year of the first change of owners or shares |
| `newContractIn` | year the new contract was signed or announced |
| `originalShareholders` | only needed when the first ownership step lists no shares |
| `ownershipSteps` | who held the licence over time, oldest first |
| `…Missing: true` | the value explains what we did not find, and is shown in red |
| `null` value | not published: shown as the `notPublished` label, in red |
