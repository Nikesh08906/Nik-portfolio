import { lazy, Suspense, useCallback, useState, type ReactNode } from 'react';
import { useToast } from '../components/toast-context';
import { GestureContext, type GestureStatus } from './gesture-context';

const GestureOverlay = lazy(() => import('./GestureOverlay'));

function detectSupport(): boolean {
  if (typeof window === 'undefined') return false;
  const phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 768;
  return !phone && window.isSecureContext && !!navigator.mediaDevices?.getUserMedia;
}

/**
 * Owns gesture mode. Nothing camera- or MediaPipe-related loads until `start()` is called,
 * and every failure (no camera, permission denied, unsupported browser) falls back to
 * normal mouse / touch / keyboard with a short explanation.
 */
export function GestureProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const [supported] = useState(detectSupport);
  const [status, setStatus] = useState<GestureStatus>('off');

  const start = useCallback(() => {
    if (!supported) {
      toast('Gesture mode needs a laptop or desktop browser with a webcam.');
      return;
    }
    setStatus((s) => (s === 'off' ? 'starting' : s));
  }, [supported, toast]);

  const stop = useCallback(() => {
    setStatus((s) => {
      if (s !== 'off') toast('Gesture mode off. The camera is closed.');
      return 'off';
    });
  }, [toast]);

  const onReady = useCallback(() => {
    setStatus('on');
    toast('Gesture mode on. Show an open palm to the camera.');
  }, [toast]);

  const onFail = useCallback(
    (message: string) => {
      setStatus('off');
      toast(message);
    },
    [toast],
  );

  return (
    <GestureContext.Provider value={{ status, supported, start, stop }}>
      {children}
      {status !== 'off' && (
        <Suspense fallback={null}>
          <GestureOverlay onReady={onReady} onFail={onFail} onStop={stop} />
        </Suspense>
      )}
    </GestureContext.Provider>
  );
}
