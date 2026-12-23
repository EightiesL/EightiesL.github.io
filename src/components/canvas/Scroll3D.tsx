/**
 * Scroll3D — scroll progress tracker that drives the 3D background scene.
 *
 * Computes scrollProgress (0–1) from the page's scroll position using
 * requestAnimationFrame for smooth, jitter-free readings. Passes the value
 * down to Scene3D, which crossfades between model poses accordingly.
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import Scene3D from './Scene3D';

export default function Scroll3D() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rafRef = useRef<number | null>(null);

  // Hooks must be called at the top level — move useCallback up here.
  const update = useCallback(() => {
    const docHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = docHeight - viewportHeight;
    const p = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    setScrollProgress(p);
    rafRef.current = requestAnimationFrame(update);
  }, []);

  // Detect reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Track scroll progress with rAF for smooth, jitter-free updates
  useEffect(() => {
    update();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [update]);

  return (
    <div className="canvas-container">
      <Scene3D scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
    </div>
  );
}