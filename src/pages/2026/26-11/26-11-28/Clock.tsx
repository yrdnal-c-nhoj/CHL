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

    // Panorama rotation: continuous spin in one direction (left/counter-clockwise)
    // One complete revolution every 20 seconds
    const ROTATION_PERIOD = 20.0; // seconds per full revolution
    let rotation = 0;
    let previousTime = 0;

    const animate = (timestamp: number) => {
      animationFrame = requestAnimationFrame(animate);

      if (previousTime === 0) previousTime = timestamp;

      const delta = Math.min((timestamp - previousTime) / 1000, 0.05);
      previousTime = timestamp;

      // Continuous rotation: 360° per ROTATION_PERIOD seconds
      const rotationSpeed = (Math.PI * 2) / ROTATION_PERIOD;
      rotation += rotationSpeed * delta;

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
