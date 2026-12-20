import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';

import tvVideo from '@/assets/images/26_images/26-12/26-12-20/tv.mp4';
import styles from './Clock.module.css';

export const assets = [tvVideo];

const Clock_26_12_20 = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const time = useClock();

  return (
    <main className={styles.container}>
      <SRTime time={time} />
      <video
        className={styles.backgroundVideo}
        src={tvVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
      />
    </main>
  );
};

Clock_26_12_20.displayName = 'Clock_26_12_20';

export default Clock_26_12_20;
