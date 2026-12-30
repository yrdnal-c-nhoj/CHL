import { useClock } from '@/utils/hooks';
import SRTime from '@/components/SRTime';
import digit0 from '@/assets/images/26_images/26-12/26-12-30/0.webp';
import digit1 from '@/assets/images/26_images/26-12/26-12-30/1.webp';
import digit2 from '@/assets/images/26_images/26-12/26-12-30/2.webp';
import digit3 from '@/assets/images/26_images/26-12/26-12-30/3.webp';
import digit4 from '@/assets/images/26_images/26-12/26-12-30/4.webp';
import digit5 from '@/assets/images/26_images/26-12/26-12-30/5.webp';
import digit6 from '@/assets/images/26_images/26-12/26-12-30/6.webp';
import digit7 from '@/assets/images/26_images/26-12/26-12-30/7.webp';
import digit8 from '@/assets/images/26_images/26-12/26-12-30/8.webp';
import digit9 from '@/assets/images/26_images/26-12/26-12-30/9.webp';
import styles from './Clock.module.css';

// Indexed by digit value, so assets[7] is the image for "7".
export const assets = [
  digit0,
  digit1,
  digit2,
  digit3,
  digit4,
  digit5,
  digit6,
  digit7,
  digit8,
  digit9,
];

const pad = (n: number) => String(n).padStart(2, '0');

const Clock_26_12_30 = () => {
  const time = useClock();
  const groups = [time.getHours(), time.getMinutes(), time.getSeconds()].map(
    pad,
  );

  return (
    <main className={styles.container}>
      <div className={styles.display}>
        {groups.map((group, i) => (
          <div className={styles.group} key={i}>
            {[...group].map((digit, j) => (
              <img
                className={styles.digit}
                key={j}
                src={assets[Number(digit)]}
                alt=""
                loading="eager"
                draggable={false}
              />
            ))}
          </div>
        ))}
      </div>
      <SRTime time={time} />
    </main>
  );
};

Clock_26_12_30.displayName = 'Clock_26_12_30';
export default Clock_26_12_30;
