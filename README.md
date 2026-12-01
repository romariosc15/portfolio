# Jaime Sarmiento’s portfolio

A local portfolio for Jaime Sarmiento. Built with static Astro pages, locally hosted Instrument Sans, native CSS and a small interaction script. All source identifiers, comments, documentation and interface copy use English.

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

`.github/workflows/ci.yml` runs `npm run verify` on pushes and pull requests and uploads test diagnostics on failure. It is ready for a GitHub repository; it has not been run remotely and does not publish the site.

Quality tools are development-only dependencies. The `minimatch` override uses a patched version for the lint toolchain while upstream packages still request releases affected by [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).

## Source structure

- `src/layouts/BaseLayout.astro`: document metadata, social cards, structured data, fonts and global styles.
- `src/pages/index.astro`: page composition.
- `src/pages/robots.txt.ts` and `src/pages/sitemap.xml.ts`: crawling rules and sitemap, based on `SITE_URL`.
- `src/components/`: header, hero, highlights, experience, work, project card and dialog, capabilities, education and contact.
- `src/scripts/interactions.ts`: header state, animation pause control, mobile menu, experience highlighting, project carousel, project dialog and local time.
- `src/styles/global.css`: shared native CSS.
- `tests/portfolio.spec.ts`: production browser checks.

## Layout and interactions

The 2026 redesign uses a warm light background, bold headings with an italic serif accent word, dark bands with bright color cards and striped dividers, inspired by zeyan.framer.website without copying its content or assets.

- Fixed header with a pill navigation bar and a mobile menu disclosure (Escape closes it).
- Hero with role, short introduction, contact and CV actions, and a technology marquee. A remembered "Pause animations" control stops the marquee and floating shapes (WCAG 2.2.2); with reduced motion nothing moves and the marquee wraps into a static list.
- Highlights band with four color stat cards.
- Experience timeline with a sticky panel that follows the role in view.
- A project carousel on a native scroll-snap rail, with previous/next buttons, a counter, a progress bar and mouse dragging; touch keeps native scrolling. Each card opens a detail dialog with focus restoration.
- Skills band, education and learning cards, and a contact section with email, profiles, city, time zone and live local time.

## Content

- `src/content/profile.ts`: CV information, highlights, skills, education, languages and contact details.
- `src/content/profile.ts` also holds the courses and certifications, taken from LinkedIn.
- `src/content/projects.ts`: Chapa11, Inti Reserve and Ranti Store (real, in development, with screenshots of the running apps) and one sample project marked “Sample”.
- The availability line and the sample project are placeholders to replace before publishing.
- `public/og-image.png`: the 1200×630 social preview image.
- `public/Jaime_Sarmiento_CV_EN_2026.pdf`: the original English CV supplied by the user.

## Section anchors

`#home`, `#content`, `#experience`, `#work`, `#skills`, `#education` and `#contact`.

## Before publication

Replace the sample project and the availability line, review the copy, and confirm the current employment information. The Chapa11, Inti Reserve and Ranti Store repository links work only once those repositories are public. Hosting and deployment are not configured.

## Search engines and social previews

Build with the public address to publish:

```sh
SITE_URL=https://your-domain.example npm run build
```

With `SITE_URL`, the page gets a canonical URL, Open Graph and Twitter card tags with `og-image.png`, and `robots.txt` allows crawling and points to `sitemap.xml`. Without it, as in local and preview builds, the page sends `noindex, nofollow` and `robots.txt` disallows crawling. Both builds include the title, description and `Person` structured data (JSON-LD) with profiles and certifications.
