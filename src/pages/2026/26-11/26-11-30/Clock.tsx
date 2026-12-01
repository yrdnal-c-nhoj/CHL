import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import styles from './Clock.module.css';
import backgroundVideo from '@/assets/images/26_images/26-11/26-11-30/boat.mp4';
import clockFont from '@/assets/fonts/26fonts/26-11-30.ttf?url';

export const assets = [backgroundVideo, clockFont];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_11_30',
  fontUrl: clockFont,
};

const Clock_26_11_30 = () => {
  const time = useSmoothClock(16);
  useSuspenseFontLoader([fontConfig]);

  const hh = time.getHours().toString().padStart(2, '0');
  const mm = time.getMinutes().toString().padStart(2, '0');

  return (
    <main className={styles.container}>
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        className={styles.backgroundVideo}
        aria-hidden="true"
      />
      <SRTime time={time} />
      <div className={styles.clockDisplay} aria-hidden="true">
        <span className={styles.time as string}>
          {hh}
          {mm}
        </span>
      </div>
    </main>
  );
};

Clock_26_11_30.displayName = 'Clock_26_11_30';
export default Clock_26_11_30;
