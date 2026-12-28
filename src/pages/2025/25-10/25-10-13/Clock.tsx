import { useSmoothClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';
import type { CSSProperties } from 'react';
import { useState, useEffect, useMemo } from 'react';

import bgImage2 from '@/assets/images/25_images/25-10/25-10-13/ro.jpeg';
import bgImage from '@/assets/images/25_images/25-10/25-10-13/roundhay.webp';
import roundhayFont from '@/assets/fonts/25fonts/25-10-13-rou.ttf?url';
import ifont25100013 from '@/assets/fonts/25fonts/25-10-13-line.otf?url';

import styles from './Clock.module.css';

export const assets = [bgImage, bgImage2, roundhayFont, ifont25100013];

const roundhayFontConfig: FontConfig = {
  fontFamily: 'RoundhayFont_25_10_13',
  fontUrl: roundhayFont,
};

const lineFontConfig: FontConfig = {
  fontFamily: 'Ifont_25_10_13',
  fontUrl: ifont25100013,
};

const Clock_25_10_13 = () => {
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

  const now = useSmoothClock(prefersReducedMotion ? 1000 : 25);
  useSuspenseFontLoader([roundhayFontConfig, lineFontConfig]);

  const fontSizeVH = 4;
  const dividerScale = 1.4;

  const z = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  const hours24 = now.getHours();
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const milliseconds = Math.floor(now.getMilliseconds() / 10)
    .toString()
    .padStart(2, '0');
  const isAM = hours24 < 12;

  const cssVars = useMemo(
    () =>
      ({
        '--bg-image': `url(${bgImage})`,
        '--bg-image2': `url(${bgImage2})`,
        '--font-size': `${fontSizeVH}vh`,
        '--digit-width': `${fontSizeVH * 0.65}vh`,
        '--divider-size': `${fontSizeVH * dividerScale}vh`,
      }) as CSSProperties & Record<string, string>,
    [],
  );

  const renderDigits = (value: number | string) => (
    <div className={styles.digitsRow}>
      {String(value)
        .split('')
        .map((digit, i) => (
          <div key={i} className={styles.digitBox}>
            {digit}
          </div>
        ))}
    </div>
  );

  return (
    <div className={styles.container} style={cssVars}>
      <div className={styles.bg} aria-hidden="true" />
      <SRTime time={now} />
      <div className={styles.column}>
        <div className={styles.divider}>u</div>
        <div className={styles.line}>{renderDigits(z(hours12))}</div>
        <div className={styles.line}>{renderDigits(z(minutes))}</div>
        <div className={styles.line}>{renderDigits(z(seconds))}</div>
        <div className={styles.line}>{renderDigits(milliseconds)}</div>
        <div className={styles.line}>
          <div className={`${styles.digitBox} ${styles.amPm}`}>
            {isAM ? 'Ante Meridiem' : 'Post Meridiem'}
          </div>
        </div>
        <div className={styles.divider}>W</div>
      </div>
    </div>
  );
};

export default Clock_25_10_13;
Clock_25_10_13.displayName = 'Clock_25_10_13';
