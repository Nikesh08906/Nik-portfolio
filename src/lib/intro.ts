/**
 * Tiny signal shared by the preloader and the hero:
 * the preloader calls markIntroDone() as its curtain lifts; the hero plays its reveal then.
 */
let done = false;
const subscribers = new Set<() => void>();

export const isIntroDone = (): boolean => done;

export function markIntroDone(): void {
  if (done) return;
  done = true;
  subscribers.forEach((fn) => fn());
  subscribers.clear();
}

/** Run `fn` once the intro is done (immediately if it already is). Returns an unsubscribe. */
export function onIntroDone(fn: () => void): () => void {
  if (done) {
    fn();
    return () => {};
  }
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}
