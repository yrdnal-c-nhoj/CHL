import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import { useState, useEffect } from 'react';

import skyVideo from '@/assets/images/26_images/26-12/26-12-02/sky.webm';
import font from '@/assets/fonts/26fonts/26-12-02.ttf?url';

import styles from './Clock.module.css';

export const assets = [skyVideo, font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_02',
  fontUrl: font,
};

const Clock_26_12_02 = () => {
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

  const h = time.getHours();
  const m = time.getMinutes();
  const s = time.getSeconds();
  const hour12 = h % 12 || 12;
  const ap = h >= 12 ? 'PM' : 'AM';

  return (
    <main className={styles.container}>
      <video
        src={skyVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          <div>{hour12.toString().padStart(2, '0')}</div>
          <div>{m.toString().padStart(2, '0')}</div>
          <div>{s.toString().padStart(2, '0')}</div>
          <div>{ap}</div>
        </div>
      </div>
      <SRTime time={time} />
    </main>
  );
};

Clock_26_12_02.displayName = 'Clock_26_12_02';

export default Clock_26_12_02;
