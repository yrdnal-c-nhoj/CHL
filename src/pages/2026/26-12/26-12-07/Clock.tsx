import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import { useMemo, useState, type CSSProperties } from 'react';

import backgroundImage from '@/assets/images/26_images/26-12/26-12-07/screen.webp';
import styles from './Clock.module.css';

export const assets = [backgroundImage];
export const preload = false;

const backgroundStyle = {
  '--background-image': `url(${backgroundImage})`,
} as CSSProperties & { '--background-image': string };

const Clock_26_12_07 = () => {
  const time = useClock();
  const [flickerDuration] = useState(() => 8 + Math.random() * 4);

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
    <main className={styles.container} style={backgroundStyle}>
      <div className={styles.backgroundImage} aria-hidden="true" />
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div
          className={styles.analogClock}
          style={
            {
              '--flicker-duration': `${flickerDuration}s`,
            } as CSSProperties & { '--flicker-duration': string }
          }
        >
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

Clock_26_12_07.displayName = 'Clock_26_12_07';

export default Clock_26_12_07;
