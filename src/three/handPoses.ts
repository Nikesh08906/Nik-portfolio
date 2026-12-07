/**
 * Hand poses in MediaPipe's 21-landmark layout (0 = wrist, 4/8/12/16/20 = finger tips).
 * Units: the wrist → middle-knuckle distance is 1; x to the right, y UP, z toward the viewer.
 * The static bench drawing uses OPEN today; the 3D holo-hand (Phase 3) blends between poses,
 * and in gesture mode (Phase 4) live webcam landmarks replace them, in the same layout.
 */
export type Vec3 = readonly [number, number, number];
export type HandPose = readonly Vec3[];

/** A relaxed open right hand, palm toward the viewer, fingers slightly spread. */
export const OPEN: HandPose = [
  [0, 0, 0], // wrist
  [-0.36, 0.26, 0.05], // thumb
  [-0.63, 0.5, 0.08],
  [-0.83, 0.72, 0.1],
  [-0.99, 0.92, 0.1],
  [-0.32, 0.95, 0], // index
  [-0.41, 1.36, 0],
  [-0.46, 1.61, 0],
  [-0.5, 1.84, 0],
  [-0.05, 1, 0], // middle
  [-0.06, 1.46, 0],
  [-0.07, 1.74, 0],
  [-0.08, 1.99, 0],
  [0.2, 0.93, 0], // ring
  [0.27, 1.34, 0],
  [0.31, 1.59, 0],
  [0.34, 1.81, 0],
  [0.42, 0.8, 0], // pinky
  [0.55, 1.1, 0],
  [0.63, 1.3, 0],
  [0.7, 1.48, 0],
];
