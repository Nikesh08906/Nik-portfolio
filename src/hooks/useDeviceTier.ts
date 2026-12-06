import { useState } from 'react';

/**
 * How much 3D this device should get:
 * - 'high': full scene with Bloom
 * - 'low':  lighter scene, fewer particles, no post-processing
 * - 'none': no WebGL at all; the static CSS backdrop is shown (phones, Save-Data, no WebGL,
 *           or WebGL drawn in software without a GPU)
 * Override for testing with ?3d=high | ?3d=low | ?3d=off
 */
export type DeviceTier = 'high' | 'low' | 'none';

type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

type WebGLSupport = 'gpu' | 'software' | 'none';

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|software|softpipe|basic render/i;

/**
 * Whether WebGL is available, and whether a GPU actually draws it. Software rendering
 * (no GPU, a blocklisted driver, headless browsers) runs shaders on the CPU and would
 * stall the page, so it gets the static backdrop.
 */
function webGLSupport(): WebGLSupport {
  try {
    const canvas = document.createElement('canvas');
    const strict = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    const gl = strict ?? canvas.getContext('webgl');
    if (!gl) return 'none';
    // Chrome masks RENDERER ("WebKit WebGL"); the debug extension gives the real driver name.
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(gl.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !strict || SOFTWARE_RENDERER.test(renderer) ? 'software' : 'gpu';
  } catch {
    return 'none';
  }
}

function detect(): DeviceTier {
  if (typeof window === 'undefined') return 'none';
  const override = new URLSearchParams(location.search).get('3d');
  if (override === 'off') return 'none';
  if (override === 'high' || override === 'low') return webGLSupport() !== 'none' ? override : 'none';

  const nav = navigator as NavigatorHints;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const phone = coarse && Math.min(screen.width, screen.height) < 768;
  if (nav.connection?.saveData || phone || webGLSupport() !== 'gpu') return 'none';

  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  if (coarse || cores <= 4 || memory <= 4) return 'low';
  return 'high';
}

/** Detected once per mount; it doesn't change during a visit. */
export function useDeviceTier(): DeviceTier {
  const [tier] = useState(detect);
  return tier;
}
