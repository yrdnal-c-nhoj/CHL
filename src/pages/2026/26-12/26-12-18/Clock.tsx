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

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const digits = digitalTime.replace(/\D/g, '');
  const meridiem = time.getHours() < 12 ? 'A.M.' : 'P.M.';

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {digits.slice(0, 2)}:{digits.slice(2)}
          <span className={styles.digitalClock}>{meridiem}</span>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_18.displayName = 'Clock_26_12_18';

export default Clock_26_12_18;
