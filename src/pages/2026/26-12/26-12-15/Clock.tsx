import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import fornaxImage from '@/assets/images/26_images/26-12/26-12-13/Fornax-A-galaxy-4096-awarded-scaled.webp';
import styles from './Clock.module.css';

export const assets = [fornaxImage];

const Clock_26_12_13 = () => {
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

  const { hourAngle, minuteAngle, secondAngle, backgroundAngle } =
    useMemo(() => {
      const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
      const minutes = time.getMinutes() + seconds / 60;
      const hours = (time.getHours() % 12) + minutes / 60;
      return {
        hourAngle: hours * 30,
        minuteAngle: minutes * 6,
        secondAngle: seconds * 6,
        backgroundAngle: seconds * 6,
      };
    }, [time]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <img
        src={fornaxImage}
        alt=""
        aria-hidden="true"
        className={styles.backgroundImage}
        style={
          {
            transform: `translate(-50%, -50%) rotate(${prefersReducedMotion ? 0 : backgroundAngle}deg)`,
          } as React.CSSProperties
        }
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          <div
            className={`${styles.hand} ${styles.hourHand}`}
            style={{ '--angle': `${hourAngle}deg` } as React.CSSProperties}
          />
          <div
            className={`${styles.hand} ${styles.minuteHand}`}
            style={{ '--angle': `${minuteAngle}deg` } as React.CSSProperties}
          />
          <div
            className={`${styles.hand} ${styles.secondHand}`}
            style={{ '--angle': `${secondAngle}deg` } as React.CSSProperties}
          />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_13.displayName = 'Clock_26_12_13';

export default Clock_26_12_13;
