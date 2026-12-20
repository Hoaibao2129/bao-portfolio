import { useI18n } from '../../../i18n/useI18n';
import { useTheme } from '../../../theme/useTheme';
import { MoonIcon, SunIcon } from '../../ui';
import styles from './ThemeToggle.module.css';

/** Shows the icon of the theme it switches to; the label stays for screen readers. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const label = isDark ? t.theme.light : t.theme.dark;

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <span key={theme} className={styles.icon}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}
