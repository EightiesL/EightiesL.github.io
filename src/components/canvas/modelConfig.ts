/**
 * Scroll-to-pose configuration for the 3D background model.
 *
 * Each section of the about-me page maps to a distinct model state.
 * scrollProgress (0–1) across the whole page determines which pose is active
 * and how strongly (0–1 crossfade weight via triangular distribution).
 */

export interface ModelPose {
  id: string;
  label: string;
  /** scrollProgress where this pose begins fading in (0–1) */
  start: number;
  /** scrollProgress where this pose finishes fading out (0–1) */
  end: number;
  /** scrollProgress where this pose is at full strength (0–1) */
  center: number;
  /** Target 3D transform when fully active */
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  opacity: number;
}

export const MODEL_POSES: ModelPose[] = [
  // Hero / Intro — floating low-poly cube that slowly rotates
  {
    id: 'cube',
    label: 'Intro',
    start: 0.00,
    end: 0.20,
    center: 0.10,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1.2, 1.2, 1.2],
    opacity: 1,
  },
  // Who I am / Faith & studies — open book, minimalist geometric form
  {
    id: 'book',
    label: 'Faith',
    start: 0.20,
    end: 0.40,
    center: 0.30,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    opacity: 1,
  },
  // How I work — three connected nodes (vision / AI room / iterate)
  {
    id: 'nodes',
    label: 'Process',
    start: 0.40,
    end: 0.60,
    center: 0.50,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    opacity: 1,
  },
  // Discord Automator — stylised game controller / desktop window
  {
    id: 'controller',
    label: 'Build',
    start: 0.60,
    end: 0.80,
    center: 0.70,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    opacity: 1,
  },
  // Goal — Healthcare PM — cross / heart / pulse-line form
  {
    id: 'cross',
    label: 'Goal',
    start: 0.80,
    end: 1.00,
    center: 0.90,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    opacity: 1,
  },
];

/**
 * Returns a 0–1 crossfade weight for a pose at the given scroll progress.
 * Triangular distribution peaking at the pose's center, smoothed for organic feel.
 */
export function getPoseProgress(scrollProgress: number, pose: ModelPose): number {
  if (scrollProgress <= pose.start || scrollProgress >= pose.end) return 0;
  const range = pose.end - pose.start;
  const normalized = (scrollProgress - pose.start) / range;
  const centerNorm = (pose.center - pose.start) / range;
  let t: number;
  if (normalized <= centerNorm) {
    t = centerNorm > 0 ? normalized / centerNorm : 1;
  } else {
    t = 1 - centerNorm > 0 ? (1 - normalized) / (1 - centerNorm) : 0;
  }
  t = Math.min(Math.max(t, 0), 1);
  // Smoothstep for organic easing
  return t * t * (3 - 2 * t);
}

/** Returns the pose that is most active at the given scroll progress, or null. */
export function getActivePose(scrollProgress: number): ModelPose | null {
  for (const pose of MODEL_POSES) {
    if (scrollProgress > pose.start && scrollProgress < pose.end) return pose;
  }
  return null;
}