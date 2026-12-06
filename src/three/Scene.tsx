import { PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { MathUtils } from 'three';
import type { DeviceTier } from '../hooks/useDeviceTier';
import { Effects } from './effects';
import { HeroObject } from './HeroObject';
import { Particles } from './Particles';
import { pointer, trackMouse } from './pointer';

/** Gentle camera parallax that follows the pointer. */
function Rig() {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const cam = state.camera;
    cam.position.x = MathUtils.damp(cam.position.x, pointer.x * 0.35, 2, dt);
    cam.position.y = MathUtils.damp(cam.position.y, pointer.y * 0.25, 2, dt);
    cam.lookAt(0, 0, 0);
  });
  return null;
}

interface Props {
  tier: Exclude<DeviceTier, 'none'>;
  reduced: boolean;
  /** false while the hero is off-screen or the tab is hidden: rendering stops completely. */
  active: boolean;
  onReady: () => void;
}

/** The hero's WebGL scene. Lazy-loaded, so three.js never blocks the first paint. */
export default function Scene({ tier, reduced, active, onReady }: Props) {
  const high = tier === 'high';
  const [maxDpr, setMaxDpr] = useState(high ? 2 : 1.25);
  useEffect(() => trackMouse(), []);

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 7], fov: 40, near: 0.1, far: 40 }}
      gl={{ antialias: !high, alpha: false, powerPreference: 'high-performance', stencil: false }}
      onCreated={() => requestAnimationFrame(() => requestAnimationFrame(onReady))}
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    >
      <color attach="background" args={['#05060a']} />
      <PerformanceMonitor onDecline={() => setMaxDpr(1)} />
      <Rig />
      <HeroObject reduced={reduced} hdr={high} />
      <Particles count={high ? 1600 : 600} reduced={reduced} />
      {high && <Effects />}
    </Canvas>
  );
}
