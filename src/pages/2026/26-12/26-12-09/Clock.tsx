import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import { useEffect, useState } from 'react';

import font from '@/assets/fonts/26fonts/26-12-09.ttf?url';

import styles from './Clock.module.css';

export const assets = [font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_09',
  fontUrl: font,
};

const getSweepColor = (number: number, position: number) => {
  const lowerIndex = Math.floor(position);
  const fraction = position - lowerIndex;
  const lowerNumber = lowerIndex === 0 ? 60 : lowerIndex;
  const upperNumber = lowerNumber === 60 ? 1 : lowerNumber + 1;
  const redIntensity =
    number === lowerNumber
      ? 1 - fraction
      : number === upperNumber
        ? fraction
        : 0;
  const channel = Math.round(255 - 204 * redIntensity);

  return `rgb(255, ${channel}, ${channel})`;
};

const Clock_26_12_09 = () => {
  useSuspenseFontLoader([fontConfig]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const time = useSmoothClock(prefersReducedMotion ? 1000 : 16);

  // Generate 60 tick marks (1-60) at 6-degree intervals
  const ticks = Array.from({ length: 60 }, (_, i) => i + 1);
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i + 1);
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const secondPosition = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutePosition =
    time.getMinutes() + time.getSeconds() / 60 + time.getMilliseconds() / 60000;
  const hourPosition =
    (time.getHours() % 12) + time.getMinutes() / 60 + time.getSeconds() / 3600;
  const activeHour = Math.round(hourPosition) % 12 || 12;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          {/* Tick marks with numbers 1-60 */}
          {ticks.map((num) => {
            const color = getSweepColor(num, secondPosition);

            return (
              <div
                key={num}
                className={styles.tick}
                style={
                  {
                    '--angle': `${num * 6}deg`,
                  } as React.CSSProperties & Record<string, string>
                }
              >
                <span className={styles.tickNumber} style={{ color }}>
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {minuteTicks.map((num) => {
            const color = getSweepColor(num, minutePosition);

            return (
              <div
                key={num}
                className={styles.minuteTick}
                style={
                  {
                    '--angle': `${num * 6}deg`,
                  } as React.CSSProperties & Record<string, string>
                }
              >
                <span className={styles.minuteNumber} style={{ color }}>
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {hours.map((hour) => (
            <div
              key={hour}
              className={styles.hourTick}
              style={
                {
                  '--angle': `${hour * 30}deg`,
                } as React.CSSProperties & Record<string, string>
              }
            >
              <span
                className={`${styles.hourNumber} ${hour === activeHour ? styles.activeHour : ''}`}
              >
                {hour.toString().padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_09.displayName = 'Clock_26_12_09';

export default Clock_26_12_09;
