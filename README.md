# Buildframe Astro

A modern, multilingual, SEO-optimized construction website template built with **Astro 5**, **React 19**, **TypeScript**, **Keystatic CMS**, and a custom CSS design system.

This template is suited for:
- Construction and renovation companies
- Freelancers building small business sites
- Agencies needing a multilingual Astro starter
- Developers who want a clean Astro + CMS architecture

## 🚀 Live Demo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge)](https://buildframe-astro-private.vercel.app/en)

## ☕ Support

If this project saved you time or inspired your own work, you can support my open-source efforts:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/yourdevangel)

---

## ✨ Features

### Multilingual
- English (`/en`) and Greek (`/el`)
- Locale-aware routing with Astro i18n
- Locale-specific navigation, content, and SEO metadata
- Localized services, projects, contact, calculator, and legal pages

### Keystatic CMS
Manage content visually through:

```text
/keystatic
```

Editable content includes:
- Global site settings
- Homepage sections
- About page
- Services
- Projects
- Contact page
- Footer
- SEO metadata

### Modern Astro Architecture
- Astro 5 with file-based routing
- React 19 islands where interactivity is needed
- Typed content collections powered by YAML
- Reusable components for services, projects, home sections, and page heroes

### Motion and Interactions
- GSAP-powered header and menu interactions
- Scroll-based section motion
- Interactive service browsing
- React-based cost calculator

### SEO Ready
- `@astrolib/seo`
- Canonical URLs
- Localized Open Graph and Twitter metadata
- `@astrojs/sitemap`
- `astro-robots-txt`
- Sitemap filtering and lastmod support for content pages

### Images and Performance
- `astro:assets` image optimization
- Responsive image generation
- Lazy loading where appropriate
- WebP output in the build pipeline

### Forms and Lead Capture
- Contact form endpoint
- Cost estimate request endpoint
- Optional email delivery via Resend

### Deployment
- Official Vercel adapter
- Static output for content pages with server endpoints where needed
- Works cleanly with environment-variable based deployment

## Tech Stack

- Astro 5
- React 19
- TypeScript
- Keystatic CMS
- GSAP
- Astro Icon / Iconify
- YAML content collections
- Custom CSS

## Folder Structure

```text
src/
  assets/
  components/
  content/
  layouts/
  lib/
  pages/
  scripts/
  styles/
  types/
astro.config.mjs
keystatic.config.ts
```

## Setup

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Local site:

```text
http://localhost:4321
```

Local CMS:

```text
http://localhost:4321/keystatic
```

## Internationalization

This project uses Astro i18n with localized routes:

```text
/el
/en
```

The default locale is Greek, and localized SEO/content is stored in YAML files under `src/content`.

## Content Management

All editable structured content lives in `src/content`, including:
- `src/content/home/*.yaml`
- `src/content/about/*.yaml`
- `src/content/services/*/*.yaml`
- `src/content/projects/*/*.yaml`
- `src/content/contact/*.yaml`
- `src/content/global/*.yaml`

Images are stored under `src/assets/images`.

## License

MIT License - free to use in personal and commercial projects.

## Contributing

If you build something with this template, feel free to share it.
