import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import clothoVideo from '@/assets/images/26_images/26-12/26-12-14/clotho.mp4';
import font from '@/assets/fonts/26fonts/26-12-14.ttf?url';
import styles from './Clock.module.css';

export const assets = [clothoVideo, font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_14', fontUrl: font };

const Clock_26_12_14 = () => {
  useSuspenseFontLoader([FONT]);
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

  const digitalTime = useMemo(
    () =>
      time.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }),
    [time],
  );

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <video
        className={styles.backgroundVideo}
        src={clothoVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>{digitalTime}</div>
      </div>
    </main>
  );
};

Clock_26_12_14.displayName = 'Clock_26_12_14';

export default Clock_26_12_14;
