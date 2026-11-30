import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';

import styles from './Clock.module.css';
import backgroundVideo from '@/assets/images/26_images/26-11/26-11-29/wine.mp4';
import overlayImage from '@/assets/images/26_images/26-11/26-11-29/ganymede.webp';
import hourHandImg from '@/assets/images/26_images/26-11/26-11-29/hour.webp';
import minuteHandImg from '@/assets/images/26_images/26-11/26-11-29/minute.webp';
import secondHandImg from '@/assets/images/26_images/26-11/26-11-29/second.webp';
import starsImage from '@/assets/images/26_images/26-11/26-11-29/stars.webp';

export const assets = [
  backgroundVideo,
  overlayImage,
  hourHandImg,
  minuteHandImg,
  secondHandImg,
  starsImage,
];

type Hand = [string, string, number];

const hands: [Hand, Hand, Hand] = [
  [hourHandImg, styles.hourHand as string, 0],
  [minuteHandImg, styles.minuteHand as string, 0],
  [secondHandImg, styles.secondHand as string, 0],
];

const Clock_26_11_29 = () => {
  const time = useSmoothClock(16);

  const h = time.getHours() % 12;
  const m = time.getMinutes();
  const s = time.getSeconds() + time.getMilliseconds() / 1000;

  hands[0][2] = (h + m / 60) * 30;
  hands[1][2] = (m + s / 60) * 6;
  hands[2][2] = s * 6;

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
        {hands.map((hand, i) => (
          <img
            key={i}
            src={hand[0]}
            alt=""
            className={`${styles.hand} ${hand[1]}`}
            style={{ '--rotation': `${hand[2]}deg` } as React.CSSProperties}
            aria-hidden="true"
          />
        ))}
      </div>
      <img
        src={starsImage}
        alt=""
        aria-hidden="true"
        className={styles.starsImage}
      />
    </main>
  );
};

Clock_26_11_29.displayName = 'Clock_26_11_29';
export default Clock_26_11_29;
