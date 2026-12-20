import type { Messages } from '../../locales';
import styles from './Stack.module.css';

export type StackGroup = Messages['stack']['groups'][number];

export function StackRow({ group }: { group: StackGroup }) {
  return (
    <div className={`${styles.row} reveal-item`}>
      <dt className={styles.label}>{group.label}</dt>
      <dd className={styles.items}>{group.items.join(', ')}</dd>
    </div>
  );
}
