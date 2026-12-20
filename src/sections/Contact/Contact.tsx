import { useI18n } from '../../i18n/useI18n';
import { Section } from '../../components/layout';
import { TextLink } from '../../components/ui';
import styles from './Contact.module.css';

export function Contact() {
  const { t } = useI18n();
  const { contact } = t;

  return (
    <Section id="contact" heading={contact.heading} layout="center" ruled>
      <p className={styles.lead}>{contact.lead}</p>
      <TextLink variant="serif" href={`mailto:${contact.email}`} className={styles.email}>
        {contact.email}
      </TextLink>
      <div className={styles.socials}>
        <TextLink href={contact.github}>GitHub</TextLink>
        <TextLink href={contact.linkedin}>LinkedIn</TextLink>
      </div>
    </Section>
  );
}
