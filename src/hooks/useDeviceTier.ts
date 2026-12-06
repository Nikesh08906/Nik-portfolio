import { useState } from 'react';

/**
 * How much 3D this device should get:
 * - 'high': full scene with Bloom
 * - 'low':  lighter scene, fewer particles, no post-processing
 * - 'none': no WebGL at all; the static CSS backdrop is shown (phones, Save-Data, no WebGL)
 * Override for testing with ?3d=high | ?3d=low | ?3d=off
 */
export type DeviceTier = 'high' | 'low' | 'none';

type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function detect(): DeviceTier {
  if (typeof window === 'undefined') return 'none';
  const override = new URLSearchParams(location.search).get('3d');
  if (override === 'off') return 'none';
  if (override === 'high' || override === 'low') return hasWebGL() ? override : 'none';

  const nav = navigator as NavigatorHints;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const phone = coarse && Math.min(screen.width, screen.height) < 768;
  if (nav.connection?.saveData || phone || !hasWebGL()) return 'none';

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
