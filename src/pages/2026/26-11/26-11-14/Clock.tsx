import { useEffect, useRef, useState } from 'react';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';

import backgroundVideo from '@/assets/images/26_images/26-11/26-11-14/collapse.webm';
import clockFont from '@/assets/fonts/26fonts/26-11-14-subset.ttf?url';

import styles from './Clock.module.css';

export const assets = [backgroundVideo, clockFont];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_11_14',
  fontUrl: clockFont,
};

const TILE_WIDTH = 200;
const TILE_HEIGHT = 300;
const GRID_SCALE = 2;
const MAX_CANVAS_DIMENSION = 8192;
const TILES_PER_FRAME = 3;

type TilePosition = {
  x: number;
  y: number;
};

const generateTilePositions = (
  gridWidth: number,
  gridHeight: number,
): TilePosition[] => {
  const cols = Math.ceil(gridWidth / TILE_WIDTH);
  const rows = Math.ceil(gridHeight / TILE_HEIGHT);
  const totalTiles = cols * rows;

  const positions: TilePosition[] = [];
  const visited = new Set<string>();

  let row = Math.floor((gridHeight - TILE_HEIGHT) / 2 / TILE_HEIGHT);
  let col = Math.floor((gridWidth - TILE_WIDTH) / 2 / TILE_WIDTH);

  let step = 1;
  let direction = 0;

  const addPosition = (r: number, c: number) => {
    const key = `${r},${c}`;

    if (visited.has(key) || r < 0 || r >= rows || c < 0 || c >= cols) {
      return;
    }

    visited.add(key);

    positions.push({
      x: c * TILE_WIDTH,
      y: r * TILE_HEIGHT,
    });
  };

  addPosition(row, col);

  while (positions.length < totalTiles) {
    for (let i = 0; i < 2; i++) {
      for (let s = 0; s < step; s++) {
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

        addPosition(row, col);

        if (positions.length >= totalTiles) break;
      }

      if (positions.length >= totalTiles) break;

      direction = (direction + 1) % 4;
    }

    step++;
  }

  return positions;
};

const Clock_26_11_14 = () => {
  const time = useSmoothClock(16);

  useSuspenseFontLoader([fontConfig]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    );

    let animationFrame = 0;
    let active = false;
    let visibleTileCount = 0;

    let gridWidth = 0;
    let gridHeight = 0;

    let tilePositions: TilePosition[] = [];

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const maxSize = MAX_CANVAS_DIMENSION / dpr;

      gridWidth = Math.min(rect.width * GRID_SCALE, maxSize);
      gridHeight = Math.min(rect.height * GRID_SCALE, maxSize);

      canvas.width = Math.round(gridWidth * dpr);
      canvas.height = Math.round(gridHeight * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvas.style.width = `${gridWidth}px`;
      canvas.style.height = `${gridHeight}px`;
      canvas.style.left = `${(rect.width - gridWidth) / 2}px`;
      canvas.style.top = `${(rect.height - gridHeight) / 2}px`;

      tilePositions = generateTilePositions(gridWidth, gridHeight);

      visibleTileCount = 0;
    };

    const draw = () => {
      if (!active) return;

      if (
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        gridWidth > 0 &&
        gridHeight > 0
      ) {
        const videoAspect = video.videoWidth / video.videoHeight;
        const tileAspect = TILE_WIDTH / TILE_HEIGHT;

        let sx = 0;
        let sy = 0;
        let sw = video.videoWidth;
        let sh = video.videoHeight;

        // Center-crop video to match individual tiles.
        if (videoAspect > tileAspect) {
          sw = video.videoHeight * tileAspect;
          sx = (video.videoWidth - sw) / 2;
        } else {
          sh = video.videoWidth / tileAspect;
          sy = (video.videoHeight - sh) / 2;
        }

        visibleTileCount = Math.min(
          visibleTileCount + TILES_PER_FRAME,
          tilePositions.length,
        );

        ctx.clearRect(0, 0, gridWidth, gridHeight);

        for (let i = 0; i < visibleTileCount; i++) {
          const tile = tilePositions[i];

          if (!tile) continue;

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
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const stop = () => {
      active = false;

      cancelAnimationFrame(animationFrame);
      animationFrame = 0;

      video.pause();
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
      visibleTileCount = 0;

      video.muted = true;
      video.playsInline = true;

      try {
        await video.play();

        if (active) {
          // Draw the first frame before revealing the canvas.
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

          const firstTiles = Math.min(TILES_PER_FRAME, tilePositions.length);

          for (let i = 0; i < firstTiles; i++) {
            const tile = tilePositions[i];
            if (!tile) continue;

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

          visibleTileCount = firstTiles;

          setCanvasReady(true);

          animationFrame = requestAnimationFrame(draw);
        }
      } catch {
        active = false;
      }
    };

    const handleMotionChange = () => {
      if (motionPreference.matches) {
        stop();
        setCanvasReady(false);
      } else {
        start();
      }
    };

    const handleVideoReady = () => {
      start();
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();

      if (active) {
        // Restart the reveal using the new canvas dimensions.
        visibleTileCount = 0;
      }
    });

    resizeObserver.observe(canvas);

    video.addEventListener('loadeddata', handleVideoReady);
    video.addEventListener('canplay', handleVideoReady);

    motionPreference.addEventListener('change', handleMotionChange);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      start();
    }

    return () => {
      stop();

      video.removeEventListener('loadeddata', handleVideoReady);
      video.removeEventListener('canplay', handleVideoReady);

      motionPreference.removeEventListener('change', handleMotionChange);

      resizeObserver.disconnect();
    };
  }, []);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');
  const milliseconds = String(time.getMilliseconds()).padStart(3, '0');

  return (
    <main className={styles.container}>
      <video
        ref={videoRef}
        src={backgroundVideo}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={styles.videoSource}
      />

      <canvas
        ref={canvasRef}
        className={`${styles.tileLayer} ${canvasReady ? styles.visible : ''}`}
        aria-hidden="true"
      />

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
