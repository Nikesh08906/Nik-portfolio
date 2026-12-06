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

| Gesture | Action |
| --- | --- |
| Open palm | Moves the hand cursor and the 3D orb |
| Pinch (thumb + index) | Clicks whatever is under the cursor |
| Swipe up / down | Next / previous section |
| `Esc` or **Stop** | Turns it off and releases the camera |

All video is processed in the browser by MediaPipe. The WebAssembly runtime and the hand model are
served from this site (`public/mediapipe/`), so frames never leave the device. Nothing gesture-related
loads until the button is pressed. Phones, browsers without camera access, denied permission and
missing cameras all fall back to normal mouse, touch and keyboard with a short explanation.

- Gesture logic lives in `src/gestures/gestureClassifier.ts`; its tests are in `gestureClassifier.test.ts`.
- `scripts/copy-mediapipe.mjs` copies the WebAssembly runtime out of `node_modules` before `dev` and `build`.
- 3D quality can be forced for testing with `?3d=high`, `?3d=low` or `?3d=off`.

## Edit the content

Everything you'd want to change — text, projects, stats, timeline, skills and links — lives in
**`src/data/content.ts`**. Search that file for `TODO` to find what still needs your details.
Links that still start with `TODO` are hidden on the site automatically.

Put your résumé at `public/resume.pdf` and project previews in `public/projects/`.

## Build phases

- [x] Phase 1 — setup, design system, navbar, all sections with static content
- [x] Phase 2 — GSAP/Lenis scroll animations, preloader, custom cursor
- [x] Phase 3 — 3D hero scene
- [x] Phase 4 — gesture mode (MediaPipe)
- [ ] Phase 5 — responsive polish, performance, SEO, Vercel deploy
