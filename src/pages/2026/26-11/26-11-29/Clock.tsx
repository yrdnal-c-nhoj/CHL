import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';

import styles from './Clock.module.css';
import backgroundVideo from '@/assets/images/26_images/26-11/26-11-29/wine.mp4';
import overlayImage from '@/assets/images/26_images/26-11/26-11-29/ganymede.webp';
import hourHandImg from '@/assets/images/26_images/26-11/26-11-29/hour.webp';
import minuteHandImg from '@/assets/images/26_images/26-11/26-11-29/minute.webp';
import secondHandImg from '@/assets/images/26_images/26-11/26-11-29/second.webp';

export const assets = [
  backgroundVideo,
  overlayImage,
  hourHandImg,
  minuteHandImg,
  secondHandImg,
];

const Clock_26_11_29 = () => {
  const time = useSmoothClock(16);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;

  const hourDeg = (hours + minutes / 60) * 30;
  const minuteDeg = (minutes + seconds / 60) * 6;
  const secondDeg = seconds * 6;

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
      <img
        src={overlayImage}
        alt=""
        aria-hidden="true"
        className={styles.overlayImage}
      />
      <SRTime time={time} />
      <div className={styles.clockFace} aria-hidden="true">
        {/* Hour hand - image based */}
        <img
          src={hourHandImg}
          alt=""
          className={`${styles.hand} ${styles.hourHand}`}
          style={{ '--rotation': `${hourDeg}deg` } as React.CSSProperties}
          aria-hidden="true"
        />

        {/* Minute hand - image based */}
        <img
          src={minuteHandImg}
          alt=""
          className={`${styles.hand} ${styles.minuteHand}`}
          style={{ '--rotation': `${minuteDeg}deg` } as React.CSSProperties}
          aria-hidden="true"
        />

        {/* Second hand - image based */}
        <img
          src={secondHandImg}
          alt=""
          className={`${styles.hand} ${styles.secondHand}`}
          style={{ '--rotation': `${secondDeg}deg` } as React.CSSProperties}
          aria-hidden="true"
        />
      </div>
    </main>
  );
};

Clock_26_11_29.displayName = 'Clock_26_11_29';

export default Clock_26_11_29;
