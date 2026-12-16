import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import fornaxImage from '@/assets/images/26_images/26-12/26-12-15/fornax.webp';
import styles from './Clock.module.css';

export const assets = [fornaxImage];

const Clock_26_12_15 = () => {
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
  const [zoomStartMs] = useState(() => time.getTime());

  const { hourAngle, minuteAngle, secondAngle, backgroundAngle, zoomScale } =
    useMemo(() => {
      const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
      const minutes = time.getMinutes() + seconds / 60;
      const hours = (time.getHours() % 12) + minutes / 60;

      // Zoom cycle: starts fully zoomed IN on open, pulls back to fully zoomed out, then in again, forever.
      // - Easing: cosine ease-in-out, so the push-out decelerates smoothly into the turn (no abrupt
      //   halt at fully zoomed out) and then accelerates smoothly back in.
      // - Cycle length is 30s total (15s out + 15s back in). Change `30` / `15` to adjust speed.
      // - Scale sweeps between `1 + ZOOM_AMOUNT` (fully zoomed in) and 1 (fully zoomed out).
      //   Increase ZOOM_AMOUNT to open closer in (e.g. 2 => opens at 3x, 3 => opens at 4x).
      const ZOOM_AMOUNT = 5;
      const elapsedSeconds = (time.getTime() - zoomStartMs) / 1000;
      const cycle = elapsedSeconds % 30; // 15s out, 15s back in
      const half = cycle < 15 ? cycle / 15 : (30 - cycle) / 15; // 0..1 within each half
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * half); // ease-in-out, zero velocity at the turn
      // eased: 0 at open (fully zoomed in) -> 1 (fully zoomed out) -> 0 (fully zoomed in again)
      return {
        hourAngle: hours * 30,
        minuteAngle: minutes * 6,
        // Positive so the second hand sweeps clockwise.
        secondAngle: seconds * 6,
        // Negative so the background image spins counterclockwise beneath it.
        backgroundAngle: -seconds * 6,
        zoomScale: 1 + (1 - eased) * ZOOM_AMOUNT,
      };
    }, [time, zoomStartMs]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <img
        src={fornaxImage}
        alt=""
        aria-hidden="true"
        className={styles.backgroundImage}
        style={
          {
            transform: `translate(-50%, -50%) rotate(${prefersReducedMotion ? 0 : backgroundAngle}deg) scale(${prefersReducedMotion ? 1 : zoomScale})`,
          } as React.CSSProperties
        }
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.analogClock}>
          <div
            className={`${styles.hand} ${styles.hourHand}`}
            style={{ '--angle': `${hourAngle}deg` } as React.CSSProperties}
          />
          <div
            className={`${styles.hand} ${styles.minuteHand}`}
            style={{ '--angle': `${minuteAngle}deg` } as React.CSSProperties}
          />
          <div
            className={`${styles.hand} ${styles.secondHand}`}
            style={{ '--angle': `${secondAngle}deg` } as React.CSSProperties}
          />
        </div>
      </div>
    </main>
  );
};

Clock_26_12_15.displayName = 'Clock_26_12_15';

export default Clock_26_12_15;
