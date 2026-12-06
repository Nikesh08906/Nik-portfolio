# Sri Nikesh — Portfolio

An interactive developer portfolio you can (soon) control with your hands.

Built with Vite, React 18, TypeScript, Tailwind CSS, React Three Fiber, GSAP + Lenis, Framer Motion
and MediaPipe Hands (on-device only).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`, `npm run typecheck`.

## Edit the content

Everything you'd want to change — text, projects, stats, timeline, skills and links — lives in
**`src/data/content.ts`**. Search that file for `TODO` to find what still needs your details.
Links that still start with `TODO` are hidden on the site automatically.

Put your résumé at `public/resume.pdf` and project previews in `public/projects/`.

## Build phases

- [x] Phase 1 — setup, design system, navbar, all sections with static content
- [ ] Phase 2 — GSAP/Lenis scroll animations, preloader, custom cursor
- [ ] Phase 3 — 3D hero scene
- [ ] Phase 4 — gesture mode (MediaPipe)
- [ ] Phase 5 — responsive polish, performance, SEO, Vercel deploy
