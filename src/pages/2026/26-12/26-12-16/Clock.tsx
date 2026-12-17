import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import clothoVideo from '@/assets/images/26_images/26-12/26-12-16/ebb.mp4';
import netImage from '@/assets/images/26_images/26-12/26-12-16/net.png';
import font from '@/assets/fonts/26fonts/26-12-16.otf?url';
import styles from './Clock.module.css';

export const assets = [clothoVideo, netImage, font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_16', fontUrl: font };

const Clock_26_12_16 = () => {
  useSuspenseFontLoader([FONT]);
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

  const digitalTime = useMemo(() => {
    const hours = time.getHours();
    const hh = String(hours % 12 || 12).padStart(2, '0');
    const mm = String(time.getMinutes()).padStart(2, '0');
    return { hh, mm, meridiem: hours < 12 ? 'AM' : 'PM' };
  }, [time]);

  return (
    <main className={styles.container}>
      <SRTime
        time={time}
        formatOptions={{ hour: '2-digit', minute: '2-digit', hour12: true }}
      />
      <video
        className={styles.backgroundVideo}
        src={clothoVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {digitalTime.hh.split('').map((char, i) => (
            <span key={`h${i}`} className={styles.digit}>
              {char}
            </span>
          ))}
          <span className={styles.colon}>:</span>
          {digitalTime.mm.split('').map((char, i) => (
            <span key={`m${i}`} className={styles.digit}>
              {char}
            </span>
          ))}
          <span className={styles.meridiem}>{digitalTime.meridiem}</span>
        </div>
      </div>
      <img
        className={styles.netOverlay}
        src={netImage}
        alt=""
        aria-hidden="true"
      />
    </main>
  );
};

Clock_26_12_16.displayName = 'Clock_26_12_16';

export default Clock_26_12_16;
