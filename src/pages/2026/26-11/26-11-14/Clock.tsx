import { useEffect, useRef } from 'react';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';

import backgroundVideo from '@/assets/images/26_images/26-11/26-11-14/collapse.webm';
import clockFont from '@/assets/fonts/26fonts/26-11-14-subset.ttf?url';

const backgroundVideoUrl: string = backgroundVideo;
const clockFontUrl: string = clockFont;

import styles from './Clock.module.css';

export const assets = [backgroundVideoUrl, clockFontUrl];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_11_14',
  fontUrl: clockFontUrl,
};

const TILE_WIDTH = 200;
const TILE_HEIGHT = 300;
const GRID_SCALE = 2;
const MAX_CANVAS_DIMENSION = 8192;

type TilePosition = {
  x: number;
  y: number;
};

/**
 * Generate a center-out spiral covering the entire extended grid.
 * The order is retained, but all tiles are rendered simultaneously.
 */
const generateTilePositions = (
  width: number,
  height: number,
): TilePosition[] => {
  const cols = Math.ceil(width / TILE_WIDTH);
  const rows = Math.ceil(height / TILE_HEIGHT);

  const positions: TilePosition[] = [];
  const visited = new Set<string>();

  let row = Math.floor(rows / 2);
  let col = Math.floor(cols / 2);

  let step = 1;
  let direction = 0;

  const add = (r: number, c: number) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;

    const key = `${r},${c}`;

    if (visited.has(key)) return;

    visited.add(key);

    positions.push({
      x: c * TILE_WIDTH,
      y: r * TILE_HEIGHT,
    });
  };

  add(row, col);

  while (positions.length < rows * cols) {
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < step; j++) {
        switch (direction) {
          case 0:
            col++;
            break;
          case 1:
            row++;
            break;
          case 2:
            col--;
            break;
          default:
            row--;
            break;
        }

        add(row, col);
      }

      direction = (direction + 1) % 4;
    }

    step++;
  }

  return positions;
};

const Clock_26_11_14 = () => {
  const time = useSmoothClock(16);

  useSuspenseFontLoader([fontConfig]);

  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!container || !video || !canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    let active = false;
    let frameId = 0;
    let ready = false;

    let gridWidth = 0;
    let gridHeight = 0;

    let positions: TilePosition[] = [];

    /**
     * Resize using the container dimensions, never the canvas dimensions.
     */
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const maxCSSDimension = MAX_CANVAS_DIMENSION / dpr;

      gridWidth = Math.min(rect.width * GRID_SCALE, maxCSSDimension);

      gridHeight = Math.min(rect.height * GRID_SCALE, maxCSSDimension);

      canvas.width = Math.round(gridWidth * dpr);
      canvas.height = Math.round(gridHeight * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvas.style.width = `${gridWidth}px`;
      canvas.style.height = `${gridHeight}px`;

      canvas.style.left = `${(rect.width - gridWidth) / 2}px`;
      canvas.style.top = `${(rect.height - gridHeight) / 2}px`;

      positions = generateTilePositions(gridWidth, gridHeight);
    };

    /**
     * Calculate the centered video crop once per video dimension.
     */
    const getVideoCrop = () => {
      const videoAspect = video.videoWidth / video.videoHeight;
      const tileAspect = TILE_WIDTH / TILE_HEIGHT;

      let sx = 0;
      let sy = 0;
      let sw = video.videoWidth;
      let sh = video.videoHeight;

      if (videoAspect > tileAspect) {
        sw = video.videoHeight * tileAspect;
        sx = (video.videoWidth - sw) / 2;
      } else {
        sh = video.videoWidth / tileAspect;
        sy = (video.videoHeight - sh) / 2;
      }

      return { sx, sy, sw, sh };
    };

    /**
     * Draw the SAME video frame into EVERY tile.
     * No progressive reveal and no separate video instances.
     */
    const render = () => {
      if (!active) return;

      if (
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        video.videoWidth > 0 &&
        video.videoHeight > 0
      ) {
        const { sx, sy, sw, sh } = getVideoCrop();

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, gridWidth, gridHeight);

        for (const tile of positions) {
          ctx.drawImage(
            video,
            sx,
            sy,
            sw,
            sh,
            tile.x,
            tile.y,
            TILE_WIDTH,
            TILE_HEIGHT,
          );
        }

        // Reveal only after the entire grid has been drawn.
        if (!ready) {
          ready = true;
          canvas.classList.add(styles.visible as string);
        }
      }

      frameId = requestAnimationFrame(render);
    };

    const stop = () => {
      active = false;

      cancelAnimationFrame(frameId);
      frameId = 0;

      video.pause();

      canvas.classList.remove(styles.visible as string);
      ready = false;
    };

    const start = async () => {
      if (active || motionPreference.matches) return;

      if (
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
        !video.videoWidth ||
        !video.videoHeight
      ) {
        return;
      }

      active = true;

      video.muted = true;
      video.playsInline = true;

      try {
        await video.play();

        if (!active) return;

        // First complete grid render happens before visibility.
        render();
      } catch {
        active = false;
      }
    };

    const handleVideoReady = () => {
      start();
    };

    const handleMotionChange = () => {
      if (motionPreference.matches) {
        stop();
      } else {
        start();
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    video.addEventListener('loadeddata', handleVideoReady);
    video.addEventListener('canplay', handleVideoReady);

    motionPreference.addEventListener('change', handleMotionChange);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      start();
    }

    return () => {
      stop();

      resizeObserver.disconnect();

      video.removeEventListener('loadeddata', handleVideoReady);
      video.removeEventListener('canplay', handleVideoReady);

      motionPreference.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');
  const milliseconds = String(time.getMilliseconds()).padStart(3, '0');

  return (
    <main ref={containerRef} className={styles.container}>
      <video
        ref={videoRef}
        src={backgroundVideoUrl}
        className={styles.videoSource}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <canvas ref={canvasRef} className={styles.tileLayer} aria-hidden="true" />

      <SRTime time={time} />

      <div className={styles.content} aria-hidden="true">
        {hours}
        {minutes}
        {seconds}
        {milliseconds}
      </div>
    </main>
  );
};

Clock_26_11_14.displayName = 'Clock_26_11_14';

export default Clock_26_11_14;
