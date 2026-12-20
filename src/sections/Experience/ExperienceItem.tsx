import type { CSSProperties } from 'react';
import type { Messages } from '../../locales';
import { Tag } from '../../components/ui';
import styles from './Experience.module.css';

export type ExperienceEntry = Messages['experience']['items'][number];

interface ExperienceItemProps {
  item: ExperienceEntry;
  /** Position in the list; staggers the scroll reveal. */
  index: number;
}

export function ExperienceItem({ item, index }: ExperienceItemProps) {
  return (
    <article
      className={`${styles.item} reveal-item`}
      style={{ '--reveal-index': index } as CSSProperties}
    >
      <p className={styles.period}>{item.period}</p>
      <div className={styles.details}>
        <h3 className={styles.company}>{item.company}</h3>
        <p className={styles.role}>{item.role}</p>
        <p className={styles.summary}>{item.summary}</p>
        {item.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <div className={styles.skills}>
          {item.skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
