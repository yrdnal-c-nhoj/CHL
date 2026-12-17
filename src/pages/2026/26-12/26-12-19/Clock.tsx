import { useEffect, useMemo, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';

import droneVideo from '@/assets/images/26_images/26-12/26-12-19/drone.mp4';
import styles from './Clock.module.css';

export const assets = [droneVideo];

type ClockCopy = {
  id: number;
  baseLeft: number;
  baseTop: number;
  scale: number;
  phaseX1: number;
  phaseY1: number;
  phaseX2: number;
  phaseY2: number;
  speedX1: number;
  speedY1: number;
  speedX2: number;
  speedY2: number;
};

const makeCopies = (): ClockCopy[] => {
  const count = 10 + Math.floor(Math.random() * 3);
  return Array.from({ length: count }, (_, id) => ({
    id,
    baseLeft: 20 + Math.random() * 60,
    baseTop: 20 + Math.random() * 60,
    scale: 0.45 + Math.random() * 0.3,
    phaseX1: Math.random() * Math.PI * 2,
    phaseY1: Math.random() * Math.PI * 2,
    phaseX2: Math.random() * Math.PI * 2,
    phaseY2: Math.random() * Math.PI * 2,
    speedX1: 0.18 + Math.random() * 0.2,
    speedY1: 0.16 + Math.random() * 0.2,
    speedX2: 0.09 + Math.random() * 0.12,
    speedY2: 0.1 + Math.random() * 0.12,
  }));
};

const Clock_26_12_19 = () => {
  const [copies] = useState<ClockCopy[]>(makeCopies);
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

  const { hourAngle, minuteAngle, secondAngle } = useMemo(() => {
    const ms = time.getMilliseconds();
    const seconds = time.getSeconds() + ms / 1000;
    const minutes = time.getMinutes() + seconds / 60;
    const hours = (time.getHours() % 12) + minutes / 60;
    return {
      hourAngle: hours * 30,
      minuteAngle: minutes * 6,
      secondAngle: seconds * 6,
    };
  }, [time]);

  const t = time.getTime() / 1000;

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <video
        className={styles.backgroundVideo}
        src={droneVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      {copies.map((copy) => {
        const driftX = prefersReducedMotion
          ? 0
          : Math.sin(t * copy.speedX1 + copy.phaseX1) * 14 +
            Math.sin(t * copy.speedX2 + copy.phaseX2) * 7;
        const driftY = prefersReducedMotion
          ? 0
          : Math.sin(t * copy.speedY1 + copy.phaseY1) * 12 +
            Math.sin(t * copy.speedY2 + copy.phaseY2) * 6;
        const margin = 12 + copy.scale * 10;
        const left = Math.min(
          100 - margin,
          Math.max(margin, copy.baseLeft + driftX),
        );
        const top = Math.min(
          100 - margin,
          Math.max(margin, copy.baseTop + driftY),
        );

        return (
          <div
            key={copy.id}
            className={styles.clockWrapper}
            aria-hidden="true"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: `translate(-50%, -50%) scale(${copy.scale})`,
            }}
          >
            <div className={styles.analogClock}>
              <div className={styles.twelveMarker} />
              <div
                className={`${styles.hand} ${styles.hourHand}`}
                style={{ '--angle': `${hourAngle}deg` } as React.CSSProperties}
              />
              <div
                className={`${styles.hand} ${styles.minuteHand}`}
                style={
                  { '--angle': `${minuteAngle}deg` } as React.CSSProperties
                }
              />
              <div
                className={`${styles.hand} ${styles.secondHand}`}
                style={
                  { '--angle': `${secondAngle}deg` } as React.CSSProperties
                }
              />
              <div className={styles.centerPin} />
            </div>
          </div>
        );
      })}
    </main>
  );
};

Clock_26_12_19.displayName = 'Clock_26_12_19';

export default Clock_26_12_19;
