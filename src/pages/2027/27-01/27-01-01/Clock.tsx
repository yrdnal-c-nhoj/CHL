import { useClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import backgroundVideo from '@/assets/images/27_images/27-01/27-01-01/ship.mp4';
import styles from './Clock.module.css';

export const assets = [backgroundVideo];

const Clock_27_01_01 = () => {
  const time = useClock();

  const pad = (n: number) => n.toString().padStart(2, '0');
  const timeString = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(
    time.getSeconds(),
  )}`;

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
      <div className={styles.content} aria-hidden="true">
        {timeString}
      </div>
    </main>
  );
};

Clock_27_01_01.displayName = 'Clock_27_01_01';

export default Clock_27_01_01;
