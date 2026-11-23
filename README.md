# Παγκόσμια Ακαδημία Κινεζικής & Συμπληρωματικής Ιατρικής — website

Astro static site. All styling is embedded per component (`<style>` blocks); global tokens live in `src/layouts/Base.astro`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # build + run on the local Cloudflare Workers runtime (http://localhost:8787)
npm run deploy   # build + deploy to Cloudflare Workers (run `npx wrangler login` once first)
```

## Cloudflare Workers

`wrangler.jsonc` serves `dist/` as Workers static assets — no adapter or server code needed.
Pages are built as `page.html` files, so `/president`, `/documents/...` resolve without redirects,
and unknown URLs get the custom `404.html`. To use your own domain, add it under
Workers → gacam-website → Settings → Domains in the Cloudflare dashboard, and set `site` in `astro.config.mjs`.

## Where to edit

| What | File |
| --- | --- |
| Contact email, phone, president photo | `src/data/site.ts` |
| All page text in Greek / English / Chinese (hero, services, FAQ, contact…) | `src/i18n/ui.ts` |
| President CV entries (all three languages) | `src/data/cv.ts` |
| Document library (titles, summaries, order, in three languages) | `src/data/documents.ts` |
| Page layouts | `src/views/*.astro` |

## Languages

Greek is served at `/`, English at `/en`, Simplified Chinese at `/zh`. The bar at the top of every page
switches language and keeps you on the same page. Page files in `src/pages/` are thin wrappers that pass a
`lang` to the views in `src/views/`. The Word documents themselves stay in Greek.

**Have a native speaker review before launch** (Chinese especially):
- The Academy's Chinese name `全球中医与补充医学学院` — it has no official form yet.
- Chinese/English names of Greek institutions in the CV (e.g. Ελληνική Ακαδημία Ιαματικής Ιατρικής →
  Hellenic Academy of Thermal Medicine / 希腊温泉医学学院).
- “Καθηγητής Πανεπιστημίου Νέας Υόρκης” is rendered “University of New York” / 纽约大学 — confirm which
  institution is meant (e.g. NYU or SUNY).

## President photo

Place the image in `public/` (e.g. `public/president.jpg`) and set `photo: '/president.jpg'` in `src/data/site.ts`.
It appears centered on `/president` and in the "Η Ακαδημία" section.

## Adding documents

1. Convert to `.docx` if needed (`.doc`/`.docm` → `.docx` strips macros):
   `soffice --headless --convert-to docx file.doc`
2. Copy it to `public/documents/<slug>.docx`.
3. Add an entry to `src/data/documents.ts`. A viewer page is generated at `/documents/<slug>`.

The viewer renders the Word file in the browser with [docx-preview](https://github.com/VolodymyrBaydalka/docxjs), with zoom and download.

## Contact form

There is no backend: submitting opens the visitor's mail app with a pre-filled message to `site.email`.
To receive submissions directly, point the form at a service such as Formspree or Netlify Forms.
