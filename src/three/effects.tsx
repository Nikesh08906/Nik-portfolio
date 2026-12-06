import { Bloom, EffectComposer } from '@react-three/postprocessing';

/** Bloom only picks up the HDR (>1.0) accent colours, so the glow stays on the orb, not the page. */
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={1.15} luminanceThreshold={0.9} luminanceSmoothing={0.15} radius={0.72} />
    </EffectComposer>
  );
}
