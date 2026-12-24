import SRTime from '@/components/SRTime';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo, useState, useEffect } from 'react';

import styles from './Clock.module.css';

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

  const digitalTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  // Two identical copies of the digit stream, side by side.
  // Animating translateX(-50%) shifts by exactly one copy width, so the loop
  // is seamless even as the live seconds tick forward (both copies render the
  // same time at any instant).
  const stream = useMemo(() => {
    const copies: React.ReactNode[] = [];
    for (let c = 0; c < 2; c++) {
      const group = digitalTime.split('').map((char, i) => (
        <span key={`${c}-${i}`} className={styles.streamDigit}>
          {char}
        </span>
      ));
      copies.push(
        <span key={c} className={styles.streamCopy}>
          {group}
        </span>,
      );
    }
    return copies;
  }, [digitalTime]);

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div
          className={styles.streamTrack}
          style={{
            animationPlayState: prefersReducedMotion ? 'paused' : 'running',
          }}
        >
          {stream}
        </div>
      </div>
    </main>
  );
};

Clock_26_12_24.displayName = 'Clock_26_12_24';

export default Clock_26_12_24;
