import React, { useState, useEffect, useRef } from 'react';

import { useSmoothClock } from '@/utils/hooks';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';

// === Local assets ===
import bg1 from '@/assets/images/26_images/26-01/26-01-01/fan.webp';
import myFontUrl from '@/assets/fonts/26fonts/26-01-01-fan.otf';
export const assets = [bg1, myFontUrl];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_01_01',
  fontUrl: myFontUrl,
};

const InvertedClock = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useSmoothClock(); // Request higher precision for smooth hands
  const secondHandRef = useRef<HTMLDivElement>(null);
  const minHandRef = useRef<HTMLDivElement>(null);
  const hourHandRef = useRef<HTMLDivElement>(null);
  const [bgReady, setBgReady] = useState<boolean>(false);

  useEffect(() => {
    const now = time;
    const ms = now.getMilliseconds();
    const seconds = now.getSeconds() + ms / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = now.getHours() + minutes / 60;

    const secondsDegrees = (seconds / 60) * 360 - 90;
    const minsDegrees = (minutes / 60) * 360 - 90;
    const hourDegrees = (hours / 12) * 360 - 90;

    if (secondHandRef.current)
      secondHandRef.current.style.transform = `translateY(-50%) rotate(${secondsDegrees}deg)`;
    if (minHandRef.current)
      minHandRef.current.style.transform = `translateY(-50%) rotate(${minsDegrees}deg)`;
    if (hourHandRef.current)
      hourHandRef.current.style.transform = `translateY(-50%) rotate(${hourDegrees}deg)`;
  }, [time]);

  // Preload background to avoid flashing
  useEffect(() => {
    const img = new Image();
    const done = () => setBgReady(true);
    img.onload = done;
    img.onerror = done;
    img.src = bg1;
    // Use a second Image load as fallback instead of setTimeout
    const fallbackImg = new Image();
    fallbackImg.onload = done;
    fallbackImg.onerror = done;
    fallbackImg.src = bg1;
    return () => {
      // Cleanup handled by browser
    };
  }, []);

  const containerStyle = {
    position: 'relative',
    width: '100vw',
    height: '100dvh',
    overflow: 'hidden',
    backgroundColor: '#000',
    display: 'flex', // Added for layout centering
    alignItems: 'center', // Centers vertically
    justifyContent: 'center', // Centers horizontally
    opacity: bgReady ? 1 : 0,
    transition: 'opacity 0.3s ease-in-out',
    visibility: bgReady ? 'visible' : 'hidden',
  };

  const bgMediaStyle = {
    position: 'absolute',
    inset: 0,
    backgroundImage: `url(${bg1})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    zIndex: 0,
    filter:
      'grayscale(1) brightness(1.2) sepia(1) hue-rotate(-510deg) saturate(9)',
    // filter: 'contrast(1.7)', // Add contrast and brightness filters to background only
  };

  const clockOverlayStyle = {
    position: 'relative', // Relative to the flex container
    zIndex: 1,
    mixBlendMode: 'difference',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    width: '100%',
    height: '100%',
  };

  const clockFaceStyle = {
    position: 'relative',
    width: '50dvh', // Larger container to accommodate numbers without clipping
    height: '50dvh',
  };

  const handBaseStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    backgroundColor: 'white',
    transformOrigin: '0% 50%', // Rotate from the center of the clock
    borderRadius: '10px',
  };

  const numberStyle = (i) => {
    // Math.PI / 6 = 30 degrees per number
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const radius = 18; // Reduced distance from center in vh to move digits closer
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);

    return {
      position: 'absolute',
      top: `calc(50% + ${y}vh)`,
      left: `calc(50% + ${x}vh)`,
      transform: 'translate(-50%, -50%)',
      fontFamily: 'ClockFont_26_01_01, sans-serif',
      fontSize: '7dvh',
      color: 'white',
      lineHeight: 1,
      userSelect: 'none',
    };
  };

  return (
    <div style={containerStyle}>
      <div style={bgMediaStyle} />

      <div style={clockOverlayStyle}>
        <div style={clockFaceStyle}>
          {/* Numbers 1-12 */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
            <div key={num} style={numberStyle(num)}>
              {num}
            </div>
          ))}

          {/* Hands centered with transformOrigin at the center of the face */}
          <div
            ref={hourHandRef}
            style={{
              ...handBaseStyle,
              width: '18dvh',
              height: '2dvh',
              zIndex: 10,
            }}
          />
          <div
            ref={minHandRef}
            style={{
              ...handBaseStyle,
              width: '24dvh',
              height: '1.2dvh',
              zIndex: 11,
            }}
          />
          <div
            ref={secondHandRef}
            style={{
              ...handBaseStyle,
              width: '28dvh',
              height: '0.4dvh',
              zIndex: 12,
            }}
          />

          {/* Optional: Center Pin to hide the joint */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '2dvh',
              height: '2dvh',
              borderRadius: '50%',
              backgroundColor: 'white',
              zIndex: 15,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default InvertedClock;
InvertedClock.displayName = 'Clock_26_01_01';
