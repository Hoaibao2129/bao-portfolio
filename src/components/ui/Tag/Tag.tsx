import type { ReactNode } from 'react';
import styles from './Tag.module.css';

/** Pill-shaped chip, e.g. a skill. */
export function Tag({ children }: { children: ReactNode }) {
  return <span className={styles.tag}>{children}</span>;
}
