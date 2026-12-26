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

const DURATION_S = 40;
const CARD_COUNT = 12;

const Clock_26_12_24 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useClock();

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const [cards, setCards] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const updateCards = () => {
      const items: React.ReactNode[] = [];
      for (let i = 0; i < CARD_COUNT; i++) {
        const progress = i / CARD_COUNT;
        const angle = `${progress * 360}deg`;
        const delay = `${-progress * DURATION_S}s`;

        const cardStyle: React.CSSProperties & Record<string, string> = {
          '--angle': angle,
          '--delay': delay,
          '--radius': 'min(38vmin, 42vw)',
        };

        items.push(
          <div key={i} className={styles.clockCard} style={cardStyle}>
            <span className={styles.clockFace}>{digitalTime}</span>
          </div>,
        );
      }
      setCards(items);
    };

    updateCards();
    window.addEventListener('resize', updateCards);
    return () => window.removeEventListener('resize', updateCards);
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
