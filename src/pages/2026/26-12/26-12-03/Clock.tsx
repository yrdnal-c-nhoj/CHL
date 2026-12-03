import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useEffect, useState } from 'react';

import saphVideo from '@/assets/images/26_images/26-12/26-12-03/saph.mp4';
import hourHandImg from '@/assets/images/26_images/26-12/26-12-03/hour.webp';
import minuteHandImg from '@/assets/images/26_images/26-12/26-12-03/minute.webp';
import secondHandImg from '@/assets/images/26_images/26-12/26-12-03/second.webp';

export const assets = [saphVideo, hourHandImg, minuteHandImg, secondHandImg];

import styles from './Clock.module.css';

const minuteMarks = Array.from({ length: 60 }, (_, index) => index);
const hourMarks = Array.from({ length: 12 }, (_, index) => index);

const Clock_26_12_03 = () => {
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
  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const hands = [
    { className: styles.hourHand, angle: hours * 30, img: hourHandImg },
    { className: styles.minuteHand, angle: minutes * 6, img: minuteHandImg },
    { className: styles.secondHand, angle: seconds * 6, img: secondHandImg },
  ];

  return (
    <main className={styles.container}>
      <video
        className={styles.backgroundVideo}
        src={saphVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      <SRTime time={time} />
      <div className={styles.clockFace} aria-hidden="true">
        {minuteMarks.map((mark) => (
          <span
            key={mark}
            className={`${styles.tick} ${mark % 5 === 0 ? styles.hourTick : ''}`}
            style={{ transform: `rotate(${mark * 6}deg)` }}
          />
        ))}

        {hourMarks.map((mark) => {
          const angle = mark * 30;
          const hour = mark === 0 ? 12 : mark;

          return (
            <span
              key={hour}
              className={styles.hourSlot}
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span
                className={styles.numeral}
                style={{ transform: `translateX(-50%) rotate(${-angle}deg)` }}
              >
                {hour}
              </span>
            </span>
          );
        })}

        {hands.map(({ className, angle, img }) => (
          <span
            key={className}
            className={`${styles.hand} ${className}`}
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
          >
            <img
              className={styles.handImage}
              src={img}
              alt=""
              draggable={false}
            />
          </span>
        ))}
      </div>
    </main>
  );
};

Clock_26_12_03.displayName = 'Clock_26_12_03';

export default Clock_26_12_03;
