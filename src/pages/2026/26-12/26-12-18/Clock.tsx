import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import font from '@/assets/fonts/26fonts/26-12-18.ttf?url';
import dymoImage from '@/assets/images/26_images/26-12/26-12-18/dymo.webp';
import styles from './Clock.module.css';

export const assets = [font, dymoImage];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_18', fontUrl: font };

const Clock_26_12_18 = () => {
  useSuspenseFontLoader([FONT]);
  const time = useClock();

  const hours = String(time.getHours() % 12 || 12);
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const meridiem = time.getHours() < 12 ? 'A.M.' : 'P.M.';

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <img
        src={dymoImage}
        alt=""
        aria-hidden="true"
        className={styles.backgroundImage}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {hours}:{minutes}
          {meridiem}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_18.displayName = 'Clock_26_12_18';

export default Clock_26_12_18;
