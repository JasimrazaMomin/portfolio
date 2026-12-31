import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

const productionSite = 'https://jasimraza.com';
const site = new URL(process.env.PORTFOLIO_SITE ?? productionSite).origin;
const base = process.env.PORTFOLIO_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: site === productionSite && base === '/' ? [{
    name: 'portfolio-pages-domain',
    hooks: {
      'astro:build:done': ({ dir }) => writeFile(new URL('CNAME', dir), 'jasimraza.com\n'),
    },
  }] : [],
});
