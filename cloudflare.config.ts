import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'shivansh-portfolio',
    compatibilityDate: '2026-12-22',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});
