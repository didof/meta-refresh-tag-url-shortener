# Nexus: A Static URL Shortener Experiment

[🇮🇹](/docs/ita.md)

This is a fun experiment to create a personal, static, and free URL shortener using [Astro](https://astro.build).

This project runs **without a database** and is hosted for free on any static hosting platform (like Netlify, Vercel, or GitHub Pages). It works by leveraging the classic HTML `<meta http-equiv="refresh">` tag to redirect users.

> Although technically functional, it is recommended not to use this solution as a URL shortener.

## ⚙️ How It Works

The logic is simple and leverages Astro's static site generation (`prerender = true`):

1.  **The "Database":** A list of all destination URLs is defined in `src/lib/links.ts`. This file exports a single array called `links`.
2.  **The "Shortener":** A utility function in `src/lib/base62.ts` converts a number (an array index) into a short, base62 string (e.g., `index 0` -> `0`, `index 62` -> `10`).
3.  **Static Page Generation:** The core of the project is `src/pages/[id]/index.astro`. It uses Astro's `getStaticPaths` function to:
    * Loop over every URL in the `links` array.
    * Generate a unique base62 `id` from the link's array index.
    * Generate a static HTML page for every single link (e.g., `/0`, `/1`, `/a`, etc.).
4.  **The Redirect:** Each generated page is a minimal HTML file containing **only** the "magic" meta refresh tag. This tag tells the user's browser to immediately (in 0 seconds) navigate to the `destinationUrl`.
5.  **The Homepage:** The `src/pages/index.astro` file simply loops through the same list and displays all the short links and their corresponding destinations, so you have a handy reference.

## 👍 Pros & 👎 Cons

### Pros
* **Absolutely Free:** Host it on any static hosting provider at no cost.
* **Simple:** No database, no backend, no complex server logic. Just static HTML files.
* **Secure:** It's just HTML, so the attack surface is minimal.
* **Fast Build:** Astro's static generation is extremely fast.

### Cons
* **Manual Workflow:** To add a new link, you must edit the `src/lib/links.ts` file, commit, and **rebuild and redeploy** the entire site.
* **No Analytics:** You cannot track how many people click your links. A traditional shortener logs the click *before* redirecting.
* **Sub-optimal Redirect:** The `meta refresh` tag is slightly slower for the user than a proper server-side `301` redirect. The browser must first download the HTML file, read it, and *then* start loading the real destination.
* **SEO:** Search engines strongly prefer a `301` redirect over a `meta refresh` redirect.

## 🚀 Project Commands

| Command | Action |
| :--- | :--- |
| `pnpm install` | Installs dependencies |
| `pnpm dev` | Starts local dev server at `localhost:4321` |
| `pnpm build` | Build your production site to `./dist/` |
| `pnpm preview` | Preview your build locally, before deploying |