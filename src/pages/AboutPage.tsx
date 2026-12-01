import { TextPage } from '@/components/TextPage'
import { useI18n } from '@/i18n/LanguageContext'

export default function AboutPage() {
  const { dict } = useI18n()
  return <TextPage {...dict.infoPages.about} links={dict.infoPages.aboutLinks} relatedPagesLabel={dict.infoPages.relatedPagesLabel} />
}
