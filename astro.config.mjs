import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jasimrazamomin.github.io',
  base: process.env.PORTFOLIO_BASE ?? '/portfolio',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
