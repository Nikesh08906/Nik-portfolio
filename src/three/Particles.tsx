import { PointMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { Color, MathUtils, type Points } from 'three';
import { seededRandom } from '../lib/random';
import { pointer } from './pointer';

/** A deep field of dust particles in a spherical shell, drifting slowly with pointer parallax. */
export function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<Points>(null);

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const dim = new Color('#5b6272');
    const accent = new Color('#3ce8ff').multiplyScalar(0.9);
    const random = seededRandom(2026);
    for (let i = 0; i < count; i++) {
      // uniform direction, radius biased outward
      const u = random() * 2 - 1;
      const phi = random() * Math.PI * 2;
      const r = 3 + Math.pow(random(), 0.6) * 9;
      const s = Math.sqrt(1 - u * u);
      positions.set([r * s * Math.cos(phi), r * u * 0.7, r * s * Math.sin(phi) - 2], i * 3);
      (random() < 0.14 ? accent : dim).toArray(colors, i * 3);
    }
    return [positions, colors];
  }, [count]);

  useFrame((_, delta) => {
    const p = ref.current!;
    const dt = Math.min(delta, 0.05);
    if (!reduced) p.rotation.y += dt * 0.015;
    p.position.x = MathUtils.damp(p.position.x, -pointer.x * 0.35, 2, dt);
    p.position.y = MathUtils.damp(p.position.y, -pointer.y * 0.2, 2, dt);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <PointMaterial vertexColors size={0.045} sizeAttenuation transparent depthWrite={false} opacity={0.9} />
    </points>
  );
}
