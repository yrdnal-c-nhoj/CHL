import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import styles from './Clock.module.css';

// Two rings marching around the viewport perimeter: hours on the outer ring,
// minutes on the inner ring. 50 clocks on each ring.
const RING_COUNT = 50;
const DURATION_S = 20;

const Clock_26_12_24 = () => {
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

  const hours = time.toLocaleTimeString([], {
    hour: '2-digit',
    hourCycle: 'h23',
  });
  const minutes = time.toLocaleTimeString([], {
    minute: '2-digit',
  });

  const outerCards = useMemo(() => {
    const items: React.ReactNode[] = [];
    for (let i = 0; i < RING_COUNT; i++) {
      const delay = (i * DURATION_S) / RING_COUNT;
      items.push(
        <div
          key={`h-${i}`}
          className={styles.clockCard}
          data-ring="outer"
          style={
            {
              '--delay': `-${delay}s`,
              animationPlayState: prefersReducedMotion ? 'paused' : 'running',
            } as React.CSSProperties & Record<string, string>
          }
        >
          <div className={styles.clockFace}>{hours}</div>
        </div>,
      );
    }
    return items;
  }, [hours, prefersReducedMotion]);

  const innerCards = useMemo(() => {
    const items: React.ReactNode[] = [];
    for (let i = 0; i < RING_COUNT; i++) {
      const delay = (i * DURATION_S) / RING_COUNT;
      items.push(
        <div
          key={`m-${i}`}
          className={styles.clockCard}
          data-ring="inner"
          style={
            {
              '--delay': `-${delay}s`,
              animationPlayState: prefersReducedMotion ? 'paused' : 'running',
            } as React.CSSProperties & Record<string, string>
          }
        >
          <div className={styles.clockFace}>{minutes}</div>
        </div>,
      );
    }
    return items;
  }, [minutes, prefersReducedMotion]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.perimeterTrack}>
          {outerCards}
          {innerCards}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_24.displayName = 'Clock_26_12_24';

export default Clock_26_12_24;
