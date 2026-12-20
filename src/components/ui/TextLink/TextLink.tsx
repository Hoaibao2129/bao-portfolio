import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../../lib/cx';
import styles from './TextLink.module.css';

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** `mono` = small uppercase label, `serif` = inherits body type. */
  variant?: 'mono' | 'serif';
}

/** Link with an underline that retracts on hover. Opens external URLs in a new tab. */
export function TextLink({ variant = 'mono', className, href, ...rest }: TextLinkProps) {
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={cx(styles.link, styles[variant], className)}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    />
  );
}
