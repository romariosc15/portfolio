# Jaime Sarmiento’s portfolio

The portfolio of Jaime Sarmiento, published at https://jaimesarmiento.dev. Built with static Astro pages, self-hosted Instrument Sans and Playfair Display, native CSS and a small interaction script. All source identifiers, comments, documentation and interface copy use English.

## Development

- Use Node.js 24.11 or newer in the Node.js 24 release line.
- `npm ci`: install the locked dependencies.
- `npm run dev`: http://127.0.0.1:4321/
- `npm run build`: generate the static site in `dist/`
- `npm run preview`: preview the production build

## Quality checks

| Command                | Purpose                                                                   |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run check`        | Check TypeScript and Astro components.                                    |
| `npm run lint`         | Run ESLint for JavaScript, TypeScript and Astro. Warnings fail the check. |
| `npm run format`       | Format source files with Prettier and its Astro plugin.                   |
| `npm run format:check` | Check formatting without changing files.                                  |
| `npm run build`        | Generate the production static site.                                      |
| `npm test`             | Test the existing production build in desktop and mobile Chromium.        |
| `npm run test:ui`      | Open the interactive Playwright runner.                                   |
| `npm run verify`       | Run types, lint, formatting, build and browser tests in order.            |

Before the first browser test, run `npx playwright install chromium`. On Linux, use `npx playwright install --with-deps chromium` to include system dependencies. For a complete verification, run `npm run verify`; when running `npm test` directly after editing application files, build first.

Tests start their own preview server with `npm run preview:test` at `http://127.0.0.1:4322`, independently of the development server. The scenarios run in both desktop and mobile projects and cover section navigation, the CV response, contact details, experience highlighting, project dialogs and focus restoration, the project carousel buttons and mouse drag, the animation pause control, the mobile menu, narrow layouts, and automated WCAG A/AA checks with axe. Automated accessibility checks complement manual keyboard and screen-reader review; they do not establish full WCAG conformance.

Failure screenshots, traces and the HTML report are written to ignored `test-results/` and `playwright-report/` directories. Use `npx playwright show-report` to inspect the latest report.

`.github/workflows/ci.yml` runs `npm run verify` on pushes and pull requests and uploads test diagnostics on failure. It does not publish the site. The "Protect main" ruleset requires its `verify` check, so changes reach `main` only through pull requests that pass it.

Quality tools are development-only dependencies. The `minimatch` override uses a patched version for the lint toolchain while upstream packages still request releases affected by [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).

## Source structure

- `src/layouts/BaseLayout.astro`: document metadata, social cards, structured data, fonts and global styles.
- `src/pages/index.astro`: page composition.
- `src/pages/404.astro`: not-found page (never indexed) with links back home and to the projects.
- `src/pages/robots.txt.ts` and `src/pages/sitemap.xml.ts`: crawling rules and sitemap, based on `SITE_URL`.
- `src/components/`: header, hero, highlights, experience, work, project card and dialog, education and contact.
- `src/scripts/interactions.ts`: header state, animation pause control, mobile menu, experience highlighting, project carousel, project dialog and local time.
- `src/styles/global.css`: shared native CSS.
- `tests/portfolio.spec.ts`: production browser checks.
- `wrangler.jsonc` and `public/_headers`: Cloudflare Workers static assets configuration and response headers.

## Layout and interactions

The 2026 redesign uses a warm light background, bold headings with an italic serif accent word, dark bands with bright color cards and striped dividers, inspired by zeyan.framer.website without copying its content or assets.

- Fixed header with a pill navigation bar and a mobile menu disclosure (Escape closes it).
- Hero with role, short introduction, contact and CV actions, and a technology marquee. A remembered "Pause animations" control stops the marquee and floating shapes (WCAG 2.2.2); with reduced motion nothing moves and the marquee wraps into a static list.
- Highlights band with four color stat cards.
- Experience timeline with a sticky panel that follows the role being read (the last role whose top passed 55% of the viewport).
- A project carousel on a native scroll-snap rail, with previous/next buttons, a counter, a progress bar and mouse dragging; touch keeps native scrolling. Each card opens a detail dialog with focus restoration.
- Education and learning cards, and a contact section with email, profiles, city, time zone and live local time.

## Content

- `src/content/profile.ts`: CV information, highlights, technology stack, education, languages and contact details.
- `src/content/profile.ts` also holds the courses and certifications, taken from LinkedIn.
- `src/content/projects.ts`: Ranti Store, Inti Reserve and Chapa11, in carousel order, all in development, with screenshots of the running apps. A project can still be flagged `sample: true`, which labels its card “Sample”.
- `public/og-image.png`: the 1200×630 social preview image.
- `public/Jaime_Sarmiento_CV_EN_2026.pdf`: the English CV supplied by the user, with only its email changed to `hello@jaimesarmiento.dev`.

## Section anchors

`#home`, `#content`, `#experience`, `#work`, `#education` and `#contact`.

## Publication

The site is live at https://jaimesarmiento.dev, deployed by Cloudflare Workers Builds on every merge to `main`.

- `www.jaimesarmiento.dev` redirects to the root domain with a 301 (a Cloudflare Redirect Rule).
- `hello@jaimesarmiento.dev` is received by Cloudflare Email Routing and forwarded to a private inbox; it cannot send mail.
- The `*.workers.dev` addresses are turned off in `wrangler.jsonc`, so the site exists only at its domain.
- The site is registered in Google Search Console with `sitemap.xml`.

Still to do: the Chapa11, Inti Reserve and Ranti Store repository links work only once those repositories are public.

## Search engines and social previews

Build with the public address to publish:

```sh
SITE_URL=https://your-domain.example npm run build
```

With `SITE_URL`, the page gets a canonical URL, Open Graph and Twitter card tags with `og-image.png`, and `robots.txt` allows crawling and points to `sitemap.xml`. Without it, as in local and preview builds, the page sends `noindex, nofollow` and `robots.txt` disallows crawling. Both builds include the title, description and `Person` structured data (JSON-LD) with profiles and certifications. The 404 page is never indexed.

## Deployment (Cloudflare Workers)

The site is static, so it runs on Cloudflare Workers static assets with no Worker script. `wrangler.jsonc` serves `./dist` and answers unknown paths with `404.html` and a 404 status. `public/_headers` adds the security headers (Content-Security-Policy, HSTS, `nosniff`, Referrer-Policy, Permissions-Policy, COOP) and a one-year cache for the fingerprinted files in `/_astro/`.

Try the production behavior locally, including headers and the 404 page:

```sh
npm run preview:cloudflare
```

### Continuous deployment with Workers Builds

Publishing stays outside the GitHub CI workflow, which only verifies. Cloudflare builds and deploys on its side:

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Import a repository** and choose `romariosc15/portfolio`.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`. The Node version comes from `.node-version`.
3. Under **Settings → Builds → Variables and secrets** (the Production build tab), `SITE_URL` is set to `https://jaimesarmiento.dev`. Preview builds of other branches leave it unset, so they are never indexed.
4. The domain is attached under the Worker's **Settings → Domains & Routes → Custom domain**.

Every merge to `main` then deploys. `npm run deploy` deploys from a local machine after `npx wrangler login`.

### Web Analytics

Enable Cloudflare Web Analytics for the domain from the dashboard after the first deployment. It uses no cookies, so the site needs no consent banner. The Content-Security-Policy already allows its beacon (`static.cloudflareinsights.com` and `cloudflareinsights.com`). If the dashboard offers a JavaScript snippet instead of automatic setup, add it to `src/layouts/BaseLayout.astro`.

### After launch

`sitemap.xml` is submitted in Google Search Console. Check the link preview with LinkedIn Post Inspector, and keep https://jaimesarmiento.dev in the LinkedIn and GitHub profiles and in this repository's website field.
