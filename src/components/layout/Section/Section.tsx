import type { ReactNode } from 'react';
import { cx } from '../../../lib/cx';
import { Eyebrow } from '../../ui';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  heading: string;
  /** Draws a rule above the section that grows in on scroll. */
  ruled?: boolean;
  /** `split` = label column + content, `center` = stacked and centred. */
  layout?: 'split' | 'center';
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  heading,
  ruled = false,
  layout = 'split',
  className,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx(
        styles.section,
        styles[layout],
        ruled && styles.ruled,
        ruled && 'reveal-line',
        'reveal-section',
        className,
      )}
    >
      <Eyebrow
        as="h2"
        className={cx(styles.heading, layout === 'split' && 'reveal-heading')}
      >
        <span id={headingId}>{heading}</span>
      </Eyebrow>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
