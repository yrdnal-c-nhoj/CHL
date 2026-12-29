import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-29/server.mp4';
import d12 from '@/assets/images/26_images/26-12/26-12-29/12.webp';
import d1 from '@/assets/images/26_images/26-12/26-12-29/1.webp';
import d2 from '@/assets/images/26_images/26-12/26-12-29/2.webp';
import d3 from '@/assets/images/26_images/26-12/26-12-29/3.webp';
import d4 from '@/assets/images/26_images/26-12/26-12-29/4.webp';
import d5 from '@/assets/images/26_images/26-12/26-12-29/5.webp';
import d6 from '@/assets/images/26_images/26-12/26-12-29/6.webp';
import d7 from '@/assets/images/26_images/26-12/26-12-29/7.webp';
import d8 from '@/assets/images/26_images/26-12/26-12-29/8.webp';
import d9 from '@/assets/images/26_images/26-12/26-12-29/9.webp';
import d10 from '@/assets/images/26_images/26-12/26-12-29/10.webp';
import d11 from '@/assets/images/26_images/26-12/26-12-29/11.webp';

import styles from './Clock.module.css';

export const assets = [
  backgroundVideo,
  d12,
  d1,
  d2,
  d3,
  d4,
  d5,
  d6,
  d7,
  d8,
  d9,
  d10,
  d11,
];

const DIGITS = [d12, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11];

const RADIUS_VMIN = 38;
const CENTER_VMIN = 49.5;

const DIGIT_SIZES: Record<number, number> = {
  0: 25,
  1: 30,
  2: 15,
  3: 25,
  4: 15,
  5: 15,
  6: 25,
  7: 15,
  8: 15,
  9: 25,
  10: 15,
  11: 30,
};

const Clock_26_12_29 = () => {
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

  const hourLabels = DIGITS.map((img, i) => {
    const angleDeg = i * 30;
    const rad = (angleDeg * Math.PI) / 180;
    const digitSize = DIGIT_SIZES[i] ?? 15;
    const x = CENTER_VMIN + RADIUS_VMIN * Math.sin(rad) - digitSize / 2;
    const y = CENTER_VMIN - RADIUS_VMIN * Math.cos(rad) - digitSize / 2;
    return (
      <img
        key={i}
        src={img}
        alt=""
        className={styles.hourDigit}
        style={{
          left: `${x}vmin`,
          top: `${y}vmin`,
          width: `${digitSize}vmin`,
          height: `${digitSize}vmin`,
        }}
      />
    );
  });

  return (
    <main className={styles.container}>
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
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          {hourLabels}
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

Clock_26_12_29.displayName = 'Clock_26_12_29';

export default Clock_26_12_29;
