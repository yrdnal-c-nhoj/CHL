import React from 'react';
import styles from '@/styles/SRTime.module.css';

interface SRTimeProps {
  time: Date;
  formatOptions?: Intl.DateTimeFormatOptions;
}

/**
 * A shared, accessible component that renders a semantically correct `<time>`
 * element that is visually hidden but available to screen readers.
 *
 * This centralizes the `srOnly` pattern for all clocks.
 */
const SRTime: React.FC<SRTimeProps> = ({ time, formatOptions }) => {
  return (
    <time dateTime={time.toISOString()} className={styles.srOnly}>
      {time.toLocaleTimeString([], formatOptions)}
    </time>
  );
};

export default SRTime;
