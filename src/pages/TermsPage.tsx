import { TextPage } from '@/components/TextPage'
import { useI18n } from '@/i18n/LanguageContext'
import { site } from '@/lib/site'

export default function TermsPage() {
  const { dict } = useI18n()
  const copy = dict.infoPages
  return (
    <TextPage
      {...copy.terms}
      lastUpdatedLabel={`${copy.lastUpdated}: ${site.lastUpdated}`}
      draftNotice={site.legalReviewed ? undefined : copy.legalDraft}
      links={copy.termsLinks}
      relatedPagesLabel={copy.relatedPagesLabel}
    />
  )
}
