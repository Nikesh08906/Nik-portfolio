import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useDeviceTier } from '../hooks/useDeviceTier';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/cn';
import { onIntroDone } from '../lib/intro';

const Scene = lazy(() => import('./Scene'));

/** If WebGL fails for any reason, quietly keep the static backdrop. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const whenIdle = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 200);

/**
 * Loads the 3D scene only on capable devices, only after the intro has played and the browser is idle,
 * fades it in once its first frame is drawn, and stops rendering while the hero is off-screen.
 */
export function HeroCanvas({ onReady }: { onReady?: () => void }) {
  const tier = useDeviceTier();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);

  useEffect(() => {
    if (tier === 'none') return;
    let timer = 0;
    // wait for the hero's own entrance (≈0.9s) to finish, then for an idle moment
    const stop = onIntroDone(() => {
      timer = window.setTimeout(() => whenIdle(() => setLoad(true)), 900);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [tier]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [tier]);

  if (tier === 'none') return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}
    >
      {load && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene
              tier={tier}
              reduced={reduced}
              active={inView && pageVisible}
              onReady={() => {
                setReady(true);
                onReady?.();
              }}
            />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
