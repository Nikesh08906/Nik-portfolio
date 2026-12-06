import { PointMaterial } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { Color, IcosahedronGeometry, MathUtils, type Group, type Mesh } from 'three';
import { pointer } from './pointer';

const { damp } = MathUtils;

/**
 * With Bloom, accent colours are pushed above 1.0 so only they cross the Bloom threshold.
 * Without Bloom (low tier) they stay in normal range, otherwise they would clip to white.
 */
function palette(hdr: boolean) {
  return {
    hot: new Color('#3ce8ff').multiplyScalar(hdr ? 2.2 : 1),
    warm: new Color('#3ce8ff').multiplyScalar(hdr ? 1.2 : 0.8),
    core: new Color(hdr ? '#6eefff' : '#3ce8ff').multiplyScalar(hdr ? 2.6 : 1),
  };
}

/**
 * The hero "orb": a wireframe icosahedron whose vertices are glowing landmark points,
 * a bright core, a faint outer shell and an orbit ring. It leans toward the pointer.
 */
export function HeroObject({ reduced, hdr }: { reduced: boolean; hdr: boolean }) {
  const { hot: HOT, warm: WARM, core: CORE } = useMemo(() => palette(hdr), [hdr]);
  const group = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const core = useRef<Mesh>(null);
  const { viewport } = useThree();

  const geometry = useMemo(() => new IcosahedronGeometry(1.25, 1), []);
  // Unique vertex positions, used as the "landmark" points.
  const landmarks = useMemo(() => {
    const pos = geometry.getAttribute('position');
    const seen = new Set<string>();
    const out: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const v = [pos.getX(i), pos.getY(i), pos.getZ(i)];
      const key = v.map((n) => n.toFixed(3)).join(',');
      if (!seen.has(key)) {
        seen.add(key);
        out.push(...v);
      }
    }
    return new Float32Array(out);
  }, [geometry]);

  // Sit to the right of the headline on wide screens, centre on narrow ones.
  const baseX = viewport.width > 7 ? viewport.width * 0.2 : viewport.width > 4.5 ? viewport.width * 0.18 : 0;
  const scale = viewport.width > 7 ? 0.86 : 0.72;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const g = group.current!;
    g.rotation.y = damp(g.rotation.y, pointer.x * 0.6, 3.5, dt);
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.45, 3.5, dt);
    g.position.x = damp(g.position.x, baseX + pointer.x * 0.25, 2.5, dt);
    g.position.y = damp(g.position.y, pointer.y * 0.18, 2.5, dt);

    if (reduced) return;
    inner.current!.rotation.y += dt * 0.22;
    inner.current!.rotation.x += dt * 0.07;
    shell.current!.rotation.y -= dt * 0.06;
    shell.current!.rotation.z += dt * 0.03;
    ring.current!.rotation.z += dt * 0.35;
    const breathe = 1 + Math.sin(t * 1.3) * 0.06;
    core.current!.scale.setScalar(breathe);
  });

  return (
    <group ref={group} position={[baseX, 0, 0]} scale={scale}>
      <group ref={inner}>
        <mesh geometry={geometry}>
          <meshBasicMaterial color={WARM} wireframe transparent opacity={0.55} toneMapped={false} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[landmarks, 3]} />
          </bufferGeometry>
          <PointMaterial
            color={HOT}
            size={0.075}
            sizeAttenuation
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </points>
      </group>

      <mesh ref={core}>
        <sphereGeometry args={[0.17, 32, 32]} />
        <meshBasicMaterial color={CORE} toneMapped={false} />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.95, 2]} />
        <meshBasicMaterial color="#8a90a0" wireframe transparent opacity={0.05} />
      </mesh>

      <mesh ref={ring} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.75, 0.006, 8, 160]} />
        <meshBasicMaterial color={WARM} transparent opacity={0.6} toneMapped={false} />
      </mesh>
    </group>
  );
}
