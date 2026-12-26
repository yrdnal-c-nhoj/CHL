import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';

import font from '@/assets/fonts/26fonts/26-12-24.ttf?url';
import styles from './Clock.module.css';

export const assets = [font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_24',
  fontUrl: font,
};

const STRIP_COUNT = 12;

const Clock_26_12_24 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useClock();

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const buildRows = (): React.ReactNode[] => {
    const rows: React.ReactNode[] = [];
    for (let i = 0; i < STRIP_COUNT; i++) {
      rows.push(
        <div key={i} className={styles.stripRow}>
          <span className={styles.clockFace}>{digitalTime}</span>
        </div>,
      );
    }
    return rows;
  };

  const rows = buildRows();
  // Duplicate so the track can scroll exactly one half-loop and seam back.
  const track = (
    <div className={styles.stripTrack} aria-hidden="true">
      {rows}
      {rows}
    </div>
  );

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper}>{track}</div>
    </main>
  );
};

Clock_26_12_24.displayName = 'Clock_26_12_24';

export default Clock_26_12_24;
