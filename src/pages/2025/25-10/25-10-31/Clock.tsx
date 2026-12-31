import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks'; // Use useSmoothClock for millisecond precision
import { formatTime } from '@/utils/clockUtils'; // Keep formatTime for datetime attribute
import videoFile from '@/assets/images/25_images/25-10/25-10-31/mids.mp4';
import fallbackImg from '@/assets/images/25_images/25-10/25-10-31/midsun.webp';
import fontFile_2025_10_31 from '@/assets/fonts/25fonts/25-10-31-mi.otf?url';
import styles from './Clock.module.css';
export const assets = [videoFile, fallbackImg, fontFile_2025_10_31];

const Clock_25_10_31 = () => {
  const [ready, setReady] = useState<boolean>(false);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [showPlayButton, setShowPlayButton] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const time = useSmoothClock(); // Get Date object with millisecond updates

  // Helper to format numbers with leading zeros
  const pad = (num: number, length: number = 2) =>
    String(num).padStart(length, '0');

  const hours = pad(time.getHours());
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());
  const milliseconds = pad(Math.floor(time.getMilliseconds() / 10), 2); // Two digits for milliseconds
  const datetime = formatTime(time, '24h'); // Use formatTime utility for the datetime attribute
  const digits = `${hours}${minutes}${seconds}${milliseconds}`.split(''); // Concatenate as string then split

  const fontConfigs = useMemo(
    () => [{ fontFamily: 'CustomFont', fontUrl: fontFile_2025_10_31 }],
    [],
  );

  useSuspenseFontLoader(fontConfigs);

  // Preload assets: video, fallback image. The clock must always become
  // visible — never stay hidden waiting on the video, which can stall.
  useEffect(() => {
    let imageLoaded = false;
    let videoLoaded = false;
    let videoFailedLocal = false;

    // The clock shows as soon as the background (fallback image) is ready,
    // independent of the video — the video can stall without hiding the clock.
    const checkReady = () => {
      if (imageLoaded) setReady(true);
    };

    // Load fallback image (this is what guarantees the background + clock show)
    const img = new Image();
    img.src = fallbackImg;
    img.onload = () => {
      imageLoaded = true;
      checkReady();
    };
    img.onerror = () => {
      imageLoaded = true;
      checkReady();
    };

    // Handle video loading / failure (fallback image is the guaranteed bg)
    const v = videoRef.current;
    if (v) {
      const onLoadedData = () => {
        videoLoaded = true;
        checkReady();
      };
      const onError = () => {
        setVideoFailed(true);
        setShowPlayButton(true);
        videoLoaded = false;
        videoFailedLocal = true;
        checkReady();
      };
      v.addEventListener('loadeddata', onLoadedData);
      v.addEventListener('error', onError);

      const playPromise = v.play?.();
      if (playPromise) {
        playPromise.catch(() => setShowPlayButton(true));
      }

      return () => {
        v.removeEventListener('loadeddata', onLoadedData);
        v.removeEventListener('error', onError);
      };
    }
  }, [videoFailed]);

  const handlePlayClick = () => {
    const v = videoRef.current;
    if (v) {
      v.play()
        .then(() => setShowPlayButton(false))
        .catch(() => console.error('Manual play failed'));
    }
  };

  // Dynamic state-dependent values stay inline; static styles live in Clock.module.css.
  const containerStyle = {
    opacity: ready ? 1 : 0,
  };

  const videoStyle = {
    display: videoFailed ? 'none' : 'block',
  };

  const fallbackStyle = {
    backgroundImage: `url(${fallbackImg})`,
    display: videoFailed ? 'block' : 'none',
  };

  return (
    <main className={styles.container} style={containerStyle}>
      <video
        ref={videoRef}
        className={styles.video}
        style={videoStyle}
        loop
        muted
        playsInline
        autoPlay
        preload="auto"
      >
        <source src={videoFile} type="video/mp4" />
      </video>
      <div className={styles.fallback} style={fallbackStyle} aria-hidden />
      {showPlayButton && ready && (
        <button className={styles.playButton} onClick={handlePlayClick}>
          Play Video
        </button>
      )}
      {ready && (
        <time className={styles.clock} dateTime={datetime}>
          {digits.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </time>
      )}
    </main>
  );
};

Clock_25_10_31.displayName = 'Clock_25_10_31';
export default Clock_25_10_31;
