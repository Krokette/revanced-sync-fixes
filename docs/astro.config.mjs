// The documentation site (Starlight). One page = one Markdown file in src/content/docs/; sidebar groups follow
// the folders, ordered by each page's `sidebar.order`. starlight-links-validator fails the build on a broken
// internal link or anchor.
//
// Published on GitHub Pages at https://krokette.github.io/revanced-sync-fixes/ (.github/workflows/docs.yml), so
// every page lives under that base path: links between pages are absolute and include it
// (`/revanced-sync-fixes/start/install/`), which the link checker validates. `npm run dev` serves the same base.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

const group = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: 'https://krokette.github.io',
  base: '/revanced-sync-fixes',
  telemetry: false,
  integrations: [
    starlight({
      title: 'Sync fixes',
      description:
        'ReVanced patches that make Sync for Reddit open galleries and load more comments again after Reddit’s October 2026 API change.',
      customCss: ['./src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Krokette/revanced-sync-fixes' }],
      editLink: { baseUrl: 'https://github.com/Krokette/revanced-sync-fixes/edit/main/docs/' },
      sidebar: [
        group('Start', 'start'),
        group('Guides', 'guides'),
        group('Understand', 'understand'),
        group('Developers', 'developers'),
        group('Reference', 'reference'),
      ],
      plugins: [starlightLinksValidator()],
    }),
  ],
});
