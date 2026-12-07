# Sri Nikesh — Portfolio

An interactive developer portfolio you can control with your hands.

Built with Vite, React 18, TypeScript, Tailwind CSS, React Three Fiber, GSAP + Lenis, Framer Motion
and MediaPipe Hands (on-device only).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`, `npm test`.

## Gesture mode

Click **✋ Enable gesture mode** in the hero (laptop/desktop with a webcam):

| Gesture               | Action                               |
| --------------------- | ------------------------------------ |
| Open palm             | Moves the hand cursor and the 3D orb |
| Pinch (thumb + index) | Clicks whatever is under the cursor  |
| Swipe up / down       | Next / previous section              |
| `Esc` or **Stop**     | Turns it off and releases the camera |

All video is processed in the browser by MediaPipe. The WebAssembly runtime and the hand model are
served from this site (`public/mediapipe/`), so frames never leave the device. MediaPipe's built-in usage
statistics (sent to Google once a minute) are intercepted and never sent. Nothing gesture-related
loads until the button is pressed. Phones, browsers without camera access, denied permission and
missing cameras all fall back to normal mouse, touch and keyboard with a short explanation.

- Gesture logic lives in `src/gestures/gestureClassifier.ts`; its tests are in `gestureClassifier.test.ts`.
- `scripts/copy-mediapipe.mjs` copies the WebAssembly runtime out of `node_modules` before `dev` and `build`.
- 3D quality can be forced for testing with `?3d=high`, `?3d=low` or `?3d=off`. Without an override,
  phones, Save-Data and browsers that draw WebGL in software (no GPU) get the static backdrop.

## Edit the content

Everything you'd want to change — text, projects, stats, timeline, skills and links — lives in
**`src/data/content.ts`**. Search that file for `TODO` to find what still needs your details.
Links that still start with `TODO` are hidden on the site automatically.

Put your résumé at `public/resume.pdf` and project previews in `public/projects/`.

### Search and link previews

The page title, description, canonical URL, Open Graph/Twitter tags, JSON-LD and the
`sitemap.xml` / `robots.txt` files are generated at build time from `content.ts`
(`vite-plugin-seo.ts`). The public URL is `profile.siteUrl`; while it is still `TODO`, a Vercel build
uses the project's production domain automatically.

The preview image (`public/og.png`, 1200×630) and the iOS icon (`public/apple-touch-icon.png`) are
committed. After changing your name, title or pitch, regenerate them (needs Playwright):

```bash
node scripts/make-og.mjs
```

## Deploy (Vercel)

1. Push to GitHub, then in Vercel choose **Add New → Project** and import this repository.
2. Vercel reads `vercel.json`: framework Vite, `npm ci`, `npm run build`, output `dist`. No
   environment variables are needed. Click **Deploy**.
3. Optional: add a custom domain under **Settings → Domains**, then set `profile.siteUrl` in
   `content.ts` to it so previews and the sitemap use that address.

`vercel.json` also sets the security headers (a strict Content-Security-Policy, camera allowed for
this site only) and caching: hashed files in `/assets` are cached for a year, the MediaPipe files
for 30 days. If you turn on the Formspree form, its domain is already allowed by the CSP.

## Quality

Lighthouse 13 (local production build, Vercel-like headers):

|         | Performance | Accessibility | Best practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 93–97       | 100           | 100            | 100 |
| Desktop | 99          | 100           | 100            | 100 |

## Build phases

v1 (all five phases) is on `main`. v2, **The Gesture Lab**, is being built in phases:

- [x] P1 — setup, design system, global UI (top bar, lights switch, sound toggle, dock, mobile menu, cursor), all sections static
- [ ] P2 — Lenis + GSAP reveals, pinned sections, stat count-up, journey MotionPath pulse, preloader
- [ ] P3 — 3D lab bench (lamp, mug, servo, holo-hand), interactions, scroll fly-in
- [ ] P4 — gesture mode on the bench + Web Audio sounds
- [ ] P5 — draggable notice board, mobile, performance, a11y, SEO, Vercel
