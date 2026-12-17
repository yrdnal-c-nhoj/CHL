// MediaClock.jsx
import React, { useRef, useState, useMemo } from 'react';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useClock } from '@/utils/hooks';
import bgVideo from '@/assets/images/25_images/25-10/25-10-18/total.mp4';
import fallbackImg from '@/assets/images/25_images/25-10/25-10-18/tot.webp';
import font_20251018 from '@/assets/fonts/25fonts/25-10-18-tot.ttf?url';
import styles from './Clock.module.css';

export const assets = [bgVideo, fallbackImg, font_20251018];

function MediaClock() {
  const [mediaReady, setMediaReady] = useState<boolean>(false);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const now = useClock();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Displayed clock time: HHMM
  const time = useMemo(() => {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}${mm}`;
  }, [now]);

  // Machine-readable timestamp with local offset (toISOString is UTC-only)
  const isoDateTime = useMemo(() => {
    const pad = (n: number) => String(n).padStart(2, '0');
    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? '+' : '-';
    const abs = Math.abs(offset);
    return (
      `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
      `T${pad(now.getHours())}:${pad(now.getMinutes())}:00` +
      `${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`
    );
  }, [now]);

  const backgroundShiftX = '49%';
  const backgroundShiftY = 'center';

  const fontConfigs = useMemo(
    () => [{ fontFamily: 'SereneFont', fontUrl: font_20251018 }],
    [],
  );

  useSuspenseFontLoader(fontConfigs);

  const handleVideoLoaded = () => setMediaReady(true);
  const handleVideoError = () => {
    console.warn('Video failed to load, switching to fallback image.');
    setVideoFailed(true);
  };
  const handleImageLoad = () => setMediaReady(true);

  return (
    <div
      style={{
        height: '100dvh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#F9F985FF',
      }}
    >
      <time dateTime={isoDateTime} className={styles.srOnly}>
        {now.toLocaleTimeString()}
      </time>

      {/* BACKGROUND MEDIA */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          src={bgVideo}
          muted
          autoPlay
          loop
          playsInline
          onLoadedData={handleVideoLoaded}
          onError={handleVideoError}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100dvh',
            width: '100vw',
            objectFit: 'cover',
            objectPosition: `${backgroundShiftX} ${backgroundShiftY}`,
            zIndex: 0,
          }}
        />
      ) : (
        <img
          decoding="async"
          loading="lazy"
          src={fallbackImg}
          alt="Total solar eclipse over a yellow-green sky"
          aria-hidden="true"
          onLoad={handleImageLoad}
          onError={() => setMediaReady(true)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100dvh',
            width: '100vw',
            objectFit: 'cover',
            objectPosition: `${backgroundShiftX} ${backgroundShiftY}`,
            zIndex: 0,
          }}
        />
      )}

      {/* CLOCK */}
      {mediaReady && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: '14dvh',
              fontWeight: 700,
              color: '#2B2626FF',
              textShadow: '0.25px -0.25px #F1E499FF',
              letterSpacing: '2.6dvh',
              fontFamily:
                "'SereneFont', ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', monospace",
              textAlign: 'center',
            }}
          >
            {time}
          </span>
        </div>
      )}
    </div>
  );
}

MediaClock.displayName = 'MediaClock';

export default MediaClock;
