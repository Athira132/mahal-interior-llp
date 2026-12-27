# MAHAL INTERIOR LLP

Official digital showroom and architectural portfolio website for **MAHAL INTERIOR LLP**, a residential and commercial interior solutions company based in Nadapuram, Kallachi, Kozhikode, Kerala.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Typography:** Cormorant Garamond & Manrope (`next/font/google`)
- **Motion:** Framer Motion & GSAP ScrollTrigger
- **Icons:** Lucide React
- **Hosting:** Vercel (connected via GitHub)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Media Management & Adding New Projects

All project videos, WebP posters, and gallery frames are managed centrally in `src/data/projects.ts`.

### 1. Video Optimization Guidelines

Before adding new videos to `public/videos/`, optimize them for web delivery (H.264, `yuv420p`, `+faststart`, muted for ambient previews):

```bash
ffmpeg -i input.mp4 -c:v libx264 -pix_fmt yuv420p -profile:v high -level 4.0 -crf 24 -movflags +faststart -an public/videos/project-name.mp4
```

Generate a WebP poster frame:

```bash
ffmpeg -ss 00:00:01 -i public/videos/project-name.mp4 -vframes 1 -c:v libwebp -quality 82 public/images/posters/project-name.webp
```

### 2. Adding Entries

Append a new entry to `PROJECT_VIDEOS` and/or `GALLERY_PHOTOS` in `src/data/projects.ts` with title, category, thumbnail, video source, and description.

### 3. Migrating to Cloudinary or an External CDN

All media URLs pass through `resolveMediaUrl()` in `src/data/projects.ts`. To offload large media collections to Cloudinary or another CDN without redesigning the gallery, set:

```env
NEXT_PUBLIC_MEDIA_BASE_URL=https://res.cloudinary.com/<your-cloud-name>/...
```
