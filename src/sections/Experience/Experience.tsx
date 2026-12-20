import { useI18n } from '../../i18n/useI18n';
import { Section } from '../../components/layout';
import { ExperienceItem } from './ExperienceItem';

export function Experience() {
  const { t } = useI18n();

  return (
    <Section id="work" heading={t.experience.heading} ruled>
      {t.experience.items.map((item, index) => (
        <ExperienceItem key={`${item.company}-${item.period}`} item={item} index={index} />
      ))}
    </Section>
  );
}
