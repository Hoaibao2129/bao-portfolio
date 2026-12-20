import { useI18n } from '../../../i18n/useI18n';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className={styles.footer}>
      <p className={styles.inner}>
        <span>{t.footer.copyright}</span>
        <span>{t.footer.location}</span>
      </p>
    </footer>
  );
}
