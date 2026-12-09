import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';

import font from '@/assets/fonts/26fonts/26-12-12.ttf?url';
import backgroundVideo from '@/assets/images/26_images/26-12/26-12-12/alien.mp4';

import styles from './Clock.module.css';

export const assets = [font, backgroundVideo];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_12',
  fontUrl: font,
};

const Clock_26_12_12 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useClock();

  const padTimePart = (value: number) => value.toString().padStart(2, '0');
  const digitalTime = `${padTimePart(time.getHours())}${padTimePart(time.getMinutes())}${padTimePart(time.getSeconds())}`;

  return (
    <main className={styles.container}>
      <video
        src={backgroundVideo}
        preload="none"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>{digitalTime}</div>
      </div>
    </main>
  );
};

Clock_26_12_12.displayName = 'Clock_26_12_12';

export default Clock_26_12_12;
