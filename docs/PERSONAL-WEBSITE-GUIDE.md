# Deepali Personal Website Guide

This guide explains your website in a **visual, beginner-friendly way**.

It covers:

1. how the project works
2. how the data flows
3. what TypeScript is doing in this project
4. exactly which files you should edit for blogs, experience, profile info, and deployment
5. how to run locally, push to GitHub, and host it

---

## 1. Big picture: what this project is

Your website is a **static personal portfolio + blog** built with:

- **Next.js 15**
- **App Router**
- **TypeScript**
- **Tailwind CSS**
- **MDX** for blog posts

### Simple meaning

- **Next.js** builds the site pages
- **TypeScript** helps catch coding mistakes before runtime
- **Tailwind** handles styling
- **MDX** lets you write blog posts like Markdown files with extra React support
- **Static export** means the site builds into plain files that can be hosted easily

<div class="diagram">
<svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="80" width="150" height="80" rx="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <text x="95" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">Your content</text>
  <text x="95" y="136" text-anchor="middle" font-size="14" fill="#374151">resume, profile, blogs</text>

  <rect x="245" y="80" width="150" height="80" rx="16" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="320" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">TypeScript files</text>
  <text x="320" y="136" text-anchor="middle" font-size="14" fill="#374151">lib/*.ts, app/*.tsx</text>

  <rect x="470" y="80" width="150" height="80" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="545" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">Next.js build</text>
  <text x="545" y="136" text-anchor="middle" font-size="14" fill="#374151">npm run build</text>

  <rect x="650" y="80" width="150" height="80" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="725" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#1f2937">Static website</text>
  <text x="725" y="136" text-anchor="middle" font-size="14" fill="#374151">out/ folder + hosting</text>

  <path d="M170 120 L245 120" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow)"/>
  <path d="M395 120 L470 120" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow)"/>
  <path d="M620 120 L650 120" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow)"/>

  <defs>
    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#4b5563"/>
    </marker>
  </defs>
</svg>
</div>

---

## 2. Project flow diagram

This is the most important idea to understand:

> **You do not usually edit complicated page logic first.**
> Most of the time, you only update the **content files**.

<div class="diagram">
<svg viewBox="0 0 820 430" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="20" width="220" height="80" rx="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <text x="150" y="50" text-anchor="middle" font-size="18" font-weight="700">lib/site-config.ts</text>
  <text x="150" y="73" text-anchor="middle" font-size="14">name, email, links, summary</text>

  <rect x="300" y="20" width="220" height="80" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="410" y="50" text-anchor="middle" font-size="18" font-weight="700">lib/resume.ts</text>
  <text x="410" y="73" text-anchor="middle" font-size="14">experience, skills, education</text>

  <rect x="560" y="20" width="220" height="80" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="670" y="50" text-anchor="middle" font-size="18" font-weight="700">content/blog/*.mdx</text>
  <text x="670" y="73" text-anchor="middle" font-size="14">blog post files</text>

  <rect x="170" y="180" width="220" height="90" rx="16" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <text x="280" y="215" text-anchor="middle" font-size="18" font-weight="700">Page components</text>
  <text x="280" y="238" text-anchor="middle" font-size="14">app/(site)/page.tsx</text>
  <text x="280" y="258" text-anchor="middle" font-size="14">about, resume, projects, blog</text>

  <rect x="430" y="180" width="220" height="90" rx="16" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="540" y="215" text-anchor="middle" font-size="18" font-weight="700">Helpers</text>
  <text x="540" y="238" text-anchor="middle" font-size="14">lib/blog.ts</text>
  <text x="540" y="258" text-anchor="middle" font-size="14">loads and parses blog files</text>

  <rect x="300" y="330" width="220" height="70" rx="16" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="410" y="360" text-anchor="middle" font-size="18" font-weight="700">Rendered website</text>
  <text x="410" y="383" text-anchor="middle" font-size="14">what you see in browser</text>

  <path d="M150 100 L260 180" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow2)"/>
  <path d="M410 100 L410 180" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow2)"/>
  <path d="M670 100 L560 180" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow2)"/>
  <path d="M390 225 L430 225" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow2)"/>
  <path d="M410 270 L410 330" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow2)"/>

  <defs>
    <marker id="arrow2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#4b5563"/>
    </marker>
  </defs>
</svg>
</div>

### What this means in practice

- If you want to change your **name, title, summary, email, or social links**, edit `lib/site-config.ts`
- If you want to change **experience, education, skills, publication, achievements**, edit `lib/resume.ts`
- If you want to change **project cards**, edit `lib/projects.ts`
- If you want to add a **blog post**, add a new `.mdx` file in `content/blog/`

---

## 3. Folder map: where everything lives

| Folder/File | Purpose | When you edit it |
| --- | --- | --- |
| `app/(site)/page.tsx` | Home page | Change homepage wording/layout |
| `app/(site)/about/page.tsx` | About page | Change about text |
| `app/(site)/resume/page.tsx` | Resume page | Usually no logic change needed unless layout changes |
| `app/(site)/projects/page.tsx` | Projects page | Usually no logic change needed unless layout changes |
| `app/(site)/blog/page.tsx` | Blog list page | Change blog page wording/layout |
| `app/(site)/blog/[slug]/page.tsx` | Individual blog page template | Change blog post page design |
| `components/layout/*` | Sidebar, nav, theme toggle, mobile nav | Change layout/UI |
| `lib/site-config.ts` | Profile + contact + links + summary | **Very common update file** |
| `lib/resume.ts` | Experience, education, skills, publication | **Very common update file** |
| `lib/projects.ts` | Project cards data | **Very common update file** |
| `lib/blog.ts` | Blog loader and parser | Only edit if blog behavior changes |
| `content/blog/*.mdx` | Blog posts | **Add/edit posts here** |
| `public/avatar.jpg` | Your profile image | Replace image here |
| `public/rss.xml` | Generated RSS file | Auto-generated, do not hand-edit |
| `scripts/generate-rss.ts` | Creates RSS feed | Only edit if RSS logic changes |
| `scripts/preview.mjs` | Local static preview server | Usually do not edit |

---

## 4. Exact places you will update in the future

## A. Update your profile details

Edit:

```ts
lib/site-config.ts
```

Change these fields:

- `title`
- `description`
- `author.name`
- `author.role`
- `author.summary`
- `author.location`
- `author.availability`
- `contact.email`
- `contact.phone`
- `socialLinks`

### Mental model

Think of `site-config.ts` as the **identity card** of the website.

---

## B. Update experience, skills, education

Edit:

```ts
lib/resume.ts
```

Main arrays inside this file:

- `experience`
- `education`
- `skills`
- `publications`
- `achievements`

### Example

If you get a new job:

1. open `lib/resume.ts`
2. add a new object to `experience`
3. update title, company, period, highlights

---

## C. Update projects

Edit:

```ts
lib/projects.ts
```

Each project has fields like:

- `title`
- `category`
- `period`
- `summary`
- `stack`
- `highlights`

### Mental model

This file is a **projects database** for the website.

---

## D. Add a new blog post

Add a file here:

```bash
content/blog/my-new-post.mdx
```

### Blog file structure

```md
---
title: "My new post title"
description: "Short summary of the post"
date: "2026-05-20"
tags:
  - Engineering
  - Backend
featured: false
---

Start writing here.

<!-- more -->

More content continues here.
```

### Important notes

- File extension must be `.mdx`
- File name becomes the blog URL slug
- `title`, `description`, and `date` are required
- `featured: true` shows the post more prominently
- `<!-- more -->` helps create the excerpt

---

## E. Update your photo

Replace:

```bash
public/avatar.jpg
```

Keep the same name if you want the current code to continue working with no changes.

---

## 5. TypeScript for a beginner: what it is

You said you do not know TypeScript well, so here is the practical explanation.

## TypeScript in one sentence

**TypeScript is JavaScript with type labels.**

Those type labels help the editor and build process tell you:

- what kind of data is expected
- what you are allowed to pass
- where mistakes happen before the site breaks

### Simple comparison

```js
// JavaScript
const name = "Deepali";
```

```ts
// TypeScript
const name: string = "Deepali";
```

### Meaning

- `const` means value does not change
- `name` is the variable name
- `: string` means this value must be text

---

## 6. TypeScript concepts used in your project

## A. Type aliases

Example from your project:

```ts
type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};
```

### What it means

This says:

> A `NavItem` must be an object with:
> - `href` as text
> - `label` as text
> - `icon` as a Lucide icon type

So if you add a broken navigation item, TypeScript warns you.

---

## B. Function parameters with types

Example:

```ts
function Stat({ label, value }: { label: string; value: string }) {
  ...
}
```

### Meaning

This function expects an object with:

- `label` as text
- `value` as text

If you pass a number instead of text, TypeScript catches it.

---

## C. Arrays of objects

Example:

```ts
export const experience = [
  {
    title: "Senior Software Engineer",
    company: "Airbase - By Paylocity",
    ...
  },
];
```

### Meaning

This is just a list of entries.  
Your pages loop over this list and render cards automatically.

That means:

- you change the data once
- the UI updates automatically

---

## D. `async` functions

Example from blog loading:

```ts
export async function getAllPosts() {
  ...
}
```

### Meaning

This function does work that may take time:

- reading files
- loading blog content
- parsing content

`async` means JavaScript waits properly for that work.

---

## E. Why `.ts` and `.tsx` both exist

- `.ts` = TypeScript file without JSX UI markup
- `.tsx` = TypeScript file that returns React UI

### In your project

- `lib/resume.ts` -> data file
- `app/(site)/page.tsx` -> page UI file

---

## 7. TypeScript flow chart for this project

<div class="diagram">
<svg viewBox="0 0 820 280" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="85" width="180" height="90" rx="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <text x="130" y="118" text-anchor="middle" font-size="18" font-weight="700">Typed data</text>
  <text x="130" y="141" text-anchor="middle" font-size="14">site-config.ts</text>
  <text x="130" y="161" text-anchor="middle" font-size="14">resume.ts / projects.ts</text>

  <rect x="320" y="85" width="180" height="90" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="410" y="118" text-anchor="middle" font-size="18" font-weight="700">Components</text>
  <text x="410" y="141" text-anchor="middle" font-size="14">pages read data</text>
  <text x="410" y="161" text-anchor="middle" font-size="14">and render UI</text>

  <rect x="600" y="85" width="180" height="90" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="690" y="118" text-anchor="middle" font-size="18" font-weight="700">TypeScript checks</text>
  <text x="690" y="141" text-anchor="middle" font-size="14">missing fields?</text>
  <text x="690" y="161" text-anchor="middle" font-size="14">wrong data shape?</text>

  <path d="M220 130 L320 130" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow3)"/>
  <path d="M500 130 L600 130" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow3)"/>

  <defs>
    <marker id="arrow3" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#4b5563"/>
    </marker>
  </defs>
</svg>
</div>

### Beginner rule of thumb

If you see `: string`, `: number`, `type Something = {...}`, or `Promise<...>`, do not panic.

Usually it just means:

> "This variable/function expects a certain shape of data."

---

## 8. How blog posts work internally

Your blog is **file-based**.

That means:

1. you create a file in `content/blog/`
2. `lib/blog.ts` reads all `.mdx` files
3. frontmatter is parsed
4. reading time is calculated
5. blog index and blog detail pages render automatically
6. RSS and sitemap use that same blog data

<div class="diagram">
<svg viewBox="0 0 820 330" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="120" width="170" height="80" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="125" y="150" text-anchor="middle" font-size="18" font-weight="700">content/blog/*.mdx</text>
  <text x="125" y="173" text-anchor="middle" font-size="14">your blog files</text>

  <rect x="260" y="120" width="170" height="80" rx="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <text x="345" y="150" text-anchor="middle" font-size="18" font-weight="700">lib/blog.ts</text>
  <text x="345" y="173" text-anchor="middle" font-size="14">reads + parses posts</text>

  <rect x="480" y="40" width="170" height="80" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="565" y="70" text-anchor="middle" font-size="18" font-weight="700">Blog index page</text>
  <text x="565" y="93" text-anchor="middle" font-size="14">/blog</text>

  <rect x="480" y="200" width="170" height="80" rx="16" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="565" y="230" text-anchor="middle" font-size="18" font-weight="700">Blog detail page</text>
  <text x="565" y="253" text-anchor="middle" font-size="14">/blog/[slug]</text>

  <rect x="700" y="120" width="90" height="80" rx="16" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="745" y="150" text-anchor="middle" font-size="18" font-weight="700">RSS</text>
  <text x="745" y="173" text-anchor="middle" font-size="14">rss.xml</text>

  <path d="M210 160 L260 160" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow4)"/>
  <path d="M430 155 L480 95" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow4)"/>
  <path d="M430 165 L480 235" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow4)"/>
  <path d="M650 160 L700 160" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow4)"/>

  <defs>
    <marker id="arrow4" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#4b5563"/>
    </marker>
  </defs>
</svg>
</div>

---

## 9. How the website is built and hosted

### Local development

```bash
cd /Users/deepalityagi/Desktop/personal-website
npm run dev
```

Open:

```bash
http://localhost:3000
```

If port `3000` is busy:

```bash
PORT=4321 npm run dev
```

---

## 10. Build and deploy flow chart

<div class="diagram">
<svg viewBox="0 0 820 310" xmlns="http://www.w3.org/2000/svg">
  <rect x="30" y="115" width="150" height="80" rx="16" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
  <text x="105" y="145" text-anchor="middle" font-size="18" font-weight="700">Edit files</text>
  <text x="105" y="168" text-anchor="middle" font-size="14">content + config</text>

  <rect x="220" y="115" width="150" height="80" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="295" y="145" text-anchor="middle" font-size="18" font-weight="700">Test locally</text>
  <text x="295" y="168" text-anchor="middle" font-size="14">npm run dev</text>

  <rect x="410" y="115" width="150" height="80" rx="16" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="485" y="145" text-anchor="middle" font-size="18" font-weight="700">Build</text>
  <text x="485" y="168" text-anchor="middle" font-size="14">npm run build</text>

  <rect x="600" y="115" width="180" height="80" rx="16" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="690" y="145" text-anchor="middle" font-size="18" font-weight="700">Push + host</text>
  <text x="690" y="168" text-anchor="middle" font-size="14">GitHub + Vercel/Netlify</text>

  <path d="M180 155 L220 155" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow5)"/>
  <path d="M370 155 L410 155" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow5)"/>
  <path d="M560 155 L600 155" stroke="#4b5563" stroke-width="3" marker-end="url(#arrow5)"/>

  <defs>
    <marker id="arrow5" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#4b5563"/>
    </marker>
  </defs>
</svg>
</div>

### Important deploy setting

Set this environment variable in hosting:

```bash
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

Why?

Because your metadata, RSS, and sitemap need the real website URL.

---

## 11. How to push this code to GitHub

If your repo is not connected yet:

```bash
cd /Users/deepalityagi/Desktop/personal-website
git init
git add .
git commit -m "Initial personal website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

If GitHub repo already exists and remote is already connected:

```bash
cd /Users/deepalityagi/Desktop/personal-website
git add .
git commit -m "Update website content"
git push
```

---

## 12. What to edit before you host

Here is your final pre-host checklist.

| Task | File | Required? |
| --- | --- | --- |
| Update real domain | hosting env var `NEXT_PUBLIC_SITE_URL` | Yes |
| Update profile text | `lib/site-config.ts` | Usually |
| Update experience | `lib/resume.ts` | When job details change |
| Update projects | `lib/projects.ts` | When project details change |
| Add new blogs | `content/blog/*.mdx` | Anytime |
| Replace avatar | `public/avatar.jpg` | Optional |
| Rebuild locally | `npm run build` | Yes before deploy |

---

## 13. Beginner cheat sheet: how to read the code

### If you see this:

```ts
export const projects = [...]
```

It means:

> "This file is exporting data so other files can use it."

### If you see this:

```ts
import { projects } from "@/lib/projects";
```

It means:

> "Bring the `projects` data from that file into this file."

### If you see this:

```tsx
{projects.map((project) => (...))}
```

It means:

> "Loop over every project and render one card for each."

### If you see this:

```ts
type Something = { ... }
```

It means:

> "Define the shape of data."

### If you see this:

```ts
Promise<BlogPost[]>
```

It means:

> "This function will finish later and eventually return a list of blog posts."

---

## 14. If you only remember 5 things, remember these

1. **Profile info lives in `lib/site-config.ts`**
2. **Resume info lives in `lib/resume.ts`**
3. **Projects live in `lib/projects.ts`**
4. **Blogs are new `.mdx` files in `content/blog/`**
5. **Set `NEXT_PUBLIC_SITE_URL` before hosting**

---

## 15. Your fastest update workflow

When you want to update the site later:

1. edit the right content file
2. run `npm run dev`
3. check in browser
4. run `npm run build`
5. push to GitHub
6. deploy

---

## 16. Final simple summary

This project is already structured in a good beginner-friendly way:

- **content files** hold your actual information
- **page files** decide how it looks
- **TypeScript** protects data shape and reduces mistakes
- **Next.js** turns everything into a real site
- **build + deploy** turns it into a hosted website

If you stay focused on:

- `lib/site-config.ts`
- `lib/resume.ts`
- `lib/projects.ts`
- `content/blog/*.mdx`

you will be able to maintain most of the site without touching deeper logic.
