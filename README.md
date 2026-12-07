# Mohanad Saad — portfolio

A static, bilingual (EN / AR) portfolio site. No framework, no build step, no dependencies.
Open `index.html` in a browser and it works.

```
index.html          markup, SEO / OpenGraph tags, page structure
styles.css          design tokens, layout, glass surfaces, motion, RTL rules
projects-data.js    UI strings (EN/AR) + the PROJECTS array
app.js              language engine, rendering, filters, search, modal, toast
assets/             project screenshots used in the previews
404.html            not-found page, same design
_headers            security and cache headers (Netlify / Cloudflare Pages)
```

---

## Run it locally

Double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## Add a project (under a minute)

Open `projects-data.js`, copy an existing object inside `PROJECTS`, and change the fields:

```js
{
  id: 'my-new-project',              // unique slug, also used in the URL (#my-new-project)
  category: 'automation',            // 'desktop' | 'backend' | 'automation' | 'frontend'
  featured: false,                   // true adds the gold "Flagship" chip
  title: { en: 'Name', ar: 'الاسم' },
  summary: { en: 'What it does, in one or two sentences.', ar: 'ما يفعله النظام في سطر أو سطرين.' },
  bullets: [                         // what the system includes; [] hides the block
    { en: 'A module or capability.', ar: 'وحدة أو خاصية.' }
  ],
  stack: ['Python', 'FastAPI'],      // [] hides the stack row
  images: ['assets/my-shot.png'],    // [] shows a neutral plate instead
  links: { demo: null, source: null } // null hides the link
}
```

Save, reload. The card, the filter tab (if the category is new), the search index and the
detail modal are all generated from that one object.

**New category?** Add it to `CATEGORIES` inside `app.js` and add `filter.<category>`
strings to both languages in `UI`.

**New UI text?** Add the key to both `UI.en` and `UI.ar`, then put `data-i18n="your.key"`
on the element. For placeholders use `data-i18n-ph`, for aria labels `data-i18n-aria`.

**Screenshots:** drop the file in `assets/` and reference it as `assets/file.png` (relative,
never `/assets/...`). The first image is the large preview; the rest become thumbnails.

---

## Publish on GitHub Pages

1. Create a **public** repo named `portfolio` under `saadmohanad532`.
2. Upload every file in this folder to the repo root (`index.html` must be at the root).
3. Repo **Settings → Pages → Source: Deploy from a branch → Branch: `main` → Folder: `/ (root)` → Save**.
4. Wait for the green deploy, then open `https://saadmohanad532.github.io/portfolio/`.

### Redeploy after an edit (one command)

```bash
git add . && git commit -m "update portfolio" && git push
```

Pages rebuilds itself in under a minute. Nothing to install.

### If the repo is not called `portfolio`

Update these places, otherwise the preview cards and canonical URL point at the old path:

- `index.html`: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`
- `404.html`: the "back to the site" link
- `README.md`: this section

---

## Content rules for this site

- **Only what he says.** Wording follows his own profile text: what each system does and the
  technology it is built on. No invented metrics, clients, employers, dates or architecture.
- **Elsaad ERP stack:** Electron / TypeScript / SQLite, confirmed by him. His first profile
  text said Python / PySide6, which he later corrected as a mix-up, so PySide6 is not listed
  anywhere on the page.
- **No video links, anywhere.** HistoryReels shows screenshots only. Never link his uploads
  or channels; only public repos he owns can go in `links`.
- **Front-end stack stays visible:** React, Next.js, Node.js appear in the front-end
  capability group and in the hero stack row, matching his CV and Wuzzuf profile.
- **Contact is email, GitHub and LinkedIn only.** His phone number must never appear on the
  page: not in contact, not in the footer, not in meta tags or structured data.
- **`_headers`** is read by Netlify and Cloudflare Pages. GitHub Pages ignores it; it is kept
  so the folder can move hosts without edits.
- **Fonts** load from Google Fonts. Without a network the page falls back to system fonts and
  still works.
- **No analytics, no cookies, no tracking.** The only stored value is the chosen language
  (`localStorage["ms-lang"]`).
