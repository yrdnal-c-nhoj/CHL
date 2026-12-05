import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useState, useEffect } from 'react';

import digit0 from '@/assets/images/26_images/26-12/26-12-05/0.jpg';
import digit1 from '@/assets/images/26_images/26-12/26-12-05/1.jpg';
import digit2 from '@/assets/images/26_images/26-12/26-12-05/2.jpg';
import digit3 from '@/assets/images/26_images/26-12/26-12-05/3.jpg';
import digit4 from '@/assets/images/26_images/26-12/26-12-05/4.jpg';
import digit5 from '@/assets/images/26_images/26-12/26-12-05/5.jpg';
import digit6 from '@/assets/images/26_images/26-12/26-12-05/6.jpg';
import digit7 from '@/assets/images/26_images/26-12/26-12-05/7.jpg';
import digit8 from '@/assets/images/26_images/26-12/26-12-05/8.jpg';
import digit9 from '@/assets/images/26_images/26-12/26-12-05/9.jpg';
import earthVideo from '@/assets/images/26_images/26-12/26-12-05/earth.webm';

export const assets = [
  digit0,
  digit1,
  digit2,
  digit3,
  digit4,
  digit5,
  digit6,
  digit7,
  digit8,
  digit9,
  earthVideo,
];

import styles from './Clock.module.css';

const digitImages = [
  digit0,
  digit1,
  digit2,
  digit3,
  digit4,
  digit5,
  digit6,
  digit7,
  digit8,
  digit9,
];

const Clock_26_12_05 = () => {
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

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hoursDigits = [Math.floor(hours / 10), hours % 10];
  const minutesDigits = [Math.floor(minutes / 10), minutes % 10];
  const secondsDigits = [Math.floor(seconds / 10), seconds % 10];

  return (
    <main className={styles.container}>
      <video
        className={styles.backgroundVideo}
        src={earthVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {/* Hours column */}
          <div className={styles.timeColumn}>
            {hoursDigits.map((digit, index) => (
              <img
                key={`h${index}`}
                className={styles.digitImage}
                src={digitImages[digit]}
                alt={String(digit)}
                draggable={false}
              />
            ))}
          </div>
          {/* Minutes column */}
          <div className={styles.timeColumn}>
            {minutesDigits.map((digit, index) => (
              <img
                key={`m${index}`}
                className={styles.digitImage}
                src={digitImages[digit]}
                alt={String(digit)}
                draggable={false}
              />
            ))}
          </div>
          {/* Seconds column */}
          <div className={styles.timeColumn}>
            {secondsDigits.map((digit, index) => (
              <img
                key={`s${index}`}
                className={styles.digitImage}
                src={digitImages[digit]}
                alt={String(digit)}
                draggable={false}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_05.displayName = 'Clock_26_12_05';

export default Clock_26_12_05;
