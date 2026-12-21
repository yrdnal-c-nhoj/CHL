import { useEffect, useRef, useState } from 'react';
import SRTime from '@/components/SRTime';
import { useClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

import clothoVideo from '@/assets/images/26_images/26-12/26-12-16/ebb.mp4';
import netImage from '@/assets/images/26_images/26-12/26-12-16/net.png';
import font from '@/assets/fonts/26fonts/26-12-16.otf?url';
import styles from './Clock.module.css';

export const assets = [clothoVideo, netImage, font];

const FONT: FontConfig = { fontFamily: 'ClockFont_26_12_16', fontUrl: font };

const DEFAULT_OVERLAY_DURATION = 30.68901;

const Clock_26_12_16 = () => {
  useSuspenseFontLoader([FONT]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [overlayDuration, setOverlayDuration] = useState(
    DEFAULT_OVERLAY_DURATION,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [prefersReducedMotion]);

  const time = useClock();
  const hours = String(time.getHours() % 12 || 12).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const meridiem = time.getHours() < 12 ? 'AM' : 'PM';

  const handleLoadedMetadata = () => {
    const duration = videoRef.current?.duration;
    if (duration && Number.isFinite(duration) && duration > 0) {
      setOverlayDuration(duration);
    }
  };

  return (
    <main className={styles.container}>
      <SRTime
        time={time}
        formatOptions={{ hour: '2-digit', minute: '2-digit', hour12: true }}
      />
      <video
        ref={videoRef}
        className={styles.backgroundVideo}
        src={clothoVideo}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        aria-hidden="true"
        onLoadedMetadata={handleLoadedMetadata}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {hours}
          <span className={styles.colon}>:</span>
          {minutes}
          <span className={styles.meridiem}>{meridiem}</span>
        </div>
      </div>
      <img
        className={styles.netOverlay}
        src={netImage}
        alt=""
        aria-hidden="true"
        style={
          { '--overlay-duration': `${overlayDuration}s` } as React.CSSProperties
        }
      />
    </main>
  );
};

Clock_26_12_16.displayName = 'Clock_26_12_16';

export default Clock_26_12_16;
