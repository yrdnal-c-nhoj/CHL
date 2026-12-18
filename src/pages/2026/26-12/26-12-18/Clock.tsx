import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import font from '@/assets/fonts/26fonts/26-12-18.ttf?url';
import styles from './Clock.module.css';

export const assets = [font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_18', fontUrl: font };

const Glyphs = ({ text }: { text: string }) => (
  <>
    {[...text].map((char, i) => (
      <span key={i} className={styles.glyph}>
        {char}
      </span>
    ))}
  </>
);

const Clock_26_12_18 = () => {
  useSuspenseFontLoader([FONT]);
  const time = useClock();

  const hours = String(time.getHours() % 12 || 12);
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const meridiem = time.getHours() < 12 ? 'A.M.' : 'P.M.';

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          <Glyphs text={hours} />
          <span className={styles.glyph}>:</span>
          <Glyphs text={minutes} />
          <Glyphs text={meridiem} />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_18.displayName = 'Clock_26_12_18';

export default Clock_26_12_18;
