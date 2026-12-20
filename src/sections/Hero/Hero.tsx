import { useI18n } from '../../i18n/useI18n';
import { cx } from '../../lib/cx';
import { Avatar, TextLink } from '../../components/ui';
import avatarSrc from '../../images/avatar.jpg';
import styles from './Hero.module.css';

/** Initials shown if the portrait fails to load. */
const AVATAR_FALLBACK = 'HB';

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className={styles.hero}>
      <div className={cx(styles.panel, 'anim-wipe')}>
        <div className={cx(styles.meta, 'anim-fade delay-1')}>
          <span>{t.meta.role}</span>
          <span>{t.meta.location}</span>
          <span>{t.meta.year}</span>
        </div>

        <div className={styles.content}>
          <figure className={styles.portrait}>
            <Avatar
              className="anim-pop"
              src={avatarSrc}
              alt={t.hero.photoAlt}
              fallback={AVATAR_FALLBACK}
            />
            <figcaption className={cx(styles.caption, 'anim-fade delay-2')}>
              {t.meta.name}
            </figcaption>
          </figure>

          <div className={styles.copy}>
            <h1 className={cx(styles.statement, 'anim-fade delay-2')}>{t.hero.statement}</h1>
            <p className={cx(styles.intro, 'anim-fade delay-3')}>{t.hero.intro}</p>
            <div className={cx(styles.ctas, 'anim-fade delay-3')}>
              <TextLink href="#work">{t.hero.ctaWork}</TextLink>
              <TextLink href="#contact">{t.hero.ctaContact}</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
