import { useEffect, useRef } from 'react';
import * as THREE from 'three';

import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import styles from './Clock.module.css';
import panoramaImage from '@/assets/images/26_images/26-11/26-11-28/bridge.webp';
import clockFont from '@/assets/fonts/26fonts/26-11-28.ttf?url';

export const assets = [panoramaImage, clockFont];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_11_28',
  fontUrl: clockFont,
};

const Clock_26_11_28 = () => {
  const time = useSmoothClock(16);

  useSuspenseFontLoader([fontConfig]);

  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animationFrame = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let material: THREE.MeshBasicMaterial | undefined;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000,
    );

    camera.position.set(0, 0, 0);

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    mount.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();

    let disposed = false;

    loader.load(panoramaImage, (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }

      texture.colorSpace = THREE.SRGBColorSpace;
      texture.mapping = THREE.EquirectangularReflectionMapping;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;

      material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
      });

      const geometry = new THREE.SphereGeometry(500, 96, 64);
      const sphere = new THREE.Mesh(geometry, material);

      scene.add(sphere);
    });

    const resize = () => {
      if (!renderer) return;

      const width = mount.clientWidth;
      const height = mount.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    // Panorama rotation: exactly one revolution at a time, alternating directions
    // Sequence: 1s pause -> 8s ease-in-out rotation (1 rev) -> 1s pause -> reverse -> repeat
    const INITIAL_PAUSE = 1.0;
    const ROTATION_DURATION = 8.0;
    const FINAL_PAUSE = 1.0;

    let phase = 'initialPause'; // 'initialPause' | 'rotating' | 'finalPause'
    let phaseElapsed = 0;
    let direction = -1; // -1 = counter-clockwise (left), 1 = clockwise (right) — START LEFT
    let rotation = 0;
    let rotationStart = 0;
    let previousTime = 0;

    const animate = (timestamp: number) => {
      animationFrame = requestAnimationFrame(animate);

      if (previousTime === 0) previousTime = timestamp;

      const delta = Math.min((timestamp - previousTime) / 1000, 0.05);
      previousTime = timestamp;

      phaseElapsed += delta;

      if (phase === 'initialPause') {
        if (phaseElapsed >= INITIAL_PAUSE) {
          phaseElapsed = 0;
          phase = 'rotating';
          rotationStart = rotation;
        }
      } else if (phase === 'rotating') {
        const t = Math.min(phaseElapsed / ROTATION_DURATION, 1);
        // Ease-in-out cubic: slow start, fast middle, slow end
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        // Complete exactly 1 full revolution (2π)
        rotation = rotationStart + direction * eased * Math.PI * 2;

        if (t >= 1) {
          // Snap exactly: completed 1 revolution
          rotation = rotationStart + direction * Math.PI * 2;
          phaseElapsed = 0;
          phase = 'finalPause';
        }
      } else if (phase === 'finalPause') {
        if (phaseElapsed >= FINAL_PAUSE) {
          phaseElapsed = 0;
          // Alternate direction for next revolution
          direction *= -1;
          phase = 'initialPause';
        }
      }

      camera.rotation.order = 'YXZ';
      camera.rotation.y = rotation;

      renderer?.render(scene, camera);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      disposed = true;

      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });

      material?.map?.dispose();
      renderer?.dispose();

      if (renderer?.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 12-hour format with leading zeros, am/pm indicator, no separators
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const period = hours >= 12 ? 'pm' : 'am';
  const hour12 = hours % 12 || 12;
  const timeString = `${String(hour12).padStart(2, '0')}${String(minutes).padStart(2, '0')}${period}`;

  return (
    <main className={styles.container}>
      <SRTime time={time} />

      <div ref={mountRef} className={styles.panorama} aria-hidden="true" />

      <div className={styles.clockOverlay} aria-hidden="true">
        <div className={styles.time}>{timeString}</div>
      </div>
    </main>
  );
};

Clock_26_11_28.displayName = 'Clock_26_11_28';

export default Clock_26_11_28;
