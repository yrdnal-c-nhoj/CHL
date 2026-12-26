import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useState, useEffect } from 'react';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-26/camera.mp4';
import font from '@/assets/fonts/26fonts/26-12-26.ttf?url';
import styles from './Clock.module.css';

export const assets = [backgroundVideo, font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_26',
  fontUrl: font,
};

const Clock_26_12_26 = () => {
  useSuspenseFontLoader([fontConfig]);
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

  const time = useSmoothClock(prefersReducedMotion ? 1000 : 16);

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <main className={styles.container}>
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Digital Clock */}
        <div className={styles.digitalClock}>{digitalTime}</div>
      </div>
    </main>
  );
};

Clock_26_12_26.displayName = 'Clock_26_12_26';

export default Clock_26_12_26;
