import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';

import skyVideo from '@/assets/images/26_images/26-12/26-12-02/sky.webm';
import font from '@/assets/fonts/26fonts/26-12-02.ttf?url';

import styles from './Clock.module.css';

export const assets = [skyVideo, font];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_02',
  fontUrl: font,
};

const Clock_26_12_02 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useSmoothClock(16);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hour12 = hours % 12 || 12;
  const period = hours >= 12 ? 'PM' : 'AM';

  const digits = [
    hour12.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    seconds.toString().padStart(2, '0'),
    period,
  ];

  return (
    <main className={styles.container}>
      <video
        className={styles.backgroundVideo}
        src={skyVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />

      <div className={styles.clockPosition}>
        <div className={styles.digitalClock} aria-hidden="true">
          {digits.map((value, index) => (
            <div className={styles.timeRow} key={index}>
              {value}
            </div>
          ))}
        </div>
      </div>

      <SRTime time={time} />
    </main>
  );
};

Clock_26_12_02.displayName = 'Clock_26_12_02';

export default Clock_26_12_02;
