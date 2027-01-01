import { useClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import { useSuspenseFontLoader } from '@/utils/fontLoader';
import type { FontConfig } from '@/types/clock';
import backgroundVideo from '@/assets/images/27_images/27-01/27-01-01/ship.mp4';
import clockFont from '@/assets/fonts/27fonts/27-01-01.ttf?url';
import styles from './Clock.module.css';

export const assets = [backgroundVideo, clockFont];

const fontConfigs: FontConfig[] = [
  { fontFamily: 'ClockFont_27_01_01', fontUrl: clockFont },
];

const Clock_27_01_01 = () => {
  useSuspenseFontLoader(fontConfigs);
  const time = useClock();

  const pad = (n: number) => n.toString().padStart(2, '0');
  const timeString = `${pad(time.getHours())}:${pad(time.getMinutes())}`;

  return (
    <main className={styles.container}>
      <video
        src={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={styles.backgroundVideo}
      />
      <SRTime time={time} />
      <div className={styles.content} aria-hidden="true">
        {timeString.split('').map((ch, i) =>
          ch === ':' ? (
            <span key={i} className={styles.colon}>
              {ch}
            </span>
          ) : (
            <span key={i}>{ch}</span>
          ),
        )}
      </div>
    </main>
  );
};

Clock_27_01_01.displayName = 'Clock_27_01_01';

export default Clock_27_01_01;
