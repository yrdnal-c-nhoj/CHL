import { memo, useMemo } from 'react';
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

const COLORS = {
  background: '#194134',
  glow: '#2e1845a1',
  mid: '#0b2d37',
  inactive: '#946c69',
  active: '#fff204',
  edge: '#fa070f',
} as const;

type RGB = [number, number, number];

type ClockStyle = CSSProperties & {
  '--clock-background': string;
  '--clock-background-glow': string;
  '--clock-background-mid': string;
};

type TickStyle = CSSProperties & {
  '--angle': string;
};

const clockStyle: ClockStyle = {
  '--clock-background': COLORS.background,
  '--clock-background-glow': COLORS.glow,
  '--clock-background-mid': COLORS.mid,
};

const hexToRgb = (hex: string): RGB => {
  const value = Number.parseInt(hex.slice(1), 16);

  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const rgbToHex = ([r, g, b]: RGB): string =>
  `#${[r, g, b]
    .map((channel) => Math.round(channel).toString(16).padStart(2, '0'))
    .join('')}`;

const toRgba = (hex: string, alpha: number): string => {
  const [r, g, b] = hexToRgb(hex);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const INACTIVE_RGB = hexToRgb(COLORS.inactive);
const ACTIVE_RGB = hexToRgb(COLORS.active);

const interpolateColor = (progress: number): string => {
  const [ir, ig, ib] = INACTIVE_RGB;
  const [ar, ag, ab] = ACTIVE_RGB;

  return rgbToHex([
    ir + (ar - ir) * progress,
    ig + (ag - ig) * progress,
    ib + (ab - ib) * progress,
  ]);
};

const getDigitStyle = (
  number: number,
  position: number,
  size: number,
  sweep: number,
): CSSProperties => {
  const difference = Math.abs((position % size) - number);
  const distance = Math.min(difference, size - difference);

  const intensity = Math.pow(Math.max(0, 1 - distance / sweep), 2);

  if (intensity <= 0) {
    return {
      color: COLORS.inactive,
      textShadow: 'none',
      WebkitTextStroke: '0px transparent',
      transform: 'translateX(-50%)',
    };
  }

  return {
    color: interpolateColor(intensity),

    textShadow: `
      0 0 ${0.45 * intensity}em ${toRgba(COLORS.edge, 0.65 * intensity)},
      0 0 ${0.9 * intensity}em ${toRgba(COLORS.active, 0.45 * intensity)}
    `,

    WebkitTextStroke: `${1.5 * intensity}px ${toRgba(
      COLORS.edge,
      0.7 * intensity,
    )}`,

    transform: `translateX(-50%) scale(${1 + intensity * 0.12})`,
  };
};

const getCurrentValue = (position: number, size: number): number =>
  Math.floor(position) || size;

interface RingProps {
  size: number;
  step: number;
  sweep: number;
  position: number;
  className: string | undefined;
  ringId: string;
}

const Ring = memo(
  ({ size, step, sweep, position, className, ringId }: RingProps) => {
    const current = getCurrentValue(position, size);

    const ticks = useMemo(
      () =>
        Array.from({ length: size }, (_, index) => ({
          number: index + 1,
          angle: `${(index + 1) * step}deg`,
        })),
      [size, step],
    );

    return (
      <>
        {ticks.map(({ number, angle }) => {
          const tickStyle: TickStyle = {
            '--angle': angle,
          };

          const isCurrent = current === number;

          return (
            <div
              key={`${ringId}-${number}`}
              className={styles.tick}
              style={tickStyle}
            >
              <span
                className={[className, isCurrent ? styles.twinkle : '']
                  .filter(Boolean)
                  .join(' ')}
                style={getDigitStyle(number, position, size, sweep)}
              >
                {String(number).padStart(2, '0')}
              </span>
            </div>
          );
        })}
      </>
    );
  },
);

Ring.displayName = 'Ring';

const Clock_26_12_09 = () => {
  useSuspenseFontLoader([fontConfig]);

  // Lower rendering frequency for mobile performance.
  const time = useSmoothClock(50);

  const milliseconds = time.getMilliseconds();
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondsPosition = seconds + milliseconds / 1000;

  const minutesPosition = minutes + seconds / 60 + milliseconds / 60000;

  const hoursPosition =
    (hours % 12) + minutes / 60 + seconds / 3600 + milliseconds / 3600000;

  return (
    <main className={styles.container} style={clockStyle}>
      <SRTime time={time} />

      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          <Ring
            ringId="seconds"
            size={60}
            step={6}
            sweep={3}
            position={secondsPosition}
            className={styles.tickNumber}
          />

          <Ring
            ringId="minutes"
            size={60}
            step={6}
            sweep={3}
            position={minutesPosition}
            className={styles.minuteNumber}
          />

          <Ring
            ringId="hours"
            size={12}
            step={30}
            sweep={2}
            position={hoursPosition}
            className={styles.hourNumber}
          />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_09.displayName = 'Clock_26_12_09';

export default Clock_26_12_09;
