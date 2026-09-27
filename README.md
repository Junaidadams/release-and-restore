# Release & Restore

Website for **Release & Restore** — gentle Bowen Therapy, Emmett Technique and TRE® sessions by Marion Coetzee.

## 🚀 Project Structure

```text
/
├── astro.config.mjs        # Astro config (site URL, sitemap, image optimization)
├── constants.js            # Central content database (methods, FAQs, contact, etc.)
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   └── robots.txt
└── src/
    ├── assets/             # Images and fonts
    ├── components/         # Reusable Astro components
    ├── layouts/
    │   └── BaseLayout.astro # Main layout (SEO meta, OG tags, structured data)
    ├── pages/              # 7 routes: /, /about, /tre, /bowen-and-emmett, /faq, /contact, 404
    ├── scripts/            # Client-side JS (navbar)
    └── styles/             # Tailwind + fonts
```

## 🧞 Commands

All commands are run from the root of the project:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:4321`  |
| `npm run build`   | Build production site to `./dist/`           |
| `npm run preview` | Preview the build locally, before deployment |
| `npm run check`   | Run Astro type-checking                      |

## 🖼️ Images

- All raster images run through Astro's built-in `<Image>` component (sharp), output as optimized WebP with responsive `srcset`/`sizes`.
- The site URL is set to `https://releaseandrestore.co.za` — update in `astro.config.mjs` and `constants.js` if the domain changes.
- An `og-default.png` image path is referenced for social sharing — add one to `public/` or provide a per-page `image` prop.
