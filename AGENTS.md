# Personal portfolio

- Use English for source code, identifiers, file and directory names, comments, documentation, interface text and accessibility labels.
- Preserve proper nouns, original product names and existing professional account URLs.
- Use Jaime Sarmiento as the public name.
- Keep the site in Astro with native CSS and minimal JavaScript. Add dependencies only when they solve a concrete need.
- Maintain semantic HTML, keyboard access, visible focus, responsive layouts and reduced-motion support.
- Keep sample projects, sample portraits and future research or community topics clearly identified; do not present them as completed personal work.
- Keep the site local until publication is requested.
- Run `npm run check`, `npm run lint`, `npm run format:check` and `npm run build` after code changes. Use `npm run format` to apply the shared formatting rules.
- Run the relevant Playwright tests when behavior changes; `npm run verify` runs the complete verification sequence against a production build.
- Keep tests focused on user behavior and regressions. Do not add unit tests that only repeat static markup or implementation details.
- Browser tests use port 4322. Preserve the local development preview on port 4321.
- Keep the CI workflow limited to verification. Publishing remains a separate action.
