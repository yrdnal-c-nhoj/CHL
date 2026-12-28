import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js';

import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';

import mobFontUrl from '@/assets/fonts/25fonts/25-07-16.ttf?url';

import styles from './Clock.module.css';

export const assets = [mobFontUrl];

const FONT_CONFIGS = [
  {
    fontFamily: 'MobiusClock_25_07_16',
    fontUrl: mobFontUrl,
  },
];

const PALETTE = {
  background: '#ff5978',
  text: '#ffffff',
};

const Clock_25_07_16: React.FC = () => {
  const time = useClock();

  useSuspenseFontLoader(FONT_CONFIGS);

  const mountRef = useRef<HTMLDivElement>(null);
  const timeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeTextureRef = useRef<THREE.CanvasTexture | null>(null);

  // Create and initialize the Three.js scene.
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let frameId = 0;
    let disposed = false;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      (mount.clientWidth || window.innerWidth) /
        (mount.clientHeight || window.innerHeight),
      0.1,
      100,
    );

    camera.position.set(0, 1.5, 5.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(
      mount.clientWidth || window.innerWidth,
      mount.clientHeight || window.innerHeight,
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    mount.appendChild(renderer.domElement);

    // Lighting.
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xff5978, 3, 10);
    fillLight.position.set(-3, -2, 3);
    scene.add(fillLight);

    // Create the time display texture.
    const timeCanvas = document.createElement('canvas');
    timeCanvas.width = 2048;
    timeCanvas.height = 512;

    const context = timeCanvas.getContext('2d');

    const timeTexture = new THREE.CanvasTexture(timeCanvas);
    timeTexture.colorSpace = THREE.SRGBColorSpace;
    timeTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    timeCanvasRef.current = timeCanvas;
    timeTextureRef.current = timeTexture;

    // Möbius strip geometry.
    const stripGeometry = new ParametricGeometry(
      (u, v, target) => {
        const angle = u * Math.PI * 2;
        const width = (v - 0.5) * 1.25;

        const radius = 1 + width * Math.cos(angle / 2);

        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        const z = width * Math.sin(angle / 2);

        target.set(x, y, z);
      },
      160,
      32,
    );

    const stripMaterial = new THREE.MeshStandardMaterial({
      map: timeTexture,
      color: 0xffffff,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.12,
    });

    const strip = new THREE.Mesh(stripGeometry, stripMaterial);

    strip.rotation.x = -0.18;
    scene.add(strip);

    // Interactive camera controls.
    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.045;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 3;
    controls.maxDistance = 9;
    controls.target.set(0, 0, 0);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Responsive renderer.
    const resizeObserver = new ResizeObserver(() => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });

    resizeObserver.observe(mount);

    // Rendering loop: animation only, never independent timekeeping.
    const animate = () => {
      if (disposed) return;

      frameId = requestAnimationFrame(animate);

      if (!reducedMotion.matches) {
        strip.rotation.y += 0.0025;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Clean up all Three.js resources.
    return () => {
      disposed = true;

      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();

      stripGeometry.dispose();
      stripMaterial.dispose();
      timeTexture.dispose();

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }

      timeCanvasRef.current = null;
      timeTextureRef.current = null;
    };
  }, []);

  // Update the texture using the shared clock.
  useEffect(() => {
    const canvas = timeCanvasRef.current;
    const texture = timeTextureRef.current;

    if (!canvas || !texture) return;

    const mount = mountRef.current;
    if (!mount) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);

    const timeString = time.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    context.save();

    context.font = `${getComputedStyle(mount)
      .getPropertyValue('--font-size')
      .trim()} MobiusClock_25_07_16`;
    context.letterSpacing = getComputedStyle(mount)
      .getPropertyValue('--letter-spacing')
      .trim();
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    context.fillStyle = PALETTE.text;

    context.shadowColor = '#ffffff';
    context.shadowBlur = 12;

    context.fillText(timeString, canvas.width / 2, canvas.height / 2);

    context.restore();

    texture.needsUpdate = true;
  }, [time]);

  return (
    <main className={styles.container}>
      <div ref={mountRef} className={styles.canvasMount} aria-hidden="true" />

      <SRTime time={time} />
    </main>
  );
};

Clock_25_07_16.displayName = 'Clock_25_07_16';

export default Clock_25_07_16;
