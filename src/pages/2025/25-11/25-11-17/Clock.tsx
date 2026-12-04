import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import bg1 from '@/assets/images/25_images/25-11/25-11-17/mars2.webp';
import bg2 from '@/assets/images/25_images/25-11/25-11-17/mars1.gif';
import bg3 from '@/assets/images/25_images/25-11/25-11-17/mars1.gif';
import bg4 from '@/assets/images/25_images/25-11/25-11-17/mars5.webp';
import font from '@/assets/fonts/25fonts/25-11-17-mars.ttf?url';

export const assets = [bg1, bg2, bg3, bg4, font];

import styles from './Clock.module.css';

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_25_11_17',
  fontUrl: font,
};

const two = (n: number) => String(n).padStart(2, '0');

const Clock_25_11_17 = () => {
  useSuspenseFontLoader([fontConfig]);
  const time = useSmoothClock();

  const hoursStr = two(time.getHours());
  const minutesStr = two(time.getMinutes());
  const secondsStr = two(time.getSeconds());
  const msStr = '00';

  return (
    <main className={styles.container}>
      <div
        className={styles.background4}
        style={
          { '--bg-image': `url(${bg4})` } as React.CSSProperties &
            Record<string, string>
        }
        aria-hidden="true"
      />
      <div className={styles.gradientBackground} aria-hidden="true" />
      <div
        className={styles.background1}
        style={
          { '--bg-image': `url(${bg1})` } as React.CSSProperties &
            Record<string, string>
        }
        aria-hidden="true"
      />
      <div
        className={styles.background2}
        style={
          { '--bg-image': `url(${bg2})` } as React.CSSProperties &
            Record<string, string>
        }
        aria-hidden="true"
      />
      <div
        className={styles.background3}
        style={
          { '--bg-image': `url(${bg3})` } as React.CSSProperties &
            Record<string, string>
        }
        aria-hidden="true"
      />

      <div className={styles.content}>
        <div className={styles.group}>
          <span className={styles.digitBox}>{hoursStr[0]}</span>
          <span className={styles.digitBox}>{hoursStr[1]}</span>
        </div>
        <div className={styles.group}>
          <span className={styles.digitBox}>{minutesStr[0]}</span>
          <span className={styles.digitBox}>{minutesStr[1]}</span>
        </div>
        <div className={styles.group}>
          <span className={styles.digitBox}>{secondsStr[0]}</span>
          <span className={styles.digitBox}>{secondsStr[1]}</span>
        </div>
        <div className={styles.group}>
          <span className={styles.digitBox}>{msStr[0]}</span>
          <span className={styles.digitBox}>{msStr[1]}</span>
        </div>
      </div>

      <SRTime time={time} />
    </main>
  );
};

Clock_25_11_17.displayName = 'Clock_25_11_17';

export default Clock_25_11_17;
