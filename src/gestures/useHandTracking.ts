import { useEffect, useRef, type RefObject } from 'react';
import type { HandLandmarker } from '@mediapipe/tasks-vision';
import type { Landmark } from './gestureClassifier';

interface Handlers {
  /** Camera is live and the model is loaded. */
  onReady: () => void;
  /** Landmarks of the first detected hand (or null), with a performance.now() timestamp. */
  onResult: (landmarks: Landmark[] | null, time: number) => void;
  /** Anything went wrong; the message is safe to show to the visitor. */
  onError: (message: string) => void;
}

const BASE = `${import.meta.env.BASE_URL}mediapipe`;
/** ~30 detections per second is plenty for a cursor and keeps laptops cool. */
const MIN_INTERVAL_MS = 30;

const TELEMETRY_HOST = 'https://odml.pa.googleapis.com/';
let telemetryBlocked = false;

/**
 * MediaPipe Tasks reports usage statistics to Google about once a minute, with no option to turn
 * it off. This site promises that nothing leaves the device, so those requests are answered locally
 * and never sent (the Content-Security-Policy would block them anyway, but noisily).
 */
function blockMediaPipeTelemetry() {
  if (telemetryBlocked) return;
  telemetryBlocked = true;
  const fetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    return url.startsWith(TELEMETRY_HOST)
      ? Promise.resolve(new Response(null, { status: 204 }))
      : fetch(input, init);
  };
}

/** Loads MediaPipe only now (dynamic import), self-hosted, GPU first with a CPU fallback. */
async function createLandmarker(): Promise<HandLandmarker> {
  blockMediaPipeTelemetry();
  const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision');
  const fileset = await FilesetResolver.forVisionTasks(BASE);
  const make = (delegate: 'GPU' | 'CPU') =>
    HandLandmarker.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: `${BASE}/hand_landmarker.task`, delegate },
      runningMode: 'VIDEO',
      numHands: 1,
      minHandDetectionConfidence: 0.6,
      minHandPresenceConfidence: 0.6,
      minTrackingConfidence: 0.5,
    });
  try {
    return await make('GPU');
  } catch {
    return await make('CPU');
  }
}

/** DOM side effects kept outside the hook body (the video element belongs to the caller). */
const attach = (el: HTMLVideoElement, stream: MediaStream) => {
  el.srcObject = stream;
  return el.play();
};
const detach = (el: HTMLVideoElement) => {
  el.srcObject = null;
};

/** Human-readable reason for a camera or model failure. */
export function describeError(err: unknown): string {
  const name = (err as { name?: string } | null)?.name;
  switch (name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Camera access was blocked, so gesture mode is off. Mouse, touch and keyboard still work.';
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'No camera was found. Gesture mode needs a webcam.';
    case 'NotSupportedError':
      return 'This browser can’t share its camera with the page. Mouse and keyboard still work.';
    case 'NotReadableError':
    case 'AbortError':
      return 'Your camera seems to be in use by another app. Close it and try again.';
    default:
      return 'Hand tracking couldn’t start in this browser. Mouse and keyboard still work.';
  }
}

/**
 * Opens the webcam, runs MediaPipe Hands on every new frame and reports landmarks.
 * Everything runs locally: frames never leave the device.
 * Cleans up fully (camera light off, model freed) when the component unmounts.
 */
export function useHandTracking(video: RefObject<HTMLVideoElement | null>, handlers: Handlers): void {
  const h = useRef(handlers);
  useEffect(() => {
    h.current = handlers;
  });

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;
    let landmarker: HandLandmarker | null = null;
    let raf = 0;
    let vfc = 0;
    const el = video.current;

    (async () => {
      try {
        if (!el) throw new Error('no video element');
        // Start downloading the model while the permission prompt is open.
        const model = createLandmarker();
        model.catch(() => {});

        const camera = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30 },
          },
        });
        // unmounted while the permission prompt was open: release the camera straight away
        if (cancelled) {
          camera.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = camera;
        await attach(el, stream);

        const instance = await model;
        if (cancelled) {
          instance.close();
          return;
        }
        landmarker = instance;
        h.current.onReady();

        let lastVideoTime = -1;
        let lastRun = 0;
        const tick = () => {
          if (cancelled || !landmarker) return;
          const now = performance.now();
          if (el.readyState >= 2 && el.currentTime !== lastVideoTime && now - lastRun >= MIN_INTERVAL_MS) {
            lastVideoTime = el.currentTime;
            lastRun = now;
            const result = landmarker.detectForVideo(el, now);
            h.current.onResult(result.landmarks[0] ?? null, now);
          }
          schedule();
        };
        const schedule = () => {
          if ('requestVideoFrameCallback' in el) vfc = el.requestVideoFrameCallback(tick);
          else raf = requestAnimationFrame(tick);
        };
        schedule();
      } catch (err) {
        if (!cancelled) h.current.onError(describeError(err));
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (vfc && el && 'cancelVideoFrameCallback' in el) el.cancelVideoFrameCallback(vfc);
      stream?.getTracks().forEach((t) => t.stop());
      if (el) detach(el);
      landmarker?.close();
    };
  }, [video]);
}
