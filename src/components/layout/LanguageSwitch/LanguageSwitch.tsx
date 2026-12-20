import { useI18n } from '../../../i18n/useI18n';
import { LOCALES } from '../../../locales';
import styles from './LanguageSwitch.module.css';

export function LanguageSwitch() {
  const { locale, setLocale } = useI18n();

  return (
    <div className={styles.group} role="group" aria-label="Language">
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          className={styles.option}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
