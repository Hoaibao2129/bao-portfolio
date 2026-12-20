import { useState } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Avatar.module.css';

interface AvatarProps {
  src?: string;
  alt: string;
  /** Shown when there is no image or it fails to load. */
  fallback: string;
  className?: string;
}

/** Round portrait framed by a thin ring. */
export function Avatar({ src, alt, fallback, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={cx(styles.ring, className)}>
      {showImage ? (
        <img className={styles.image} src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          {fallback}
        </div>
      )}
    </div>
  );
}
