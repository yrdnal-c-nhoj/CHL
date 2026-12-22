import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import titanImage from '@/assets/images/26_images/26-12/26-12-23/titan.webp';
import titan2Image from '@/assets/images/26_images/26-12/26-12-23/titan2.webp';
import styles from './Clock.module.css';

export const assets = [titanImage, titan2Image];

const Clock_26_12_23 = () => {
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
    <main
      className={styles.container}
      style={
        {
          '--background-image': `url(${titanImage})`,
        } as React.CSSProperties & Record<string, string>
      }
    >
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div
          className={styles.titan2}
          style={
            {
              '--titan2-image': `url(${titan2Image})`,
              '--titan2-size': '30vmin',
              '--titan2-opacity': '0.6',
            } as React.CSSProperties & Record<string, string>
          }
        />
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          <div
            className={`${styles.hand} ${styles.hourHand}`}
            style={
              { '--angle': `${hourAngle}deg` } as React.CSSProperties &
                Record<string, string>
            }
          />
          <div
            className={`${styles.hand} ${styles.minuteHand}`}
            style={
              { '--angle': `${minuteAngle}deg` } as React.CSSProperties &
                Record<string, string>
            }
          />
          <div
            className={`${styles.hand} ${styles.secondHand}`}
            style={
              { '--angle': `${secondAngle}deg` } as React.CSSProperties &
                Record<string, string>
            }
          />
          <div className={styles.centerPin} />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_23.displayName = 'Clock_26_12_23';

export default Clock_26_12_23;
