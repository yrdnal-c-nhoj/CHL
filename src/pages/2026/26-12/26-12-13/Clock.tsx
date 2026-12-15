import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import img1 from '@/assets/images/26_images/26-12/26-12-13/2.webp';
import img2 from '@/assets/images/26_images/26-12/26-12-13/1.webp';
import img3 from '@/assets/images/26_images/26-12/26-12-13/5.webp';
import img4 from '@/assets/images/26_images/26-12/26-12-13/8.webp';
import img5 from '@/assets/images/26_images/26-12/26-12-13/3.webp';
import img6 from '@/assets/images/26_images/26-12/26-12-13/9.webp';
import img7 from '@/assets/images/26_images/26-12/26-12-13/4.webp';
import img8 from '@/assets/images/26_images/26-12/26-12-13/7.webp';
import img9 from '@/assets/images/26_images/26-12/26-12-13/6.webp';
import img10 from '@/assets/images/26_images/26-12/26-12-13/10.webp';
import img11 from '@/assets/images/26_images/26-12/26-12-13/12.webp';
import img12 from '@/assets/images/26_images/26-12/26-12-13/11.webp';
import bakeVideo from '@/assets/images/26_images/26-12/26-12-13/bake.mp4';
import hourHandImg from '@/assets/images/26_images/26-12/26-12-13/hour.webp';
import minuteHandImg from '@/assets/images/26_images/26-12/26-12-13/minute.webp';
import secondHandImg from '@/assets/images/26_images/26-12/26-12-13/second.webp';
import styles from './Clock.module.css';

const MARKERS = [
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
] as const;
const HANDS = [
  { src: hourHandImg, className: styles.hourHand },
  { src: minuteHandImg, className: styles.minuteHand },
  { src: secondHandImg, className: styles.secondHand },
] as const;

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
  const [reducedMotion, setReducedMotion] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const time = useSmoothClock(reducedMotion ? 1000 : 16);

  const angles = useMemo(() => {
    const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;
    return [hours * 30, minutes * 6, seconds * 6] as const;
  }, [time]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <video
        className={styles.backgroundVideo}
        src={bakeVideo}
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          {MARKERS.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className={styles.marker}
              style={
                { '--pos-angle': `${((i + 1) % 12) * 30}deg` } as CSSProperties
              }
            />
          ))}
          {HANDS.map((hand, i) => (
            <img
              key={hand.className}
              src={hand.src}
              alt=""
              className={`${styles.hand} ${hand.className}`}
              style={{ '--angle': `${angles[i]}deg` } as CSSProperties}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_13.displayName = 'Clock_26_12_13';
export default Clock_26_12_13;
