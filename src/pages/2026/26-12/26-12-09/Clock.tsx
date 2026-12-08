import { useEffect } from 'react';

import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import styles from './Clock.module.css';

const SIXTY_MARKS = Array.from({ length: 60 }, (_, index) => index + 1);
const HOUR_MARKS = Array.from({ length: 12 }, (_, index) => index + 1);
const INACTIVE_DIGIT_CHANNEL = 180;
const INACTIVE_DIGIT_COLOR = `rgb(${INACTIVE_DIGIT_CHANNEL}, ${INACTIVE_DIGIT_CHANNEL}, ${INACTIVE_DIGIT_CHANNEL})`;

const getSweepColor = (number: number, position: number, ringSize: number) => {
  const lowerIndex = Math.floor(position);
  const fraction = position - lowerIndex;
  const lowerNumber = lowerIndex === 0 ? ringSize : lowerIndex;
  const upperNumber = lowerNumber === ringSize ? 1 : lowerNumber + 1;
  const redIntensity =
    number === lowerNumber
      ? 1 - fraction
      : number === upperNumber
        ? fraction
        : 0;
  if (redIntensity === 0) return INACTIVE_DIGIT_COLOR;

  // Lower INACTIVE_DIGIT_CHANNEL to dim inactive digits; full intensity stays pure red.
  const redChannel = Math.round(
    INACTIVE_DIGIT_CHANNEL + (255 - INACTIVE_DIGIT_CHANNEL) * redIntensity,
  );
  const greenBlueChannel = Math.round(
    INACTIVE_DIGIT_CHANNEL * (1 - redIntensity),
  );

  return `rgb(${redChannel}, ${greenBlueChannel}, ${greenBlueChannel})`;
};

const Clock_26_12_09 = () => {
  useEffect(() => {
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://fonts.gstatic.com';
    preconnect.crossOrigin = 'anonymous';

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href =
      'https://fonts.googleapis.com/css2?family=Martian+Mono:wght@800&display=swap';

    document.head.append(preconnect, stylesheet);
    return () => {
      preconnect.remove();
      stylesheet.remove();
    };
  }, []);

  const time = useSmoothClock(16);

  const secondPosition = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutePosition =
    time.getMinutes() + time.getSeconds() / 60 + time.getMilliseconds() / 60000;
  const hourPosition =
    (time.getHours() % 12) +
    time.getMinutes() / 60 +
    time.getSeconds() / 3600 +
    time.getMilliseconds() / 3600000;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          {/* Tick marks with numbers 1-60 */}
          {SIXTY_MARKS.map((num) => {
            const color = getSweepColor(num, secondPosition, 60);

            return (
              <div
                key={num}
                className={styles.tick}
                style={
                  {
                    '--angle': `${num * 6}deg`,
                  } as React.CSSProperties & Record<string, string>
                }
              >
                <span className={styles.tickNumber} style={{ color }}>
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {SIXTY_MARKS.map((num) => {
            const color = getSweepColor(num, minutePosition, 60);

            return (
              <div
                key={num}
                className={styles.minuteTick}
                style={
                  {
                    '--angle': `${num * 6}deg`,
                  } as React.CSSProperties & Record<string, string>
                }
              >
                <span className={styles.minuteNumber} style={{ color }}>
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {HOUR_MARKS.map((hour) => {
            const color = getSweepColor(hour, hourPosition, 12);

            return (
              <div
                key={hour}
                className={styles.hourTick}
                style={
                  {
                    '--angle': `${hour * 30}deg`,
                  } as React.CSSProperties & Record<string, string>
                }
              >
                <span className={styles.hourNumber} style={{ color }}>
                  {hour.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_09.displayName = 'Clock_26_12_09';

export default Clock_26_12_09;
