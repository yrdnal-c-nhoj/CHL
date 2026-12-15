import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import img2 from '@/assets/images/26_images/26-12/26-12-13/1.webp';
import img1 from '@/assets/images/26_images/26-12/26-12-13/2.webp';
import img5 from '@/assets/images/26_images/26-12/26-12-13/3.webp';
import img7 from '@/assets/images/26_images/26-12/26-12-13/4.webp';
import img3 from '@/assets/images/26_images/26-12/26-12-13/5.webp';
import img9 from '@/assets/images/26_images/26-12/26-12-13/6.webp';
import img8 from '@/assets/images/26_images/26-12/26-12-13/7.webp';
import img4 from '@/assets/images/26_images/26-12/26-12-13/8.webp';
import img6 from '@/assets/images/26_images/26-12/26-12-13/9.webp';
import img10 from '@/assets/images/26_images/26-12/26-12-13/10.webp';
import img12 from '@/assets/images/26_images/26-12/26-12-13/11.webp';
import img11 from '@/assets/images/26_images/26-12/26-12-13/12.webp';
import bakeVideo from '@/assets/images/26_images/26-12/26-12-13/bake.mp4';
import hourHandImg from '@/assets/images/26_images/26-12/26-12-13/hour.webp';
import minuteHandImg from '@/assets/images/26_images/26-12/26-12-13/minute.webp';
import secondHandImg from '@/assets/images/26_images/26-12/26-12-13/second.webp';
import styles from './Clock.module.css';

export const assets = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  bakeVideo,
  hourHandImg,
  minuteHandImg,
  secondHandImg,
];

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
      <SRTime time={time} />
      <video
        className={styles.backgroundVideo}
        src={bakeVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          <img
            src={img12}
            alt=""
            className={`${styles.marker} ${styles.marker12}`}
          />
          <img
            src={img1}
            alt=""
            className={`${styles.marker} ${styles.marker1}`}
          />
          <img
            src={img2}
            alt=""
            className={`${styles.marker} ${styles.marker2}`}
          />
          <img
            src={img3}
            alt=""
            className={`${styles.marker} ${styles.marker3}`}
          />
          <img
            src={img4}
            alt=""
            className={`${styles.marker} ${styles.marker4}`}
          />
          <img
            src={img5}
            alt=""
            className={`${styles.marker} ${styles.marker5}`}
          />
          <img
            src={img6}
            alt=""
            className={`${styles.marker} ${styles.marker6}`}
          />
          <img
            src={img7}
            alt=""
            className={`${styles.marker} ${styles.marker7}`}
          />
          <img
            src={img8}
            alt=""
            className={`${styles.marker} ${styles.marker8}`}
          />
          <img
            src={img9}
            alt=""
            className={`${styles.marker} ${styles.marker9}`}
          />
          <img
            src={img10}
            alt=""
            className={`${styles.marker} ${styles.marker10}`}
          />
          <img
            src={img11}
            alt=""
            className={`${styles.marker} ${styles.marker11}`}
          />

          <img
            src={hourHandImg}
            alt=""
            className={`${styles.hand} ${styles.hourHand}`}
            style={{ '--angle': `${hourAngle}deg` } as CSSProperties}
          />
          <img
            src={minuteHandImg}
            alt=""
            className={`${styles.hand} ${styles.minuteHand}`}
            style={{ '--angle': `${minuteAngle}deg` } as CSSProperties}
          />
          <img
            src={secondHandImg}
            alt=""
            className={`${styles.hand} ${styles.secondHand}`}
            style={{ '--angle': `${secondAngle}deg` } as CSSProperties}
          />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_13.displayName = 'Clock_26_12_13';

export default Clock_26_12_13;
