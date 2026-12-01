import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';

import styles from './Clock.module.css';
import backgroundVideo from '@/assets/images/26_images/26-11/26-11-30/boat.mp4';
import clockFont from '@/assets/fonts/26fonts/26-11-30.ttf?url';

export const assets = [backgroundVideo, clockFont];

const Clock_26_11_30 = () => {
  const time = useSmoothClock(16);
  const displayTime = `${time.getHours().toString().padStart(2, '0')}${time
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;

  useSuspenseFontLoader([
    { fontFamily: 'ClockFont_26_11_30', fontUrl: clockFont },
  ]);

  return (
    <main className={styles.container}>
      <svg className={styles.filters} aria-hidden="true" focusable="false">
        <filter
          id="underwaterRefraction"
          x="-5%"
          y="-8%"
          width="110%"
          height="116%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.055"
            numOctaves="2"
            seed="12"
            result="waterRipples"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="waterRipples"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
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
        <span className={styles.time} data-time={displayTime}>
          {displayTime}
        </span>
      </div>
    </main>
  );
};

Clock_26_11_30.displayName = 'Clock_26_11_30';
export default Clock_26_11_30;
