import { useI18n } from '../../i18n/useI18n';
import { Section } from '../../components/layout';
import { StackRow } from './StackRow';
import styles from './Stack.module.css';

export function Stack() {
  const { t } = useI18n();

  return (
    <Section id="stack" heading={t.stack.heading} ruled>
      <dl className={styles.list}>
        {t.stack.groups.map((group) => (
          <StackRow key={group.label} group={group} />
        ))}
      </dl>
    </Section>
  );
}
