import type { ElementType, ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import styles from './Eyebrow.module.css';

interface EyebrowProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Small uppercase mono label used for section headings and meta text. */
export function Eyebrow({ as: Tag = 'span', className, children }: EyebrowProps) {
  return <Tag className={cx(styles.eyebrow, className)}>{children}</Tag>;
}
