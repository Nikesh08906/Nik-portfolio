import { useSyncExternalStore } from 'react';
import { storage } from './storage';

/**
 * Global lab state: the lights (power switch) and sound (off by default).
 * Both are remembered between visits. Components read it with `useLab()`.
 */
export interface LabState {
  lightsOn: boolean;
  soundOn: boolean;
}

const LIGHTS_KEY = 'lab:lights';
const SOUND_KEY = 'lab:sound';
const THEME_COLOR = { off: '#05070c', on: '#eef1f6' };

let state: LabState = {
  lightsOn: storage.get(LIGHTS_KEY) === 'on',
  soundOn: storage.get(SOUND_KEY) === 'on',
};
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

/** Reflects the lights on <html> (CSS tokens switch on data-lights) and in the browser's theme colour. */
function applyLights(on: boolean) {
  const root = document.documentElement;
  root.dataset.lights = on ? 'on' : 'off';
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', on ? THEME_COLOR.on : THEME_COLOR.off);
}

/** Call once before the first render, so a remembered "lights on" never flashes dark. */
export const applyStoredLights = (): void => applyLights(state.lightsOn);

let switching = 0;
export function setLights(on: boolean): void {
  if (on === state.lightsOn) return;
  const root = document.documentElement;
  // a short, class-scoped colour cross-fade (no transition on normal hovers)
  root.classList.add('lights-switching');
  window.clearTimeout(switching);
  switching = window.setTimeout(() => root.classList.remove('lights-switching'), 500);
  applyLights(on);
  state = { ...state, lightsOn: on };
  storage.set(LIGHTS_KEY, on ? 'on' : 'off');
  emit();
}

export function setSound(on: boolean): void {
  if (on === state.soundOn) return;
  state = { ...state, soundOn: on };
  storage.set(SOUND_KEY, on ? 'on' : 'off');
  emit();
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const snapshot = () => state;

export const useLab = (): LabState => useSyncExternalStore(subscribe, snapshot, snapshot);
