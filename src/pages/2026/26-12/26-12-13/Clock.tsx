import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useClock, useSmoothClock } from '@/utils/hooks';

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

  const smoothTime = useSmoothClock(prefersReducedMotion ? 1000 : 16);
  const tickTime = useClock();

  const cycleSecond = smoothTime.getSeconds() % 2;
  const backgroundSmoothPhase = cycleSecond === 1;

  const smoothSecond =
    smoothTime.getSeconds() + smoothTime.getMilliseconds() / 1000;
  const tickSecond = tickTime.getSeconds();

  const { hourAngle, minuteAngle, secondAngle } = useMemo(() => {
    const minuteSource = backgroundSmoothPhase ? smoothTime : tickTime;
    const seconds =
      minuteSource.getSeconds() +
      (backgroundSmoothPhase ? minuteSource.getMilliseconds() / 1000 : 0);
    const minutes = minuteSource.getMinutes() + seconds / 60;
    const hours = (minuteSource.getHours() % 12) + minutes / 60;
    const handSeconds = backgroundSmoothPhase ? tickSecond : smoothSecond;
    return {
      hourAngle: hours * 30,
      minuteAngle: minutes * 6,
      secondAngle: handSeconds * 6,
    };
  }, [smoothTime, tickTime, backgroundSmoothPhase, smoothSecond, tickSecond]);

  const backgroundAngle = -(backgroundSmoothPhase
    ? smoothSecond * 6
    : tickSecond * 6);

  return (
    <main className={styles.container}>
      <SRTime time={smoothTime} />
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
        </div>
      </div>
    </main>
  );
};

Clock_26_12_13.displayName = 'Clock_26_12_13';

export default Clock_26_12_13;
