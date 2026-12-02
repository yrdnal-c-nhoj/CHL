import SRTime from '@/components/SRTime';
import type { FontConfig } from '@/types/clock';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import { useSmoothClock } from '@/utils/hooks';
import { useMemo } from 'react';
import styles from './Clock.module.css';

import bg2 from '@/assets/images/26_images/26-01/26-01-11/flam4.webp';
import bg1 from '@/assets/images/26_images/26-01/26-01-11/flaa.webp';
import font from '@/assets/fonts/26fonts/26-01-11-flam.ttf?url';
import hourHandImg from '@/assets/images/26_images/26-01/26-01-11/leg1.webp';
import minuteHandImg from '@/assets/images/26_images/26-01/26-01-11/leg2.webp';
import secondHandImg from '@/assets/images/26_images/26-01/26-01-11/flam.webp';

export const assets = [
  bg2,
  bg1,
  font,
  hourHandImg,
  minuteHandImg,
  secondHandImg,
];

const fontConfig: FontConfig = {
  fontFamily: 'ClockFont_26_01_11',
  fontUrl: font,
};

const CONFIG = {
  clockSize: 'min(90vw, 90dvh)',
  numeralRadius: 43,
} as const;

const NUMERAL_POSITIONS = [
  { text: '12', deg: 0 },
  { text: '1', deg: 30 },
  { text: '2', deg: 60 },
  { text: '3', deg: 90 },
  { text: '4', deg: 120 },
  { text: '5', deg: 150 },
  { text: '6', deg: 180 },
  { text: '7', deg: 210 },
  { text: '8', deg: 240 },
  { text: '9', deg: 270 },
  { text: '10', deg: 300 },
  { text: '11', deg: 330 },
].map(({ text, deg }) => {
  const rad = (deg - 90) * (Math.PI / 180);
  return {
    text,
    x: 50 + CONFIG.numeralRadius * Math.cos(rad),
    y: 50 + CONFIG.numeralRadius * Math.sin(rad),
  };
});

const HAND_CONFIG = [
  {
    img: secondHandImg,
    height: 'clamp(200px, 55vw, 350px)',
    zIndex: 12,
    flip: true,
    reverse: true,
  },
  {
    img: minuteHandImg,
    height: 'clamp(150px, 48vw, 300px)',
    zIndex: 11,
    flip: false,
    reverse: false,
  },
  {
    img: hourHandImg,
    height: 'clamp(100px, 29vw, 180px)',
    zIndex: 10,
    flip: false,
    reverse: false,
  },
] as const;

const Clock_26_01_11 = () => {
  useSuspenseFontLoader([fontConfig]);

  const time = useSmoothClock(16);

  const angles = useMemo(() => {
    const ms = time.getMilliseconds();
    const s = time.getSeconds() + ms / 1000;
    const m = time.getMinutes() + s / 60;
    const h = (time.getHours() % 12) + m / 60;
    return { second: s * 6, minute: m * 6, hour: h * 30 };
  }, [time]);

  return (
    <main className={styles.container}>
      <div className={styles.background}>
        <div
          className={`${styles.bgLayer} ${styles['bgLayer--1']}`}
          style={{ '--bg-image': `url(${bg2})` }}
        />
        <div
          className={`${styles.bgLayer} ${styles['bgLayer--2']}`}
          style={{ '--bg-image': `url(${bg1})` }}
        />
      </div>

      <div
        className={styles.clockFace}
        style={{ '--clock-size': CONFIG.clockSize }}
      >
        {NUMERAL_POSITIONS.map((p, i) => (
          <div
            key={i}
            className={styles.numeral}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {p.text}
          </div>
        ))}

        <div className={styles.hands}>
          {HAND_CONFIG.map((hand, i) => (
            <img
              key={i}
              className={styles.hand}
              src={hand.img}
              alt=""
              draggable={false}
              style={
                {
                  '--hand-height': hand.height,
                  '--hand-zindex': hand.zIndex,
                  '--hand-rotation': `${i === 0 ? angles.second : i === 1 ? angles.minute : angles.hour}deg`,
                  '--hand-flip': hand.flip ? -1 : 1,
                } as React.CSSProperties & Record<string, string | number>
              }
            />
          ))}
        </div>
      </div>

      <SRTime time={time} />
    </main>
  );
};

Clock_26_01_11.displayName = 'Clock_26_01_11';

export default Clock_26_01_11;
