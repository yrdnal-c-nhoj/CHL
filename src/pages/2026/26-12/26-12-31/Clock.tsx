import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-31/bloom.webm';
import hourHandSvg from '@/assets/images/26_images/26-12/26-12-31/hour.svg';
import minuteHandSvg from '@/assets/images/26_images/26-12/26-12-31/minute.svg';

import styles from './Clock.module.css';

export const assets = [backgroundVideo, hourHandSvg, minuteHandSvg];

const Clock_26_12_31 = () => {
  const time = useSmoothClock(16);
  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const hourAngle = hours * 30 + minutes * 0.5 + seconds / 120;
  const minuteAngle = minutes * 6 + seconds * 0.1;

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
      <div className={styles.analogClock} aria-hidden="true">
        <div
          className={styles.handPivot}
          style={
            { transform: `rotate(${hourAngle}deg)` } as React.CSSProperties
          }
          aria-hidden="true"
        >
          <div className={styles.handGuideHour} aria-hidden="true" />
          <img src={hourHandSvg} alt="" className={styles.hourHand} />
        </div>
        <div
          className={styles.handPivot}
          style={
            { transform: `rotate(${minuteAngle}deg)` } as React.CSSProperties
          }
          aria-hidden="true"
        >
          <div className={styles.handGuideMinute} aria-hidden="true" />
          <img src={minuteHandSvg} alt="" className={styles.minuteHand} />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_31.displayName = 'Clock_26_12_31';
export default Clock_26_12_31;
