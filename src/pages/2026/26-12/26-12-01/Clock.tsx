import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import bg from '@/assets/images/26_images/26-12/26-12-01/eye.webp';
import hal from '@/assets/images/26_images/26-12/26-12-01/hal.webp';

export const assets = [bg, hal];

import styles from './Clock.module.css';

const Clock_26_12_01 = () => {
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

  const { hourAngle, minuteAngle, secondAngle } = useMemo(() => {
    const ms = time.getMilliseconds();

    const seconds = time.getSeconds() + ms / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;

    return {
      hourAngle: hours * 30,
      minuteAngle: minutes * 6,
      secondAngle: seconds * 6,
    };
  }, [time]);

  return (
    <main className={styles.container}>
      {/* Background grid pattern (HAL) */}
      <div
        className={styles.backgroundGrid}
        style={
          { '--grid-image': `url(${hal})` } as React.CSSProperties &
            Record<string, string>
        }
      />

      {/* Background image */}
      <div
        className={styles.background}
        style={
          { '--bg-image': `url(${bg})` } as React.CSSProperties &
            Record<string, string>
        }
      />

      {/* Analog clock */}
      <div className={styles.clockFace}>
        {/* Hour hand */}
        <div
          className={`${styles.hand} ${styles.hourHand}`}
          style={
            {
              '--angle': `${hourAngle}deg`,
            } as React.CSSProperties & Record<string, string>
          }
        />

        {/* Minute hand */}
        <div
          className={`${styles.hand} ${styles.minuteHand}`}
          style={
            {
              '--angle': `${minuteAngle}deg`,
            } as React.CSSProperties & Record<string, string>
          }
        />

        {/* Second hand */}
        <div
          className={`${styles.hand} ${styles.secondHand}`}
          style={
            {
              '--angle': `${secondAngle}deg`,
            } as React.CSSProperties & Record<string, string>
          }
        />
      </div>

      <SRTime time={time} />
    </main>
  );
};

Clock_26_12_01.displayName = 'Clock_26_12_01';

export default Clock_26_12_01;
