import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import shagImage from '@/assets/images/26_images/26-12/26-12-17/shag.webp';
import avoImage from '@/assets/images/26_images/26-12/26-12-17/avo.webp';
import avocImage from '@/assets/images/26_images/26-12/26-12-17/avoc.webp';
import hourHandImage from '@/assets/images/26_images/26-12/26-12-17/hour.webp';
import minuteHandImage from '@/assets/images/26_images/26-12/26-12-17/minute.webp';
import styles from './Clock.module.css';

export const assets = [
  shagImage,
  avoImage,
  avocImage,
  hourHandImage,
  minuteHandImage,
];

const Clock_26_12_17 = () => {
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

  const { hourAngle, minuteAngle, avoAngle } = useMemo(() => {
    const ms = time.getMilliseconds();
    const seconds = time.getSeconds() + ms / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;
    return {
      hourAngle: hours * 30,
      minuteAngle: minutes * 6,
      avoAngle: seconds * 6,
    };
  }, [time]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div
        className={styles.backgroundImage}
        aria-hidden="true"
        style={
          { '--background-image': `url(${shagImage})` } as React.CSSProperties
        }
      />
      <div
        className={styles.tileLayer}
        aria-hidden="true"
        style={{ '--tile-image': `url(${avocImage})` } as React.CSSProperties}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          <img
            src={hourHandImage}
            alt=""
            aria-hidden="true"
            className={`${styles.hand} ${styles.hourHand}`}
            style={{ '--angle': `${hourAngle}deg` } as React.CSSProperties}
          />
          <img
            src={minuteHandImage}
            alt=""
            aria-hidden="true"
            className={`${styles.hand} ${styles.minuteHand}`}
            style={{ '--angle': `${minuteAngle}deg` } as React.CSSProperties}
          />
        </div>
      </div>
      <img
        src={avoImage}
        alt=""
        aria-hidden="true"
        className={styles.overlayImage}
        style={{
          transform: `rotate(${prefersReducedMotion ? 0 : avoAngle}deg)`,
        }}
      />
    </main>
  );
};

Clock_26_12_17.displayName = 'Clock_26_12_17';

export default Clock_26_12_17;
