import { useClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import styles from './Clock.module.css';

const Clock_27_01_01 = () => {
  const time = useClock();

  const pad = (n: number) => n.toString().padStart(2, '0');
  const timeString = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(
    time.getSeconds(),
  )}`;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.content} aria-hidden="true">
        {timeString}
      </div>
    </main>
  );
};

Clock_27_01_01.displayName = 'Clock_27_01_01';

export default Clock_27_01_01;
