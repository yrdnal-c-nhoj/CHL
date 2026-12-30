import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';
import { useState, useEffect } from 'react';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-28/medusa.mp4';
import backgroundVideoPhone from '@/assets/images/26_images/26-12/26-12-28/medusa2.mp4';
import medusaStrip from '@/assets/images/26_images/26-12/26-12-28/medusa.webp';
import medusaFont from '@/assets/fonts/26fonts/26-12-28.ttf?url';

import styles from './Clock.module.css';

export const assets = [
  backgroundVideo,
  backgroundVideoPhone,
  medusaStrip,
  medusaFont,
];

const medusaFontConfig: FontConfig = {
  fontFamily: 'MedusaFont_26_12_28',
  fontUrl: medusaFont,
};

const Clock_26_12_28 = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const time = useSmoothClock(prefersReducedMotion ? 1000 : 16);
  useSuspenseFontLoader([medusaFontConfig]);

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <main className={styles.container}>
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <div
        className={styles.leftStrip}
        aria-hidden="true"
        style={
          { '--medusa-strip': `url(${medusaStrip})` } as React.CSSProperties &
            Record<string, string>
        }
      />
      <SRTime time={time} />
      <div className={styles.clockWrapper}>
        <div className={styles.digitsRow}>
          {String(digitalTime)
            .split('')
            .map((digit, i) => (
              <div
                key={i}
                className={
                  digit === ':'
                    ? `${styles.digitBox} ${styles.colon}`
                    : styles.digitBox
                }
              >
                {digit}
              </div>
            ))}
        </div>
      </div>
      <video
        src={backgroundVideoPhone}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideoPhone}
      />
    </main>
  );
};

Clock_26_12_28.displayName = 'Clock_26_12_28';

export default Clock_26_12_28;
