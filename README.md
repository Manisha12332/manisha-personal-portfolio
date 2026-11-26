# Portfolio (React + Vite)

**🔗 Live demo: [manisha-personal-portfolio.vercel.app](https://manisha-personal-portfolio.vercel.app/)**

A dark, modern developer portfolio — fixed glass navbar, animated hero with count-up stats,
skills grid, experience timeline, filterable projects, and a contact form. Design inspired by
the reference layout (teal/sky accent system, Space Grotesk + Plus Jakarta Sans).

## Run locally

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Make it yours

All content lives in one file: **`src/data.js`**

- `profile` — name, initials, role, location, email, phone, GitHub, LinkedIn, resume URL, hero copy, about paragraphs
- `stats` — the four hero count-up numbers
- `quickFacts`, `education` — the About section
- `skills` — skill categories and their tags
- `experience` — the timeline entries
- `projects` — project cards (set `category` to `"Mobile"` or `"Website"` for the filter)

Other tweaks:
- Colors / fonts / spacing: CSS variables at the top of `src/index.css` (`:root { ... }`)
- Browser tab title + meta: `index.html`
- Favicon initials: `public/favicon.svg`
- Resume: drop `resume.pdf` into `public/` (matches the default `resumeUrl`)

## Deploy

Push to GitHub, then import the repo in **Vercel** (framework auto-detected as Vite) or run
`npm run build` and host the `dist/` folder on any static host (Netlify, GitHub Pages, Cloudflare Pages).
