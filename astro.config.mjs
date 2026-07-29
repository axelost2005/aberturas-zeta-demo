// @ts-check
import { defineConfig } from 'astro/config';

const REPO = 'aberturas-zeta-demo';

export default defineConfig({
  site: `https://axelost2005.github.io/${REPO}/`,
  base: `/${REPO}`,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto', assets: '_assets' },
  compressHTML: true,
});
