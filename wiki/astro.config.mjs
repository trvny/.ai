import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ai.bartek.lol',
  integrations: [
    starlight({
      title: '.ai Wiki',
      description: 'Portable AI core: instructions, profiles, overlays, tools, templates and skills.',
      logo: { src: './src/assets/mark.svg' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/overprint.css'],
      head: [
        { tag: 'meta', attrs: { name: 'robots', content: 'index,follow,max-image-preview:large' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://ai.bartek.lol/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: '.ai Wiki: instructions, profiles, overlays and skills' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ai.bartek.lol/og.png' } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: '.ai Wiki: instructions, profiles, overlays and skills' } },
        { tag: 'meta', attrs: { name: 'google-site-verification', content: 'xbXKq1w3ClpoMlxws6qobmZjpSmGVhi2xbrf7kwJV0s' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..800&display=swap' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/trvny/.ai' }],
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Overview', slug: '' },
          { label: 'Core rules', slug: 'principles' },
          { label: 'Compose and render', slug: 'overlays' },
          { label: 'Repository map', slug: 'field-notes' },
        ] },
        { label: 'Guides', items: [{ label: 'Overview', slug: 'guides' }, { autogenerate: { directory: 'guides' } }] },
        { label: 'Reference', items: [{ label: 'Overview', slug: 'reference' }, { autogenerate: { directory: 'reference' } }] },
        { label: 'Tools', items: [{ label: 'Overview', slug: 'tools' }, { autogenerate: { directory: 'tools' } }] },
        { label: 'Templates', items: [{ label: 'Overview', slug: 'templates' }, { autogenerate: { directory: 'templates' } }] },
        { label: 'Skills', items: [{ label: 'Catalog', slug: 'skills' }, { autogenerate: { directory: 'skills' } }] },
      ],
    }),
  ],
});
