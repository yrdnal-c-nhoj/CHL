import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useState, useEffect } from 'react';

import harvestLaptop from '@/assets/images/26_images/26-12/26-12-06/harvest_laptop.mp4';
import harvestPhone from '@/assets/images/26_images/26-12/26-12-06/harvest_phone.mp4';

export const assets = [harvestLaptop, harvestPhone];

import styles from './Clock.module.css';

const Clock_26_12_06 = () => {
  const [_prefersReducedMotion, setPrefersReducedMotion] = useState(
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

  // Load Orbitron font from Google Fonts
  useEffect(() => {
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = 'https://fonts.gstatic.com';
    preconnect.crossOrigin = 'anonymous';

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href =
      'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap';

    document.head.append(preconnect, stylesheet);
    return () => {
      preconnect.remove();
      stylesheet.remove();
    };
  }, []);

  const time = useSmoothClock();

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const isPM = hours >= 12;
  const hour12 = hours % 12 || 12;

  const items = [
    Math.floor(hour12 / 10).toString(), // tens of hours
    (hour12 % 10).toString(), // ones of hours
    Math.floor(minutes / 10).toString(), // tens of minutes
    (minutes % 10).toString(), // ones of minutes
    Math.floor(seconds / 10).toString(), // tens of seconds
    (seconds % 10).toString(), // ones of seconds
    isPM ? 'P' : 'A', // A or P
    'M', // M
  ];

  return (
    <main className={styles.container}>
      {!_prefersReducedMotion && (
        <>
          <video
            className={styles.backgroundVideoLaptop}
            src={harvestLaptop}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
          <video
            className={styles.backgroundVideoPhone}
            src={harvestPhone}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
        </>
      )}
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {items.map((item, index) => (
            <div key={index} className={styles.timeItem}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_06.displayName = 'Clock_26_12_06';

export default Clock_26_12_06;
