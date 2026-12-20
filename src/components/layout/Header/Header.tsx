import { useI18n } from '../../../i18n/useI18n';
import { LanguageSwitch } from '../LanguageSwitch';
import { ThemeToggle } from '../ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  const { t } = useI18n();
  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#stack', label: t.nav.stack },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        <a href="#top" className={styles.brand}>
          {t.meta.name}
        </a>
        <div className={styles.actions}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
          <span aria-hidden="true" className={styles.divider} />
          <LanguageSwitch />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
