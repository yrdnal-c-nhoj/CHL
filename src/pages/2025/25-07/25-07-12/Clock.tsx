import React, { useEffect, useRef } from 'react';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import fibFont from '@/assets/fonts/25fonts/25-07-12-fib.otf';
import fibImage from '@/assets/images/25_images/25-07/25-07-12/fib.gif';
export const assets = [fibFont, fibImage];

const FibonacciClock = () => {
  const time = useSmoothClock();
  const hourHandRef = useRef<HTMLDivElement>(null);
  const minuteHandRef = useRef<HTMLDivElement>(null);
  const secondHandRef = useRef<HTMLDivElement>(null);

  // Standardized font loading with font-display: swap to avoid FOUC
  const fontConfigs = [
    {
      fontFamily: 'fib',
      fontUrl: fibFont,
      options: {
        weight: 'normal',
        style: 'normal',
      },
    },
  ];
  useSuspenseFontLoader(fontConfigs);

  const fontFace = `
    /* Font loading handled by useSuspenseFontLoader */
  `;

  const numbers = [
    { angle: 30, value: '0' },
    { angle: 60, value: '1' },
    { angle: 90, value: '1' },
    { angle: 120, value: '2' },
    { angle: 150, value: '3' },
    { angle: 180, value: '5' },
    { angle: 210, value: '8' },
    { angle: 240, value: '13' },
    { angle: 270, value: '21' },
    { angle: 300, value: '34' },
    { angle: 330, value: '55' },
    { angle: 0, value: '89' },
  ];

  // Update clock hands using requestAnimationFrame for smooth motion
  useEffect(() => {
    let animationFrameId: number;

    const updateClock = () => {
      const ms = time.getMilliseconds();
      const second = time.getSeconds() + ms / 1000;
      const minute = time.getMinutes() + second / 60;
      const hour = time.getHours() + minute / 60;

      if (hourHandRef.current) {
        hourHandRef.current.style.transform = `translateX(-50%) rotate(${(hour % 12) * 30}deg)`;
      }
      if (minuteHandRef.current) {
        minuteHandRef.current.style.transform = `translateX(-50%) rotate(${minute * 6}deg)`;
      }
      if (secondHandRef.current) {
        secondHandRef.current.style.transform = `translateX(-50%) rotate(${second * 6}deg)`;
      }

      animationFrameId = requestAnimationFrame(updateClock);
    };

    animationFrameId = requestAnimationFrame(updateClock);
    return () => cancelAnimationFrame(animationFrameId);
  }, [time]);

  return (
    <div
      style={{
        margin: 0,
        height: '100dvh',
        width: '100vw',
        backgroundColor: '#cac7c7',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <style>{fontFace}</style>
      <img
        decoding="async"
        loading="lazy"
        src={fibImage}
        alt="background"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '150vmax',
          height: '150vmax',
          objectFit: 'cover',
          filter: 'contrast(0.3) brightness(1.6) saturate(0.2)',
          zIndex: 1,
          animation: 'slow-rotate 60s linear infinite',
          transformOrigin: 'center center',
          transform: 'translate(-50%, -50%) scale(-1, -1)',
        }}
      />
      <div
        style={{
          width: '40dvh',
          height: '40dvh',
          borderRadius: '50%',
          position: 'relative',
          zIndex: 3,
        }}
      >
        {numbers.map(({ angle, value }, i) => (
          <div
            key={i}
            className="number"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'center',
              fontFamily: 'fib',
              fontSize: '1.7rem',
              color: '#171715',
              textShadow: '0.15rem 0.04rem #f1c72f',
            }}
          >
            <div
              style={{
                position: 'absolute',
                transform: 'translate(-50%, -21dvh)',
              }}
            >
              {value}
            </div>
          </div>
        ))}

        <div
          ref={hourHandRef}
          className="hand hour-hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            width: '0.7dvh',
            height: '6.5dvh',
            backgroundColor: '#191918',
            transformOrigin: 'bottom center',
            borderRadius: '0.3dvh',
            filter: 'drop-shadow(0.15rem 0.04rem rgb(231, 196, 23))',
            transform: 'translateX(-50%) rotate(0deg)',
          }}
        />
        <div
          ref={minuteHandRef}
          className="hand minute-hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            width: '0.5dvh',
            height: '13dvh',
            backgroundColor: '#191918',
            transformOrigin: 'bottom center',
            borderRadius: '0.25dvh',
            filter: 'drop-shadow(0.15rem 0.04rem rgb(231, 196, 23))',
            transform: 'translateX(-50%) rotate(0deg)',
          }}
        />
        <div
          ref={secondHandRef}
          className="hand second-hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            width: '0.2dvh',
            height: '8dvh',
            backgroundColor: '#191918',
            transformOrigin: 'bottom center',
            borderRadius: '0.2dvh',
            filter: 'drop-shadow(0.15rem 0.04rem rgb(231, 196, 23))',
            transform: 'translateX(-50%) rotate(0deg)',
          }}
        />
        <div
          style={{
            width: '2.6dvh',
            height: '2.6dvh',
            borderRadius: '50%',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.1,
            backgroundColor: '#000',
          }}
        />
      </div>
      <time
        dateTime={time.toISOString()}
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {time.toLocaleTimeString()}
      </time>
      <style>{`
        @keyframes slow-rotate {
          0% { transform: translate(-50%, -50%) scale(-1, -1) rotate(0deg); }
          100% { transform: translate(-50%, -50%) scale(-1, -1) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FibonacciClock;
FibonacciClock.displayName = 'Clock_25_07_12';
