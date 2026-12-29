import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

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

export const assets = [d12, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11];

const DIGITS = [d12, d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11];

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
    const extraClass =
      i === 1
        ? styles.digit1
        : i === 11
          ? styles.digit11
          : i === 3
            ? styles.digit3
            : i === 9
              ? styles.digit9
              : '';
    return (
      <img
        key={i}
        src={img}
        alt=""
        className={`${styles.hourDigit} ${extraClass}`}
        style={
          { '--angle': `${i * 30}deg` } as React.CSSProperties &
            Record<string, string>
        }
      />
    );
  });

  return (
    <main className={styles.container}>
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
