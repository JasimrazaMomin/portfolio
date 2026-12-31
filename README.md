# Jaz’s portfolio

A static Astro and TypeScript portfolio for project case studies, research, and browser experiments.

## Local preview

Install with `npm ci` and start the development server with `npm run dev`. The default build targets `https://jasimraza.com/`.

```sh
npm run check
npm run build
npm run validate

export PORTFOLIO_SITE=https://jasimrazamomin.github.io
export PORTFOLIO_BASE=/portfolio
npm run build -- --outDir ../portfolio-legacy-dist
npm run validate -- ../portfolio-legacy-dist
unset PORTFOLIO_SITE PORTFOLIO_BASE
```

The validator checks each generated page, its local links, images, anchors, favicon, canonical address, and social preview metadata. It lists external destinations for a separate availability check.

The approved email and social links are configured in `src/lib/site.ts`. Set `PUBLIC_CONTACT_EMAIL` before starting or building the site to override the email. The address is rendered into public HTML.

## Add a project

Add a Markdown file to `src/content/projects/` and an approved 16:9 cover to `public/images/`. The filename becomes the project slug. The same record generates the portfolio card and detail page. A research project with a matching file under `src/content/research/` appears on the Research page with its own overview route. It can include a longer `researchFocus` summary. Set `draft: true` to omit a project from the site.

Cone & Quill’s cover uses the released screenshots from its [App Store listing](https://apps.apple.com/ca/app/cone-quill/id6830984011). The other covers are conceptual illustrations with visible captions on the project pages.

## Add an experiment

Set a project’s `experiment` field to describe a planned demo. Place the demo at `src/pages/experiments/<slug>.astro` and register the route in its project’s `demo` field once it works. Keep interactive scripts scoped to the demo. Use a worker for expensive browser computation and support bounded input, an empty state, and a readable result without the chart. The accelerator demo requires fixtures checked against the Python reference. ReproPack’s demo uses fictional records.

## Publishing and rollback

`npm run build` writes the static site for `https://jasimraza.com/` to `dist/`, including `CNAME` and `.nojekyll`. Uploading this artifact to the publishing branch is part of the domain cutover. The alternate `/portfolio/` build uses the GitHub Pages URL and omits `CNAME`.

A source-only push to `portfolio-v2` is separate from publishing. Confirm the publishing branch and folder in GitHub Pages, verify the domain at the GitHub account level, and record the current `gh-pages` commit, Pages settings, and DNS records before the cutover. Coordinate the custom-domain setting, approved artifact, and DNS update. After Pages issues the certificate, verify HTTPS, the apex and www hosts, the redirect from the old URL, and direct visits to project pages.

To roll back to an older custom-domain build, restore its full published tree, including `CNAME` and `.nojekyll`, in a new commit on top of `gh-pages`. To roll back to the pre-cutover GitHub Pages build, restore its tree and revert the custom-domain binding and changed DNS records together. The pre-cutover build expects `/portfolio/`. Verify the restored homepage and assets at the corresponding URL.

## Future writing

Reserve `/writing/` for a list and `/writing/<slug>/` for posts. A separate Markdown collection can carry a title, publication date, summary, and optional project link. Topics include build notes, technical explainers, and research updates. Add the navigation entry when the first post is ready.
