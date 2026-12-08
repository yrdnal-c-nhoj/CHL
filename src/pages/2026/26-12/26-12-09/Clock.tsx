import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';

import font from '@/assets/fonts/26fonts/26-12-09.ttf?url';

import styles from './Clock.module.css';

export const assets = [font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_09',
  fontUrl: font,
};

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
  // Lower this value to dim inactive digits further; full intensity stays pure red.
  const inactiveDigitChannel = 180;
  const redChannel = Math.round(
    inactiveDigitChannel + (255 - inactiveDigitChannel) * redIntensity,
  );
  const greenBlueChannel = Math.round(
    inactiveDigitChannel * (1 - redIntensity),
  );

  return `rgb(${redChannel}, ${greenBlueChannel}, ${greenBlueChannel})`;
};

const Clock_26_12_09 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useSmoothClock(16);

  // Generate 60 tick marks (1-60) at 6-degree intervals
  const ticks = Array.from({ length: 60 }, (_, i) => i + 1);
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i + 1);
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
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
          {ticks.map((num) => {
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

          {minuteTicks.map((num) => {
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

          {hours.map((hour) => {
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
