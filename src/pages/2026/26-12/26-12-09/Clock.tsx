import type { CSSProperties } from 'react';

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

const SIXTY_MARKS = Array.from({ length: 60 }, (_, index) => index + 1);
const HOUR_MARKS = Array.from({ length: 12 }, (_, index) => index + 1);
const COLORS = {
  background: '#194134',
  backgroundGlow: '#2e1845a1',
  backgroundMid: '#0b2d37',
  inactive: '#946c69',
  active: '#fff204',
  edge: '#fa070f',
} as const;

type HexColor = `#${string}`;
type RGBColor = readonly [number, number, number];
type ClockStyle = CSSProperties & {
  '--clock-background': string;
  '--clock-background-glow': string;
  '--clock-background-mid': string;
};

const clockStyle: ClockStyle = {
  '--clock-background': COLORS.background,
  '--clock-background-glow': COLORS.backgroundGlow,
  '--clock-background-mid': COLORS.backgroundMid,
};

const hexToRgb = (hex: HexColor): RGBColor => {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const rgbToHex = ([red, green, blue]: RGBColor) =>
  `#${[red, green, blue]
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`;

const toRgba = (hex: HexColor, alpha: number) => {
  const [red, green, blue] = hexToRgb(hex);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};
const INACTIVE_DIGIT_RGB = hexToRgb(COLORS.inactive);
const ACTIVE_DIGIT_RGB = hexToRgb(COLORS.active);

const interpolateColor = (from: RGBColor, to: RGBColor, progress: number) =>
  rgbToHex([
    Math.round(from[0] + (to[0] - from[0]) * progress),
    Math.round(from[1] + (to[1] - from[1]) * progress),
    Math.round(from[2] + (to[2] - from[2]) * progress),
  ]);

const getDigitStyle = (
  number: number,
  position: number,
  ringSize: number,
): CSSProperties => {
  const directDistance = Math.abs((position % ringSize) - (number % ringSize));
  const distance = Math.min(directDistance, ringSize - directDistance);
  const sweepRadius = ringSize === 12 ? 2 : 3;
  const intensity = Math.pow(Math.max(0, 1 - distance / sweepRadius), 2);
  const color =
    intensity === 0
      ? COLORS.inactive
      : interpolateColor(INACTIVE_DIGIT_RGB, ACTIVE_DIGIT_RGB, intensity);
  const glow =
    intensity === 0
      ? 'none'
      : `0 0 ${0.32 * intensity}em ${toRgba(COLORS.edge, 0.7 * intensity)}, 0 0 ${0.72 * intensity}em ${toRgba(COLORS.active, 0.55 * intensity)}, 0 0 ${1.1 * intensity}em ${toRgba(COLORS.edge, 0.4 * intensity)}`;

  return {
    color,
    textShadow: glow,
    // Increase 1.2 to make the green outline thicker.
    WebkitTextStroke: `${2.2 * intensity}px ${toRgba(COLORS.edge, 0.8 * intensity)}`,
    transform: `translateX(-50%) scale(${1 + intensity * 0.15})`,
  };
};

const Clock_26_12_09 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useSmoothClock(16);

  const secondPosition = time.getSeconds() + time.getMilliseconds() / 1000;
  const currentSecond = Math.floor(secondPosition) || 60;
  const minutePosition =
    time.getMinutes() + time.getSeconds() / 60 + time.getMilliseconds() / 60000;
  const currentMinute = Math.floor(minutePosition) || 60;
  const hourPosition =
    (time.getHours() % 12) +
    time.getMinutes() / 60 +
    time.getSeconds() / 3600 +
    time.getMilliseconds() / 3600000;
  const currentHour = Math.floor(hourPosition) || 12;

  return (
    <main className={styles.container} style={clockStyle}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        {/* Analog Clock */}
        <div className={styles.analogClock}>
          {/* Tick marks with numbers 1-60 */}
          {SIXTY_MARKS.map((num) => {
            const digitStyle = getDigitStyle(num, secondPosition, 60);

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
                <span
                  className={
                    num === currentSecond
                      ? `${styles.tickNumber} ${styles.twinkle}`
                      : styles.tickNumber
                  }
                  style={digitStyle}
                >
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {SIXTY_MARKS.map((num) => {
            const digitStyle = getDigitStyle(num, minutePosition, 60);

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
                <span
                  className={
                    num === currentMinute
                      ? `${styles.minuteNumber} ${styles.twinkle}`
                      : styles.minuteNumber
                  }
                  style={digitStyle}
                >
                  {num.toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}

          {HOUR_MARKS.map((hour) => {
            const digitStyle = getDigitStyle(hour, hourPosition, 12);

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
                <span
                  className={
                    hour === currentHour
                      ? `${styles.hourNumber} ${styles.twinkle}`
                      : styles.hourNumber
                  }
                  style={digitStyle}
                >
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
