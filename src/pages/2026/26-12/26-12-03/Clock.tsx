import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';

import styles from './Clock.module.css';

const minuteMarks = Array.from({ length: 60 }, (_, index) => index);
const hourMarks = Array.from({ length: 12 }, (_, index) => index);

const Clock_26_12_03 = () => {
  const time = useClock();
  const seconds = time.getSeconds();
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const hands = [
    { className: styles.hourHand, angle: hours * 30 },
    { className: styles.minuteHand, angle: minutes * 6 },
    { className: styles.secondHand, angle: seconds * 6 },
  ];

  return (
    <main className={styles.container}>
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

        {hands.map(({ className, angle }) => (
          <span
            key={className}
            className={`${styles.hand} ${className}`}
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
          />
        ))}

        <span className={styles.centerPin} />
      </div>
    </main>
  );
};

Clock_26_12_03.displayName = 'Clock_26_12_03';

export default Clock_26_12_03;
