import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';
import { useState, useEffect } from 'react';

import font from '@/assets/fonts/26fonts/26-12-18.ttf?url';
import styles from './Clock.module.css';

export const assets = [font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_18', fontUrl: font };

const Clock_26_12_18 = () => {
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

  const meridiem = time.getHours() < 12 ? 'A.M.' : 'P.M.';
  const hours = String(time.getHours() % 12 || 12);
  const minutes = String(time.getMinutes()).padStart(2, '0');

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {hours}:{minutes}
          <span className={styles.digitalClock}>{meridiem}</span>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_18.displayName = 'Clock_26_12_18';

export default Clock_26_12_18;
