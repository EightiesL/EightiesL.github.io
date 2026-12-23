/**
 * Scene3D — scroll-driven Three.js background scene.
 *
 * Renders five procedural model groups (no external GLB required) that
 * crossfade and transform softly as the user scrolls through the page.
 * Respects prefers-reduced-motion, caps pixel ratio on mobile, disables
 * antialiasing below 1024px, and fails gracefully if WebGL is unavailable.
 */

import * as THREE from 'three';
import { useEffect, useRef } from 'react';
import { MODEL_POSES, getPoseProgress } from './modelConfig';

interface Scene3DProps {
  scrollProgress: number;
  reducedMotion: boolean;
}

type ModelId = 'cube' | 'book' | 'nodes' | 'controller' | 'cross';

const MODEL_IDS: ModelId[] = ['cube', 'book', 'nodes', 'controller', 'cross'];

/** Create all procedural model groups and add them to the scene. */
function createModels(scene: THREE.Scene): Record<ModelId, THREE.Group> {
  const groups: Record<ModelId, THREE.Group> = {} as Record<ModelId, THREE.Group>;

  // Shared materials — keep the palette monochrome with one Action Blue accent
  const wireframeMat = new THREE.MeshBasicMaterial({
    color: 0x0066cc,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.15,
    roughness: 0.45,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x0066cc,
    metalness: 0.35,
    roughness: 0.35,
  });
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0x0066cc,
    transparent: true,
    opacity: 0.45,
  });

  /** Helper: hide a mesh initially (opacity 0) so it fades in via scroll. */
  const hideMesh = (child: THREE.Object3D) => {
    if (child instanceof THREE.Mesh) {
      child.material.opacity = 0;
      child.material.transparent = true;
      // Cast materials to any for traverse safety — StandardMaterial has opacity
      (child.material as unknown as { opacity: number; transparent: boolean }).opacity = 0;
      (child.material as unknown as { transparent: boolean }).transparent = true;
    }
  };

  // ------------------------------------------------------------------
  // 1. Cube — Hero / Intro (floating low-poly cube, slow rotation)
  // ------------------------------------------------------------------
  const cubeGroup = new THREE.Group();
  const cubeWire = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), wireframeMat);
  const cubeSolid = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), accentMat);
  cubeSolid.scale.setScalar(0.85);
  cubeGroup.add(cubeWire, cubeSolid);
  cubeGroup.position.set(0, 0, 0);
  cubeGroup.scale.setScalar(0.5);
  cubeGroup.traverse(hideMesh);
  scene.add(cubeGroup);
  groups.cube = cubeGroup;

  // ------------------------------------------------------------------
  // 2. Book — Who I am / Faith & studies (open book, two angled planes)
  // ------------------------------------------------------------------
  const bookGroup = new THREE.Group();
  const leftPage = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), solidMat);
  leftPage.position.set(-0.84, 0, 0);
  leftPage.rotation.y = Math.PI * 0.32;
  const rightPage = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), solidMat);
  rightPage.position.set(0.84, 0, 0);
  rightPage.rotation.y = Math.PI * -0.32;
  bookGroup.add(leftPage, rightPage);
  bookGroup.position.set(0, 0, 0);
  bookGroup.scale.setScalar(0.5);
  bookGroup.traverse(hideMesh);
  scene.add(bookGroup);
  groups.book = bookGroup;

  // ------------------------------------------------------------------
  // 3. Nodes — How I work (three connected nodes + thin lines)
  // ------------------------------------------------------------------
  const nodesGroup = new THREE.Group();
  const nodePositions: [number, number, number][] = [
    [-1, 0.55, 0],
    [1, 0.55, 0],
    [0, -0.65, 0],
  ];
  const nodeMeshes: THREE.Mesh[] = [];
  nodePositions.forEach((pos, i) => {
    const isCenter = i === 1;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(i === 2 ? 0.16 : 0.18, 16, 16),
      isCenter ? accentMat : solidMat
    );
    node.position.set(...pos);
    node.userData = { baseScale: 1, pulseOffset: i * 0.7 };
    nodesGroup.add(node);
    nodeMeshes.push(node);
  });
  // Connecting thin lines between all three nodes
  const connections = [
    [0, 1],
    [1, 2],
    [2, 0],
  ];
  connections.forEach(([a, b]) => {
    const start = new THREE.Vector3(...nodePositions[a]);
    const end = new THREE.Vector3(...nodePositions[b]);
    const length = start.distanceTo(end);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, length, 6), lineMat);
    line.position.copy(start).lerp(end, 0.5);
    line.lookAt(end);
    line.rotateX(Math.PI / 2);
    nodesGroup.add(line);
  });
  nodesGroup.position.set(0, 0, 0);
  nodesGroup.scale.setScalar(0.5);
  nodesGroup.traverse(hideMesh);
  scene.add(nodesGroup);
  groups.nodes = nodesGroup;

  // ------------------------------------------------------------------
  // 4. Controller — Discord Automator (stylised desktop / controller)
  // ------------------------------------------------------------------
  const controllerGroup = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 0.28), accentMat);
  controllerGroup.add(body);
  // Face buttons (diamond layout)
  const btnMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [
    [-0.42, 0.22, 0.15],
    [0.42, 0.22, 0.15],
    [-0.42, -0.22, 0.15],
    [0.42, -0.22, 0.15],
  ].forEach((pos) => {
    const [x, y, z] = pos;
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 16), btnMat);
    btn.position.set(x, y, z);
    btn.rotation.x = Math.PI / 2;
    controllerGroup.add(btn);
  });
  // Joysticks
  [
    [-0.58, -0.38, 0.16],
    [0.58, 0.38, 0.16],
  ].forEach((pos) => {
    const [x, y, z] = pos;
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.14, 16), wireframeMat);
    stick.position.set(x, y, z);
    controllerGroup.add(stick);
  });
  // D-pad hint
  const dpad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.02), wireframeMat);
  dpad.position.set(-0.58, 0.38, 0.15);
  controllerGroup.add(dpad);
  controllerGroup.position.set(0, 0, 0);
  controllerGroup.scale.setScalar(0.5);
  controllerGroup.traverse(hideMesh);
  scene.add(controllerGroup);
  groups.controller = controllerGroup;

  // ------------------------------------------------------------------
  // 5. Cross — Goal / Healthcare PM (cross + pulse line)
  // ------------------------------------------------------------------
  const crossGroup = new THREE.Group();
  const crossMat = new THREE.MeshStandardMaterial({
    color: 0x0066cc,
    metalness: 0.25,
    roughness: 0.4,
  });
  const vertical = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 0.2), crossMat);
  const horizontal = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 0.2), crossMat);
  crossGroup.add(vertical, horizontal);
  // Pulse line crossing horizontally
  const pulsePts = [
    new THREE.Vector3(-1.3, 0, 0),
    new THREE.Vector3(-0.55, 0.25, 0),
    new THREE.Vector3(0, -0.25, 0),
    new THREE.Vector3(0.55, 0.25, 0),
    new THREE.Vector3(1.3, 0, 0),
  ];
  const pulseGeo = new THREE.BufferGeometry().setFromPoints(pulsePts);
  const pulseLine = new THREE.Line(pulseGeo, new THREE.MeshBasicMaterial({ color: 0x0066cc }));
  crossGroup.add(pulseLine);
  crossGroup.position.set(0, 0, 0);
  crossGroup.scale.setScalar(0.5);
  crossGroup.traverse(hideMesh);
  scene.add(crossGroup);
  groups.cross = crossGroup;

  return groups;
}

export default function Scene3D({ scrollProgress, reducedMotion }: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const scrollRef = useRef(scrollProgress);

  // Keep latest scroll progress in a ref so the effect doesn't re-run per frame
  scrollRef.current = scrollProgress;

  // Three.js object refs (assigned in setup effect)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const groupsRef = useRef<Record<ModelId, THREE.Group> | null>(null);
  // Lerped state per model group
  const stateRef = useRef<
    Record<ModelId, { opacity: number; scale: number; rotationY: number }>
  >({
    cube: { opacity: 0, scale: 0.5, rotationY: 0 },
    book: { opacity: 0, scale: 0.5, rotationY: 0 },
    nodes: { opacity: 0, scale: 0.5, rotationY: 0 },
    controller: { opacity: 0, scale: 0.5, rotationY: 0 },
    cross: { opacity: 0, scale: 0.5, rotationY: 0 },
  });

  // ------------------------------------------------------------------
  // Setup: WebGL availability check + scene init
  // ------------------------------------------------------------------
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Graceful fallback: if WebGL is unavailable, hide the canvas entirely
    // so the HTML content remains readable on top.
    let webglAvailable = false;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
      webglAvailable = !!gl;
    } catch {
      webglAvailable = false;
    }
    if (!webglAvailable) {
      container.style.display = 'none';
      return;
    }

    // Scene
    const scene = new THREE.Scene();
    scene.background = null; // transparent — HTML shows through

    // Camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 5.5);
    camera.lookAt(0, 0, 0);

    // Renderer — performance-conscious defaults
    const isLowRes = window.innerWidth < 1024;
    const isMobile = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({
      antialias: !isLowRes,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    const dpr = isMobile ? Math.min(window.devicePixelRatio, 1.5) : Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lights — soft, neutral, single accent
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
    keyLight.position.set(5, 10, 7);
    scene.add(keyLight);

    const accentLight = new THREE.DirectionalLight(0x0066cc, 0.25);
    accentLight.position.set(-5, -5, -5);
    scene.add(accentLight);

    // Build models
    const groups = createModels(scene);

    // Store refs
    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    groupsRef.current = groups;

    // ------------------------------------------------------------------
    // Animation loop — lerp model states toward scroll-driven targets
    // ------------------------------------------------------------------
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const now = performance.now() * 0.001;
      timeRef.current = now;

      const progress = scrollRef.current;
      const groups = groupsRef.current!;
      const state = stateRef.current;

      // Compute target opacity for each model from scroll progress
      for (const id of MODEL_IDS) {
        const pose = MODEL_POSES.find((p) => p.id === id)!;
        const targetOpacity = getPoseProgress(progress, pose);
        const s = state[id];

        // Soft lerp (ease-out) toward target — never jerky
        s.opacity += (targetOpacity - s.opacity) * 0.09;
        s.scale += ((targetOpacity > 0.03 ? 1 : 0.5) - s.scale) * 0.09;

        // Apply scale + opacity to the whole group
        const group = groups[id];
        group.scale.setScalar(s.scale);
        group.traverse((child: THREE.Object3D) => {
          if (child instanceof THREE.Mesh) {
            const m = child.material as unknown as { opacity: number; transparent?: boolean };
            m.opacity = s.opacity;
            m.transparent = s.opacity < 0.99;
          }
        });

        // Continuous micro-motion for the currently active pose (organic, not static)
        if (s.opacity > 0.08 && !reducedMotion) {
          const t = now;
          if (id === 'cube') {
            group.rotation.y += 0.008;
            group.rotation.x = Math.sin(t * 0.4) * 0.15;
            group.rotation.z = Math.cos(t * 0.3) * 0.08;
          } else if (id === 'book') {
            group.rotation.y = Math.sin(t * 0.7) * 0.08;
            group.position.y = Math.sin(t * 0.5) * 0.02;
          } else if (id === 'nodes') {
            // Gentle pulse on the center node
            const centerNode = (group.children[1] as THREE.Mesh) || group.children[0];
            if (centerNode instanceof THREE.Mesh) {
              const offset = (centerNode.userData as { pulseOffset?: number }).pulseOffset ?? 0;
              const pulse = 1 + Math.sin(t * 2.2 + offset) * 0.06;
              centerNode.scale.setScalar(pulse);
            }
            group.rotation.y = Math.sin(t * 0.4) * 0.05;
          } else if (id === 'controller') {
            group.rotation.y = Math.sin(t * 0.5) * 0.08;
            group.rotation.x = Math.cos(t * 0.4) * 0.04;
          } else if (id === 'cross') {
            group.rotation.y += 0.004;
            group.position.y = Math.sin(t * 0.6) * 0.015;
          }
        }
      }

      rendererRef.current!.render(sceneRef.current!, cameraRef.current!);
    };

    timeRef.current = performance.now() * 0.001;
    rafRef.current = requestAnimationFrame(animate);

    // Resize handler
    const onResize = () => {
      if (!container || !camera || !renderer) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      // Remove canvas from DOM but keep the container so layout doesn't shift
      const canvas = renderer.domElement;
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
    // Intentionally empty deps: setup runs once; scrollProgress read via ref
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="canvas-wrapper"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    />
  );
}