import React from 'react';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import stretchFont from '@/assets/fonts/25fonts/25-06-29-stretch.ttf';
import { useClock } from '@/utils/hooks';
export const assets = [stretchFont];

const StretchClock = () => {
  const time = useClock();
  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');

  // Standardized font loading with font-display: swap to avoid FOUC
  const fontConfigs = [
    {
      fontFamily: 'stretch',
      fontUrl: stretchFont,
      options: {
        weight: 'normal',
        style: 'normal',
      },
    },
  ];
  useSuspenseFontLoader(fontConfigs);

  const clockStyle = {
    height: '100dvh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundImage:
      'repeating-linear-gradient(335deg, #07bb4f 0, #e51a8a 0.2px, transparent 0, transparent 50%)',
    backgroundSize: '1.1vw 1.1vw',
    backgroundColor: '#bbcdc4',
    position: 'relative' as const,
    fontSize: '4rem',
  };

  const baseTimeUnitStyle = (
    color: string,
    opacity: number,
    zIndex: number,
  ) => ({
    fontFamily: 'stretch',
    position: 'absolute' as const,
    width: '100%',
    height: '100%',
    fontSize: '7rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    lineHeight: 1,
    textAlign: 'center' as const,
    overflow: 'hidden',
    margin: 0,
    padding: 0,
    color,
    opacity,
    zIndex,
  });

  const spanStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transform: 'scale(3.5, 2) skew(30deg)',
    width: '100%',
    height: '100%',
    lineHeight: 1,
  };

  return (
    <div style={clockStyle}>
      <div style={baseTimeUnitStyle('#090213', 1, 1)}>
        <span key={hours} style={spanStyle} className="morph">
          {hours}
        </span>
      </div>
      <div style={baseTimeUnitStyle('#76f705', 0.8, 2)}>
        <span key={minutes} style={spanStyle} className="morph">
          {minutes}
        </span>
      </div>
      <div style={baseTimeUnitStyle('#eefa03', 0.6, 3)}>
        <span key={seconds} style={spanStyle} className="morph">
          {seconds}
        </span>
      </div>
      <style>{`
        @keyframes morph {
          0% {
            transform: scale(3.5, 2) skew(40deg) rotateX(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(3.0, 1.5) skew(20deg) rotateX(45deg);
            opacity: 0.5;
          }
          100% {
            transform: scale(3.5, 2) skew(30deg) rotateX(0deg);
            opacity: 1;
          }
        }

        .morph {
          animation: morph 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default StretchClock;
