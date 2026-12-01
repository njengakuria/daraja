import { TextPage } from '@/components/TextPage'
import { useI18n } from '@/i18n/LanguageContext'
import { site } from '@/lib/site'

export default function PrivacyPage() {
  const { dict } = useI18n()
  const copy = dict.infoPages
  return (
    <TextPage
      {...copy.privacy}
      lastUpdatedLabel={`${copy.lastUpdated}: ${site.lastUpdated}`}
      draftNotice={site.legalReviewed ? undefined : copy.legalDraft}
      links={copy.privacyLinks}
      relatedPagesLabel={copy.relatedPagesLabel}
    />
  )
}
