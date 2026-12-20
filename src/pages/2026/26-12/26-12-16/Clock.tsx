import { useCallback, useEffect, useRef, useState } from 'react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastVideoTimeRef = useRef(0);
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

  const [videoReady, setVideoReady] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);
  const [fadeDuration, setFadeDuration] = useState(30.68901);
  const time = useSmoothClock(prefersReducedMotion ? 1000 : 16);
  const hours = String(time.getHours() % 12 || 12).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const meridiem = time.getHours() < 12 ? 'AM' : 'PM';

  const syncFadeDuration = useCallback(() => {
    const duration = videoRef.current?.duration;
    if (duration && Number.isFinite(duration) && duration > 0) {
      setFadeDuration(duration);
    }
  }, []);

  const startFade = useCallback(() => {
    syncFadeDuration();
    setVideoReady(true);
    setFadeKey((k) => k + 1);
  }, [syncFadeDuration]);

  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) startFade();
  }, [startFade]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.currentTime < lastVideoTimeRef.current - 0.5) {
      startFade();
    }
    lastVideoTimeRef.current = video.currentTime;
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
        onLoadedData={startFade}
        onPlaying={startFade}
        onTimeUpdate={handleTimeUpdate}
      />
      <div className={styles.clockWrapper} aria-hidden="true">
        <div className={styles.digitalClock}>
          {[...hours].map((char, i) => (
            <span key={`h${i}`} className={styles.digit}>
              {char}
            </span>
          ))}
          <span className={styles.colon}>:</span>
          {[...minutes].map((char, i) => (
            <span key={`m${i}`} className={styles.digit}>
              {char}
            </span>
          ))}
          <span className={styles.meridiem}>{meridiem}</span>
        </div>
      </div>
      <img
        key={fadeKey}
        className={`${styles.netOverlay} ${videoReady || prefersReducedMotion ? styles.netOverlayActive : ''}`}
        src={netImage}
        alt=""
        aria-hidden="true"
        style={{ animationDuration: `${fadeDuration}s` }}
      />
    </main>
  );
};

Clock_26_12_16.displayName = 'Clock_26_12_16';

export default Clock_26_12_16;
