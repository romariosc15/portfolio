# Personal portfolio

- Use English for source code, identifiers, file and directory names, comments, documentation, interface text and accessibility labels.
- Preserve proper nouns, original product names and existing professional account URLs.
- Use Jaime Sarmiento as the public name.
- Keep the site in Astro with native CSS and minimal JavaScript. Add dependencies only when they solve a concrete need.
- Maintain semantic HTML, keyboard access, visible focus, responsive layouts and reduced-motion support.
- Keep sample projects, sample portraits and future research or community topics clearly identified; do not present them as completed personal work.
- The site is published at https://jaimesarmiento.dev. Every merge to `main` deploys to production, so keep `main` releasable.
- Run `npm run check`, `npm run lint`, `npm run format:check` and `npm run build` after code changes. Use `npm run format` to apply the shared formatting rules.
- Run the relevant Playwright tests when behavior changes; `npm run verify` runs the complete verification sequence against a production build.
- Keep tests focused on user behavior and regressions. Do not add unit tests that only repeat static markup or implementation details.
- Browser tests use port 4322. Preserve the local development preview on port 4321.
- Keep the CI workflow limited to verification. Publishing remains a separate action, done by Cloudflare Workers Builds or `npm run deploy`; never deploy without an explicit request.

## Commits and branches

- Write commit messages as Conventional Commits: `<type>: <description>`, with an optional body that explains why the change is needed.
- Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore`, `revert`.
- Description: English, imperative mood, lowercase, no trailing period, at most 100 characters in the header. For example: `feat: add a project carousel`, `fix: keep hidden elements hidden`.
- A scope is optional and only for a clearly separate area, such as `ci` or `deps`: `chore(deps): update astro`.
- Mark breaking changes with `!` after the type and explain them in the body with `BREAKING CHANGE:`.
- Name branches `<type>/<short-kebab-case-description>`, using the type of the main commit, such as `feat/scroll-reveal` or `docs/commit-conventions`.
- Work in short-lived branches created from an up-to-date `main` and merge them through pull requests.
