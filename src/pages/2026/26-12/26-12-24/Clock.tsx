import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';
import { useState, useEffect } from 'react';

import font from '@/assets/fonts/26fonts/26-12-24.ttf?url';
import styles from './Clock.module.css';

export const assets = [font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_24',
  fontUrl: font,
};

const CARD_COUNT = 48;
const RADIUS = 0.34;
const STRIP_WIDTH = 0.19;

const Clock_26_12_24 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useClock();

  const hour = time.getHours() % 12 || 12;
  const minute = time.getMinutes();
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  const digitalTime =
    `${String(hour).padStart(2, '0')}` +
    `${String(minute).padStart(2, '0')}${ampm}`;

  const [cards, setCards] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const updateCards = () => {
      const viewport = Math.min(window.innerWidth, window.innerHeight);

      const radius = viewport * RADIUS;
      const stripWidth = viewport * STRIP_WIDTH;

      const segmentLength = (2 * Math.PI * radius) / CARD_COUNT;

      const items: React.ReactNode[] = [];

      for (let i = 0; i < CARD_COUNT; i++) {
        const u = (i / CARD_COUNT) * Math.PI * 2;

        // Centerline of the Möbius strip.
        const x = radius * Math.cos(u);
        const z = radius * Math.sin(u);

        // Direction along the circular path.
        const tx = -Math.sin(u);
        const ty = 0;
        const tz = Math.cos(u);

        // Width direction: twists by 180 degrees.
        const halfTwist = u / 2;

        const wx = Math.cos(halfTwist) * Math.cos(u);

        const wy = -Math.sin(halfTwist);

        const wz = Math.cos(halfTwist) * Math.sin(u);

        // Surface normal = tangent × width.
        const nx = ty * wz - tz * wy;
        const ny = tz * wx - tx * wz;
        const nz = tx * wy - ty * wx;

        // CSS matrix3d uses column-major ordering.
        const matrix = [
          tx,
          ty,
          tz,
          0,
          wx,
          wy,
          wz,
          0,
          nx,
          ny,
          nz,
          0,
          x,
          0,
          z,
          1,
        ];

        const cardStyle: React.CSSProperties = {
          width: `${segmentLength + 1}px`,
          height: `${stripWidth}px`,
          transform: `matrix3d(${matrix.join(',')})`,
        };

        items.push(
          <div key={i} className={styles.clockCard} style={cardStyle}>
            <span className={styles.clockFace}>
              <span className={styles.sideFront}>{digitalTime}</span>
              <span className={styles.sideBack}>{digitalTime}</span>
            </span>
          </div>,
        );
      }

      setCards(items);
    };

    updateCards();

    window.addEventListener('resize', updateCards);

    return () => {
      window.removeEventListener('resize', updateCards);
    };
  }, [digitalTime]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />

      <div className={styles.clockWrapper} aria-hidden="true">
        {cards}
      </div>
    </main>
  );
};

Clock_26_12_24.displayName = 'Clock_26_12_24';

export default Clock_26_12_24;
