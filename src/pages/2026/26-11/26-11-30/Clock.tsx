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
      {/* Complex organic filters – no straight lines */}
      <svg className={styles.filters} aria-hidden="true" focusable="false">
        {/* High-detail organic refraction on the digits */}
        <filter
          id="organicRefraction"
          x="-20%"
          y="-25%"
          width="140%"
          height="150%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.011 0.028"
            numOctaves="4"
            seed="17"
            result="noise1"
          >
            <animate
              attributeName="baseFrequency"
              values="0.011 0.028;0.015 0.034;0.009 0.024;0.013 0.031;0.011 0.028"
              dur="14s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.025 0.018"
            numOctaves="3"
            seed="42"
            result="noise2"
          >
            <animate
              attributeName="baseFrequency"
              values="0.025 0.018;0.021 0.022;0.029 0.015;0.025 0.018"
              dur="9s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feComposite
            in="noise1"
            in2="noise2"
            operator="arithmetic"
            k1="0.5"
            k2="0.5"
            k3="0.5"
            k4="0"
            result="combinedNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="combinedNoise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Large slow rolling underwater wave on the whole clock */}
        <filter id="deepWave" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.0035 0.012"
            numOctaves="3"
            seed="7"
            result="bigWaves"
          >
            <animate
              attributeName="baseFrequency"
              values="0.0035 0.012;0.005 0.016;0.0028 0.009;0.0042 0.014;0.0035 0.012"
              dur="22s"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="bigWaves"
            scale="11"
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

      {/* Rising bubbles */}
      <div className={styles.bubbles} aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className={styles.bubble} />
        ))}
      </div>
    </main>
  );
};

Clock_26_11_30.displayName = 'Clock_26_11_30';
export default Clock_26_11_30;
