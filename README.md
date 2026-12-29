# CleanBite Astro Site

A small Astro site for the CleanBite digital service prototype.

This site is intended to be accessible by direct link, but not indexed by search engines (`robots.txt` disallow + `noindex,nofollow,noarchive` meta). Search engines may still discover links in other ways, so this is best-effort discouragement, not a guarantee.

## What this site shows

- CleanBite prototype workflow (waitlist, CRM lead, booking, meeting, follow-up)
- Safety rules (synthetic data only, human review for risk cases, evidence before done)
- Delivery team view (technical lead, community/support lead, new joiner)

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

## Project structure

```text
/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── README.md
```

## Notes

- Synthetic data only. No real patient data.
- Prototype/demo content only. Not a clinical service.
- Astro version is pinned in `package.json` (minimum `^5.7.0`).
