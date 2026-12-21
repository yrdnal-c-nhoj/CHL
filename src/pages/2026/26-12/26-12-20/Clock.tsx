import { useEffect, useRef, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import tvVideo from '@/assets/images/26_images/26-12/26-12-20/tv.mp4';
import font from '@/assets/fonts/26fonts/26-12-20.ttf?url';
import styles from './Clock.module.css';

export const assets = [tvVideo, font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_20', fontUrl: font };

const Clock_26_12_20 = () => {
  useSuspenseFontLoader([FONT]);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const time = useClock();
  const hours = String(time.getHours() % 12 || 12).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');

  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reveal = () => {
      setVisible(true);
      setRun((r) => r + 1);
    };
    if (video.readyState >= 2) {
      reveal();
    }
    video.addEventListener('loadeddata', reveal);
    video.addEventListener('canplay', reveal);
    return () => {
      video.removeEventListener('loadeddata', reveal);
      video.removeEventListener('canplay', reveal);
    };
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    if (t < lastTimeRef.current - 1) {
      setRun((r) => r + 1);
    }
    lastTimeRef.current = t;
  };

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const video = videoRef.current;
      if (
        video &&
        video.duration &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const p = Math.min(1, Math.max(0, video.currentTime / video.duration));
        video.style.setProperty('--color-progress', p.toFixed(4));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.tvScreen}>
        <div className={styles.tvPicture}>
          <video
            ref={videoRef}
            className={styles.backgroundVideo}
            src={tvVideo}
            autoPlay={!prefersReducedMotion}
            loop
            muted
            playsInline
            aria-hidden="true"
            onTimeUpdate={handleTimeUpdate}
          />
          <div
            key={run}
            className={`${styles.digitalClock} ${visible ? styles.visible : ''}`}
            aria-hidden="true"
          >
            {hours}
            <span className={styles.colon}>:</span>
            {minutes}
          </div>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_20.displayName = 'Clock_26_12_20';

export default Clock_26_12_20;
