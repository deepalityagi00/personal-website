# Personal Website & Blog

Personal portfolio and blog of **Deepali Tyagi**, a Senior Software Engineer
focused on backend systems, fintech workflows, and platform reliability.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## Overview

A fast, fully static personal website built with the **Next.js 15 App Router**
and **React Server Components**. It ships a portfolio, a resume, a projects
showcase, and an MDX-powered blog. Because the project is configured for static
export, it builds to plain HTML/CSS/JS and can be hosted for free on Vercel,
Netlify, or Cloudflare Pages.

### Sections

- **Home** — introduction, highlights, featured work, and latest posts
- **About** — background, approach, and engineering principles
- **Resume** — experience, education, skills, publications, and achievements (with a downloadable PDF)
- **Projects** — case-study style summaries of real production systems
- **Blog** — MDX articles on backend systems, ledgers, and automation
- **Contact** — direct contact details and professional profiles

## Features

- **Static export** — no server required; deployable to any static host
- **Light, dark, and system themes** via `next-themes`
- **MDX blog** with frontmatter, tags, reading-time estimates, drafts, and featured posts
- **Auto-generated RSS feed** (`public/rss.xml`) refreshed on every build
- **SEO built in** — per-page metadata, Open Graph tags, `sitemap.xml`, and `robots.txt`
- **Responsive sidebar layout** with a dedicated mobile navigation
- **Type-safe content** — projects, resume, and site data defined in typed TypeScript modules

## Tech stack

| Area      | Tools                                                  |
| --------- | ------------------------------------------------------ |
| Framework | Next.js 15 (App Router), React 19, TypeScript 5        |
| Styling   | Tailwind CSS v4                                        |
| Content   | MDX (`@mdx-js/mdx`), `gray-matter`, `remark-gfm`       |
| Utilities | `next-themes`, `lucide-react`, `reading-time`, `feed`  |

## Project structure

```
personal-website/
├── app/
│   ├── (site)/          # Main routes sharing the sidebar layout
│   │   ├── about/       # About page
│   │   ├── blog/        # Blog index + [slug] post pages
│   │   ├── contact/     # Contact page
│   │   ├── projects/    # Projects page
│   │   ├── resume/      # Resume page
│   │   ├── layout.tsx   # Sidebar + content layout
│   │   └── page.tsx     # Home page
│   ├── globals.css      # Global styles and theme tokens
│   ├── layout.tsx       # Root layout: fonts and site metadata
│   ├── robots.ts        # Generates robots.txt
│   └── sitemap.ts       # Generates sitemap.xml
├── components/          # UI, layout, blog, and provider components
├── content/blog/        # Blog posts as .mdx files
├── docs/                # Project guide (PDF + Markdown source)
├── lib/                 # Site config, content data, and helpers
├── public/              # Static assets (resume PDF, avatar, rss.xml)
├── scripts/             # RSS generation and preview tooling
└── next.config.ts       # Static export configuration
```

## Getting started

### Prerequisites

- **Node.js 20 or newer**
- **npm** (bundled with Node.js)

### Install and run

```bash
npm install
npm run dev
```

The development server runs at **http://localhost:3000**.

## Available scripts

| Script                       | Description                                                     |
| ---------------------------- | --------------------------------------------------------------- |
| `npm run dev`                | Start the local development server                              |
| `npm run build`              | Generate the RSS feed, then build the static export into `out/` |
| `npm run start`              | Preview the built static export locally                         |
| `npm run lint`               | Run ESLint                                                      |
| `npm run generate:rss`       | Regenerate `public/rss.xml`                                     |
| `npm run generate:guide-pdf` | Rebuild the docs PDF from its Markdown source (requires Chrome) |

## Building for production

```bash
npm run build
```

This produces a static export in the `out/` directory. The `prebuild` step
automatically refreshes `public/rss.xml` first. Preview the result with
`npm run start`.

## Customizing content

All site content lives in typed modules, so no framework knowledge is needed to
update it:

- **Profile, navigation, contact, social links** — `lib/site-config.ts`
- **Projects** — `lib/projects.ts`
- **Resume** (experience, education, skills, publications, achievements) — `lib/resume.ts`
- **Blog posts** — `content/blog/*.mdx`

### Adding a blog post

Create a new `.mdx` file in `content/blog/` with frontmatter:

```mdx
---
title: "Your post title"
description: "A short summary used for SEO and post previews."
date: "2026-05-22"
tags:
  - Backend
  - Fintech
featured: true
draft: false
---

Your intro paragraph appears before the excerpt marker.

<!-- more -->

The rest of the post continues here.
```

- `<!-- more -->` marks where the homepage/excerpt preview ends.
- `featured: true` surfaces the post on the home page.
- `draft: true` hides the post from production builds.

## Documentation

A beginner-friendly project guide is included in `docs/`:

- **PDF:** `docs/PERSONAL-WEBSITE-GUIDE.pdf`
- **Markdown source:** `docs/PERSONAL-WEBSITE-GUIDE.md`

## License

This is a personal website. The source code is shared for reference; the
written content, resume, and branding are © Deepali Tyagi.
