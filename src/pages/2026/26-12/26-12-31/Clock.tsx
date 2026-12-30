import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import outletImage from '@/assets/images/26_images/26-12/26-12-31/outlet.webp';
import backgroundVideo from '@/assets/images/26_images/26-12/26-12-31/plasma.mp4';
import hourHandImage from '@/assets/images/26_images/26-12/26-12-31/hour.webp';
import minuteHandImage from '@/assets/images/26_images/26-12/26-12-31/minute.webp';
import secondHandImage from '@/assets/images/26_images/26-12/26-12-31/second.webp';

import styles from './Clock.module.css';

export const assets = [
  outletImage,
  hourHandImage,
  minuteHandImage,
  secondHandImage,
  backgroundVideo,
];

const Clock_26_12_31 = () => {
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
        { '--background-image': `url(${outletImage})` } as React.CSSProperties &
          Record<string, string>
      }
    >
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <SRTime time={time} />
      <div className={styles.backgroundImage} aria-hidden="true" />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          <img
            src={hourHandImage}
            alt=""
            className={`${styles.hand} ${styles.hourHand}`}
            style={
              { '--angle': `${hourAngle}deg` } as React.CSSProperties &
                Record<string, string>
            }
          />
          <img
            src={minuteHandImage}
            alt=""
            className={`${styles.hand} ${styles.minuteHand}`}
            style={
              { '--angle': `${minuteAngle}deg` } as React.CSSProperties &
                Record<string, string>
            }
          />
          <img
            src={secondHandImage}
            alt=""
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

Clock_26_12_31.displayName = 'Clock_26_12_31';

export default Clock_26_12_31;
