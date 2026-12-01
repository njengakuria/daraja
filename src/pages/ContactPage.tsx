import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { DocumentTitle } from '@/components/TextPage'
import { useI18n } from '@/i18n/LanguageContext'
import { site } from '@/lib/site'

export default function ContactPage() {
  const { dict, language } = useI18n()
  const copy = dict.infoPages.contact
  const greeting = language === 'sw' ? copy.whatsappGreetingSw : copy.whatsappGreetingEn
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(greeting)}`

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <DocumentTitle title={copy.title} />
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
      </header>
      <p className="mt-5 text-base leading-relaxed text-muted">{copy.founder} <strong className="text-ink">{site.founderName}</strong>.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg"><a href={`tel:${site.phoneTel}`}>{copy.call} {site.phoneDisplay}</a></Button>
        <Button asChild size="lg" variant="secondary"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{copy.whatsapp}</a></Button>
      </div>
      <p className="mt-4 select-text text-sm text-muted">{copy.number}: <a href={`tel:${site.phoneTel}`} className="font-bold text-deep-teal underline">{site.phoneDisplay}</a></p>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-ink">{copy.contactAboutTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted">
          {copy.contactAbout.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="mt-8 rounded-2xl bg-sand/70 p-5 ring-1 ring-line">
        <h2 className="text-xl font-bold text-ink">{copy.safetyTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{copy.safetyBody} <strong className="text-ink">{site.emergencyNumbers.join(' / ')}</strong>.</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{copy.privacyBody}</p>
      </section>
      <p className="mt-6 text-sm text-muted">{copy.disclaimerLead}{' '}<Link to="/medical-disclaimer" className="font-bold text-deep-teal underline underline-offset-2">{copy.disclaimerLink}</Link></p>
    </main>
  )
}
