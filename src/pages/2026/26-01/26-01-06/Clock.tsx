// src/components/PyramidzBackground.jsx
import { useEffect, useState } from 'react';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import backgroundImage from '@/assets/images/26_images/26-01/26-01-05/pyr.webp';
import gizaFont from '@/assets/fonts/26fonts/26-01-06-26-01-05-giza.otf?url';
import type { FontConfig } from '@/types/clock';
import { useClock } from '@/utils/hooks';

export const assets = [backgroundImage, gizaFont];

function PyramidzBackground() {
  const [bgReady, setBgReady] = useState<boolean>(false);
  const time = useClock();

  // Generate unique font-family name: Giza_20260107
  const dateStr = '20260107'; // JAN 07, 2026
  const uniqueFontFamily = `Giza_${dateStr}`;

  const fontConfigs: FontConfig[] = [
    {
      fontFamily: uniqueFontFamily,
      fontUrl: gizaFont,
    },
  ];

  useSuspenseFontLoader(fontConfigs);

  // Inject marquee styles (cleaned up on unmount)
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .pz-marquee-wrapper {
        display: flex;
        width: fit-content;
        animation: pz-marquee 1000s linear infinite;
        margin-top: 12vh;
      }
      .pz-marquee-group {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        white-space: nowrap;
        color: rgba(242, 208, 38, 0.04);
        font-family: '${uniqueFontFamily}', system-ui, sans-serif;
        font-size: 130vh;
        letter-spacing: -3vh;
        text-shadow:
          -1vh -1vh 0vh rgba(65, 106, 241, 0.29),
          1vh 1vh 0vh rgba(249, 200, 23, 0.12);
      }
      @keyframes pz-marquee {
        0%   { transform: translateX(0);    }
        100% { transform: translateX(-50%); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, [uniqueFontFamily]);

  // Preload background to avoid flash
  useEffect(() => {
    const img = new Image();
    const done = () => setBgReady(true);
    img.onload = done;
    img.onerror = done;
    img.src = backgroundImage;
  }, []);

  const timeString = time
    .toLocaleTimeString('en-US', {
      hour12: true,
      hour: 'numeric',
      minute: '2-digit',
    })
    .replace(/^0/, '')
    .replace(/\s+/g, '');

  // Block render until bg is confirmed loaded
  if (!bgReady) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100dvh',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        animation: 'pzFadeIn 125ms ease-out forwards',
      }}
    >
      <style>{`
        @keyframes pzFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .pz-background::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url(${backgroundImage});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          filter: brightness(0.7) contrast(1.5);
        }
      `}</style>
      <div
        className="pz-background"
        style={{ position: 'absolute', inset: 0 }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div className="pz-marquee-wrapper">
          <div className="pz-marquee-group">{timeString.repeat(20)}</div>
          <div className="pz-marquee-group">{timeString.repeat(20)}</div>
        </div>
      </div>
    </div>
  );
}

export default PyramidzBackground;
