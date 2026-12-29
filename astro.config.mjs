import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: process.env.SITE || 'https://andiekobbietks.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [
    starlight({
      title: 'CleanBite Onboarding',
      description: 'CleanBite digital service prototype onboarding. Synthetic data only.',
      logo: {
        src: './public/cleanbite-mark.png',
        alt: 'CleanBite',
      },
      customCss: ['./src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/andiekobbietks/cleanbite-astro-site' }],
      head: [
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex,nofollow,noarchive' } },
        { tag: 'meta', attrs: { name: 'googlebot', content: 'noindex,nofollow,noarchive' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: '/favicon.png' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Rubik:wght@400;500;600&display=swap' } },
      ],
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Overview', slug: 'index' },
          { label: 'Quick start', slug: 'quick-start' },
          { label: 'First day checklist', slug: 'checklist' },
          { label: 'Team roles', slug: 'roles' },
        ]},
        { label: 'Safe delivery', items: [
          { label: 'Safety rules', slug: 'safety-rules' },
          { label: 'Workflow and statuses', slug: 'workflow' },
          { label: 'Story and evidence', slug: 'story-evidence' },
        ]},
        { label: 'Prototype', items: [
          { label: 'Demo flow', slug: 'demo-flow' },
          { label: 'Visual evidence', slug: 'visual-evidence' },
          { label: 'Project links', slug: 'project-links' },
          { label: 'Access and sign-off', slug: 'access-signoff' },
        ]},
        { label: 'Help', items: [
          { label: 'FAQ', slug: 'faq' },
        ]},
      ],
    }),
  ],
});
