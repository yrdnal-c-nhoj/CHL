import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import font from '@/assets/fonts/26fonts/26-12-09.ttf?url';

import styles from './Clock.module.css';

export const assets = [font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_09',
  fontUrl: font,
};

const Clock_26_12_09 = () => {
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

  const { hourAngle, minuteAngle } = useMemo(() => {
    const ms = time.getMilliseconds();
    const seconds = time.getSeconds() + ms / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;
    return {
      hourAngle: hours * 30,
      minuteAngle: minutes * 6,
    };
  }, [time]);

  // Generate 60 tick marks (1-60) at 6-degree intervals
  const ticks = Array.from({ length: 60 }, (_, i) => i + 1);
  const activeSecond = time.getSeconds() || 60;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          {/* Tick marks with numbers 1-60 */}
          {ticks.map((num) => (
            <div
              key={num}
              className={styles.tick}
              style={
                {
                  '--angle': `${num * 6}deg`,
                } as React.CSSProperties & Record<string, string>
              }
            >
              <span
                className={`${styles.tickNumber} ${num === activeSecond ? styles.activeSecond : ''}`}
              >
                {num.toString().padStart(2, '0')}
              </span>
            </div>
          ))}

          <div
            className={`${styles.hand} ${styles.hourHand}`}
            style={
              {
                '--angle': `${hourAngle}deg`,
              } as React.CSSProperties & Record<string, string>
            }
          />
          <div
            className={`${styles.hand} ${styles.minuteHand}`}
            style={
              {
                '--angle': `${minuteAngle}deg`,
              } as React.CSSProperties & Record<string, string>
            }
          />
          <div className={styles.centerPin} />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_09.displayName = 'Clock_26_12_09';

export default Clock_26_12_09;
