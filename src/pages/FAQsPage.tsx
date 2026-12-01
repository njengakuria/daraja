import { DocumentTitle } from '@/components/TextPage'
import { Link } from 'react-router'
import { useI18n } from '@/i18n/LanguageContext'

export default function FAQsPage() {
  const { dict } = useI18n()
  const copy = dict.infoPages.faqs
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <DocumentTitle title={copy.title} />
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
      </header>
      <div className="mt-8 divide-y divide-line rounded-2xl bg-white px-5 shadow-soft ring-1 ring-line sm:px-7">
        {copy.questions.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="cursor-pointer list-none rounded-lg pr-8 text-base font-bold text-ink marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-4">{item.question}<span aria-hidden="true" className="text-xl text-deep-teal group-open:rotate-45">+</span></span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">{copy.moreInfo}{' '}<Link to="/medical-disclaimer" className="font-bold text-deep-teal underline underline-offset-2">{copy.disclaimerLink}</Link></p>
    </main>
  )
}
