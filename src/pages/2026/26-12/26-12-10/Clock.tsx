import { useEffect, useRef, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';

import curtainVideo from '@/assets/images/26_images/26-12/26-12-10/curtain.mp4';
import glitterImage from '@/assets/images/26_images/26-12/26-12-10/glitter.webp';
import font_26_12_10 from '@/assets/fonts/26fonts/26-12-10.ttf?url';
import styles from './Clock.module.css';

export const assets = [curtainVideo, glitterImage, font_26_12_10];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_10',
  fontUrl: font_26_12_10,
};

const Clock_26_12_10 = () => {
  useSuspenseFontLoader([fontConfig]);
  const time = useClock();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  }, [prefersReducedMotion]);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');

  return (
    <main
      className={styles.container}
      style={
        { '--glitter-image': `url(${glitterImage})` } as React.CSSProperties
      }
    >
      <SRTime time={time} />
      <video
        ref={videoRef}
        src={curtainVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          <span className={styles.digit}>{hours.charAt(0)}</span>
          <span className={styles.digit}>{hours.charAt(1)}</span>
          <span className={styles.digit}>{minutes.charAt(0)}</span>
          <span className={styles.digit}>{minutes.charAt(1)}</span>
          <span className={styles.digit}>{seconds.charAt(0)}</span>
          <span className={styles.digit}>{seconds.charAt(1)}</span>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_10.displayName = 'Clock_26_12_10';

export default Clock_26_12_10;
