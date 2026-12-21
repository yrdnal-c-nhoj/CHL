import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';
import { useState, useEffect, useRef } from 'react';

import backgroundVideo from '@/assets/images/26_images/26-12/26-12-22/iuytrtyuio-ezgif.com-video-speed.mp4';
import font from '@/assets/fonts/26fonts/26-12-22.ttf?url';
import styles from './Clock.module.css';

export const assets = [backgroundVideo, font];

const FONT: FontConfig = {
  fontFamily: 'ClockFont_26_12_22',
  fontUrl: font,
};

const Clock_26_12_22 = () => {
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
  const videoRef = useRef<HTMLVideoElement>(null);

  const hh = String(time.getHours()).padStart(2, '0').split('');
  const mm = String(time.getMinutes()).padStart(2, '0').split('');
  const ss = String(time.getSeconds()).padStart(2, '0').split('');
  const cc = String(Math.floor(time.getMilliseconds() / 10))
    .padStart(2, '0')
    .split('');

  const DigitBox = ({ digit }: { digit: string }) => (
    <span className={styles.digitBox}>{digit}</span>
  );

  const sep = () => <span className={styles.separator}>:</span>;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <video
        ref={videoRef}
        className={styles.backgroundVideo}
        src={backgroundVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitRow}>
          {hh.map((d, i) => (
            <DigitBox key={i} digit={d} />
          ))}
          {sep()}
          {mm.map((d, i) => (
            <DigitBox key={i} digit={d} />
          ))}
          {sep()}
          {ss.map((d, i) => (
            <DigitBox key={i} digit={d} />
          ))}
          {sep()}
          {cc.map((d, i) => (
            <DigitBox key={i} digit={d} />
          ))}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_22.displayName = 'Clock_26_12_22';

export default Clock_26_12_22;
