// Copies the MediaPipe WebAssembly runtime from node_modules into public/ so it is
// self-hosted (no third-party CDN) and only fetched when gesture mode is switched on.
// Runs automatically before `npm run dev` and `npm run build`.
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = join(root, 'node_modules/@mediapipe/tasks-vision/wasm');
const to = join(root, 'public/mediapipe');
mkdirSync(to, { recursive: true });

for (const file of ['vision_wasm_internal.js', 'vision_wasm_internal.wasm']) {
  const src = join(from, file);
  const dest = join(to, file);
  if (existsSync(dest) && statSync(dest).size === statSync(src).size) continue;
  copyFileSync(src, dest);
  console.log(`[mediapipe] copied ${file}`);
}
if (!existsSync(join(to, 'hand_landmarker.task'))) {
  console.warn('[mediapipe] public/mediapipe/hand_landmarker.task is missing — gesture mode will not start.');
}
