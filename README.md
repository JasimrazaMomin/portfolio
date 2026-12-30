# Jaz’s portfolio

A static Astro and TypeScript portfolio for project case studies, research, and browser experiments.

## Local preview

Install with `npm ci` and start the development server with `npm run dev`. The default path is `/portfolio/`. Set `PORTFOLIO_BASE=/` to preview at the root.

```sh
npm run check
npm run build
PORTFOLIO_BASE=/ npm run build
```

The approved email and social links are configured in `src/lib/site.ts`. Set `PUBLIC_CONTACT_EMAIL` before starting or building the site to override the email. The address is rendered into public HTML.

## Add a project

Add a Markdown file to `src/content/projects/` and an approved 16:9 cover to `public/images/`. The filename becomes the project slug. The collection schema defines the title, summary, role, status, category, sort order, cover with alt text and caption, and optional external links and demo. The same record generates the portfolio card and detail page. Research entries also appear on the Research page and can include a longer `researchFocus` summary. Set `draft: true` to omit a project from the site.

Cone & Quill’s cover uses the released screenshots from its [App Store listing](https://apps.apple.com/ca/app/cone-quill/id6830984011). The other covers are conceptual illustrations with visible captions on the project pages.

## Add an experiment

Place the demo at `src/pages/experiments/<slug>.astro` and register the route in its project’s `demo` field once it works. Keep interactive scripts scoped to the demo. Use a worker for expensive browser computation and support bounded input, an empty state, and a readable result without the chart. The accelerator demo requires fixtures checked against the Python reference. ReproPack’s demo uses fictional records.

## Publishing and rollback

`npm run build` writes the static site for `/portfolio/` to `dist/`. The release plan uses the existing `gh-pages` branch at its root. The build includes `.nojekyll` so Pages serves the generated files under `_astro/`.

A source-only push to `portfolio-v2` is separate from publishing. Confirm the publishing branch and folder in GitHub Pages before release. Once publication is approved, build from the approved source commit, verify the built links and assets, and record the current `gh-pages` commit. Publish the contents of `dist/` as a new commit on `gh-pages` and verify the Pages deployment and live routes.

To roll back, restore the last known good published tree in a new commit on top of `gh-pages`. Once that rollback deployment succeeds, verify that the live homepage and its assets match the saved version.

## Future writing

Reserve `/writing/` for a list and `/writing/<slug>/` for posts. A separate Markdown collection can carry a title, publication date, summary, and optional project link. Topics include build notes, technical explainers, and research updates. Add the navigation entry when the first post is ready.
