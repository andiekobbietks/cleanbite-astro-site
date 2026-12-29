# CleanBite Astro Site

A docs-as-code onboarding site for the CleanBite digital service prototype, built with Astro + Starlight.

This site is intended to be accessible by direct link, but not indexed by search engines (`robots.txt` disallow + `noindex,nofollow,noarchive` meta). Search engines may still discover links in other ways, so this is best-effort discouragement, not a guarantee.

## What this site covers

- Start here (overview, quick start, team roles)
- Safe delivery (safety rules, workflow/statuses, story evidence)
- Prototype (demo flow, access and sign-off)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

For GitHub Pages, the deploy workflow sets:

```bash
BASE_PATH=/cleanbite-astro-site
SITE=https://andiekobbietks.github.io
```

## Project structure

```text
/
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── content/docs/
│   │   ├── index.mdx
│   │   ├── quick-start.md
│   │   ├── roles.md
│   │   ├── safety-rules.md
│   │   ├── workflow.md
│   │   ├── story-evidence.md
│   │   ├── demo-flow.md
│   │   └── access-signoff.md
│   ├── styles/custom.css
│   └── content.config.ts
├── astro.config.mjs
├── package.json
└── README.md
```

## Notes

- Synthetic data only. No real patient data.
- Prototype/demo content only. Not a clinical service.
