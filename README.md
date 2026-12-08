# कलार्थ (Kalaarth) — Creative Media Agency Website

Mobile-first portfolio & 1-tap WhatsApp lead-generation website for **कलार्थ (Kalaarth)** (`Video Editor | Cinematographer | Designer`).

## Tech Stack
- **Vite + React 19** with code splitting for lazy-loaded sections
- **Tailwind CSS v4** with retro linocut / risograph CSS tokens (`#D9CFBB`, `#F0928F`, `#2A2A2A`, `#B07A7A`, `#6B4A45`, `#F4EDE0`)
- **GSAP 3 + ScrollTrigger** (`gsap.matchMedia()` for responsive/mobile-safe motion + `prefers-reduced-motion` support)
- **Lenis** smooth inertia scroll
- **PWA-ready** (`public/manifest.json`, SVG icon, `theme-color: #D9CFBB`) & **JSON-LD SEO**

---

## 1. How to Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## 2. How to Edit Content, Contact Numbers, Services & Portfolio

All editable content lives in `src/data/`:
- `src/data/site.js` — Single central config for contact numbers (`+91 8080484908`, `+91 8591996352`), email (`thekalaarth@gmail.com`), social links, hero copy, mockup devices, before/after items, process steps, packages, FAQs, and form options.
- `src/data/services.json` — All 12 services.
- `src/data/portfolio.json` — Portfolio items, stats, tags, video & poster paths.
- `src/data/testimonials.json` — Client testimonials & video testimonial links.

---

## 3. How to Replace Placeholder Videos & Images

1. Put your compressed vertical/landscape videos in `public/assets/video/` (keep the same filenames like `showreel.mp4`, `reel-1.mp4`, etc., or update the paths in `src/data/site.js` & `src/data/portfolio.json`).
   - **Recommended compression** for fast mobile autoplay on iOS Safari & Chrome Android:
     - **MP4 (H.264)** + **WebM (VP9)**, `muted`, `playsinline`, under `2–4 MB` per clip, `720p` or `1080p` max.
2. Put your poster thumbnails, brand photos, and custom linocut camera PNG/SVG in `public/assets/img/`.
   - The uploaded logo is already saved at `public/assets/img/kalaarth-logo.jpg`.
   - To swap the Hero linocut camera vector (`src/components/LinocutCamera.jsx`) with your transparent PNG/SVG file, replace the `<svg>` inside `LinocutCamera.jsx` with an `<img src="/assets/img/your-camera.png" alt="Kalaarth camera" className={className} />`.

---

## 4. Connecting the Lead Form to Google Sheets / Formspree / EmailJS

Every inquiry form submission **immediately opens WhatsApp** (`wa.me/918080484908` or `918591996352`) with a pre-filled message, AND can optionally back up the lead to a database/email:

### Option A: Formspree (Fastest — 2 minutes)
1. Create a free form on [formspree.io](https://formspree.io) and copy your endpoint URL (e.g. `https://formspree.io/f/xxxxxx`).
2. Paste it into `leadBackup.formspreeEndpoint` in `src/data/site.js`.

### Option B: Google Sheets (Apps Script Webhook)
1. Create a Google Sheet → `Extensions → Apps Script` and paste:
   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([new Date(), data.name, data.brand, data.service, data.budget, data.message, data.targetPhone]);
     return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(ContentService.MimeType.JSON);
   }
   ```
2. Deploy as **Web App** (`Execute as: Me`, `Who has access: Anyone`).
3. Paste the Web App URL into `leadBackup.googleSheetsWebhookUrl` in `src/data/site.js`.

### Option C: Analytics (GA4 & Meta Pixel)
Update `index.html` with your GA4 Measurement ID / Meta Pixel snippet so `src/utils/analytics.js` automatically fires `whatsapp_click`, `call_click`, `email_click`, and `form_submit` events.

---

## 5. Deploying on Vercel or Netlify

### Vercel
1. Push this repo to GitHub/GitLab.
2. Import into [vercel.com](https://vercel.com) → Framework Preset: **Vite** → Build Command: `npm run build` → Output Directory: `dist`.

### Netlify
1. Import into [netlify.com](https://netlify.com) → Build Command: `npm run build` → Publish Directory: `dist`.
2. Update the canonical URL in `index.html` and `public/sitemap.xml` to your live domain.
