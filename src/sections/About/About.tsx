import { useI18n } from '../../i18n/useI18n';
import { Section } from '../../components/layout';
import styles from './About.module.css';

export function About() {
  const { t } = useI18n();

  return (
    <Section id="about" heading={t.about.heading} className={styles.about}>
      <div className={styles.body}>
        <p className={styles.lead}>{t.about.lead}</p>
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
