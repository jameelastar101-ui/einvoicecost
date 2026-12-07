import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://einvoicecost.ae',
  // Extensionless URLs (/tally) served from tally.html on Netlify, matching the live site.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      serialize: (item) => {
        const lastmod = {
          '/blog/e-invoicing-supply-chain': '2026-12-07',
          '/blog/uae-e-invoicing-terms-of-use-eula': '2026-12-07',
          '/blog/uae-e-invoicing-erp-integration-guide': '2026-12-07',
          '/blog/uae-e-invoicing-asp-list': '2026-12-07',
          '/blog/uae-e-invoicing-non-compliance-fines': '2026-12-05',
        }[new URL(item.url).pathname];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
