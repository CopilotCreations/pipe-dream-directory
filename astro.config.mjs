// @ts-check
import { defineConfig, envField } from 'astro/config';
import icon from 'astro-icon';
import tailwindcss from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_BASE_URL || 'https://example.github.io/seattle-plumbing-directory',
  integrations: [
    tailwindcss(),
    icon({
      include: {
        mdi: ['*'],
      },
    }),
    sitemap(),
  ],
  env: {
    schema: {
      PUBLIC_SITE_NAME: envField.string({
        context: 'client',
        access: 'public',
        default: 'Seattle Plumbing Directory',
      }),
      PUBLIC_BASE_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://example.github.io/seattle-plumbing-directory',
      }),
      PUBLIC_CONTACT_EMAIL: envField.string({
        context: 'client',
        access: 'public',
        default: 'hello@seattleplumbingdirectory.com',
      }),
      PUBLIC_GITHUB_REPO_URL: envField.string({
        context: 'client',
        access: 'public',
        default: 'https://github.com/example/seattle-plumbing-directory',
      }),
    },
  },
});
