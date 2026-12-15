import React from 'react';
import boneFont from '@/assets/fonts/25fonts/25-06-25-bone.ttf';
import bone from '@/assets/images/25_images/25-06/25-06-25/bone.png';
import bone1 from '@/assets/images/25_images/25-06/25-06-25/bone1.png';
import bone2 from '@/assets/images/25_images/25-06/25-06-25/bone2.png';
import bgImage from '@/assets/images/25_images/25-06/25-06-25/bon.png';
import { useClock } from '@/utils/hooks';

export const assets = [boneFont, bone, bone1, bone2, bgImage];

const BoneClock = () => {
  const time = useClock();
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  const numbers = Array.from({ length: 12 }, (_, index) => {
    const value = index + 1;
    const angle = (value - 3) * 30 * (Math.PI / 180);
    const radius = 45;
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    return { value, x, y };
  });

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        background: '#757272',
        height: '100dvh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <style>{`
        @font-face {
          font-family: 'bone';
          src: url(${boneFont}) format('truetype');
        }

        .bgImage {
          position: fixed;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 200vw;
          height: 100dvh;
          z-index: 0;
          filter: brightness(120%);
          pointer-events: none;
        }
      `}</style>

      <img
        decoding="async"
        loading="lazy"
        src={bgImage}
        className="bgImage"
        alt="background"
      />

      <div
        style={{
          position: 'relative',
          width: '15rem',
          height: '15rem',
          borderRadius: '50%',
          zIndex: 5,
        }}
      >
        {numbers.map(({ value, x, y }) => (
          <span
            key={value}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              fontSize: '3.5rem',
              fontFamily: 'bone, sans-serif',
              color: 'rgb(223, 213, 187)',
              textShadow: '#1b1b1a 1px 1px 0px, #141412 -1px -1px 0px',
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            {value}
          </span>
        ))}

        <img
          decoding="async"
          loading="lazy"
          src={bone2}
          className="hand-img"
          alt="hour hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${hourDeg}deg)`,
            height: '4rem',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        />

        <img
          decoding="async"
          loading="lazy"
          src={bone1}
          className="hand-img"
          alt="minute hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${minuteDeg}deg)`,
            height: '7rem',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        <img
          decoding="async"
          loading="lazy"
          src={bone}
          className="hand-img"
          alt="second hand"
          style={{
            position: 'absolute',
            bottom: '50%',
            left: '50%',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${secondDeg}deg)`,
            height: '8rem',
            filter: 'brightness(0.8) contrast(1.3)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
        />
      </div>
    </div>
  );
};

export default BoneClock;
