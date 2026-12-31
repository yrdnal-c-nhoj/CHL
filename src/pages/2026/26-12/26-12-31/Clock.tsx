import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo } from 'react';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-31/bloom.webm';
import hourHandImage from '@/assets/images/26_images/26-12/26-12-31/hour.svg';
import minuteHandImage from '@/assets/images/26_images/26-12/26-12-31/minute.svg';

import styles from './Clock.module.css';

export const assets = [backgroundVideo, hourHandImage, minuteHandImage];

const Clock_26_12_31 = () => {
  const time = useSmoothClock(16);

  const { hourAngle, minuteAngle } = useMemo(() => {
    const ms = time.getMilliseconds();
    const seconds = time.getSeconds() + ms / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;
    return { hourAngle: hours * 30, minuteAngle: minutes * 6 };
  }, [time]);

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
          <img
            src={hourHandImage}
            alt=""
            className={`${styles.hand} ${styles.hourHand}`}
            style={{ '--angle': `${hourAngle}deg` } as React.CSSProperties}
          />
          <img
            src={minuteHandImage}
            alt=""
            className={`${styles.hand} ${styles.minuteHand}`}
            style={{ '--angle': `${minuteAngle}deg` } as React.CSSProperties}
          />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_31.displayName = 'Clock_26_12_31';
export default Clock_26_12_31;
