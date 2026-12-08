import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-08/nachos.mp4';
import font from '@/assets/fonts/26fonts/26-12-08.otf?url';

import styles from './Clock.module.css';

export const assets = [font, backgroundVideo];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_12_08',
  fontUrl: font,
};

const screenReaderTimeFormat: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
};

const Clock_26_12_08 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useClock();
  const hour24 = time.getHours();
  const hours = String(hour24 % 12 || 12)
    .padStart(2, '0')
    .split('');
  const minutes = String(time.getMinutes()).padStart(2, '0').split('');
  const seconds = String(time.getSeconds()).padStart(2, '0').split('');
  const period = hour24 < 12 ? 'AM' : 'PM';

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
      <SRTime time={time} formatOptions={screenReaderTimeFormat} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          <div className={styles.digitGroup}>
            {hours.map((digit, index) => (
              <span key={`hour-${index}`} className={styles.digit}>
                {digit}
              </span>
            ))}
          </div>
          <span>:</span>
          <div className={styles.digitGroup}>
            {minutes.map((digit, index) => (
              <span key={`minute-${index}`} className={styles.digit}>
                {digit}
              </span>
            ))}
          </div>
          <span>:</span>
          <div className={styles.digitGroup}>
            {seconds.map((digit, index) => (
              <span key={`second-${index}`} className={styles.digit}>
                {digit}
              </span>
            ))}
          </div>
          <span className={styles.period}>{period}</span>
        </div>
      </div>
    </main>
  );
};

Clock_26_12_08.displayName = 'Clock_26_12_08';

export default Clock_26_12_08;
