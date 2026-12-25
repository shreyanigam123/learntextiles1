# LearnTextiles (`learntextiles.org`)

Static Astro blog + newsletter subscription hook + course waitlist/landing pages.

## Local Run
```bash
npm install
npm run dev
```

## Adding Posts & Courses
- Blog posts: `src/content/blog/*.md` (images in `public/images/`)
- Courses: `src/content/courses/*.md`
- Newsletter form: update the `action` URL in `src/components/SubscribeForm.astro`

## Deploying from GitHub
Connect this repository to **Cloudflare Pages** (Build command: `npm run build`, Output directory: `dist`), then attach `learntextiles.org` once verified.
