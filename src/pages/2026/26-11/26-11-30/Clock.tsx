import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import styles from './Clock.module.css';
import backgroundImage from '@/assets/images/26_images/26-11/26-11-30/muy.webp';
import clockFont from '@/assets/fonts/26fonts/26-11-30.otf?url';

export const assets = [backgroundImage, clockFont];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_11_30',
  fontUrl: clockFont,
};

const Clock_26_11_30 = () => {
  const time = useSmoothClock(16);

  useSuspenseFontLoader([fontConfig]);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');

  return (
    <main
      className={styles.container}
      style={
        {
          '--background-image': `url(${backgroundImage})`,
        } as React.CSSProperties
      }
    >
      <SRTime time={time} />
      <div className={styles.clockDisplay} aria-hidden="true">
        <span className={styles.time as string}>{hours}</span>
        <span className={styles.separator as string}>:</span>
        <span className={styles.time as string}>{minutes}</span>
        <span className={styles.separator as string}>:</span>
        <span className={styles.time as string}>{seconds}</span>
      </div>
    </main>
  );
};

Clock_26_11_30.displayName = 'Clock_26_11_30';

export default Clock_26_11_30;
