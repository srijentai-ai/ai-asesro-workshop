# AI ASESRO – Saturday AI Workshop (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in /dist

## Replace assets (all in /public, keep the same file names)
- Logo: `public/logo.png` (also the favicon)
- Founder photo: `public/founder.jpg` (portrait 4:5; falls back to initials if missing)
- Background video: `public/bg.mp4` (muted, looping, ideally <5 MB, 1080p H.264). Without it the animated CSS background shows.
- Social share image: `public/og-image.png` (1200x630) – update the URL in `index.html` once hosted.

## Edit content
Everything (prices, sessions, FAQs, founder bio, contact handles) is in `src/data/config.js`.
Confirm `instagramBrand` / `linkedin` there. Legal links in `src/components/FaqContactFooter.jsx` need real pages.

## Deploy
- Vercel / Netlify: push to GitHub, import repo, build command `npm run build`, output `dist`.
- Then point the `ai-asesro.in` domain in the host's domain settings.
