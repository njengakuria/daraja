import { Link, useParams } from 'react-router'
import { ArrowLeft, Clock, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useI18n } from '@/i18n/LanguageContext'
import { categoryStyles, getGuide } from '@/content/guides'
import { cn } from '@/lib/utils'

export default function GuideArticlePage() {
  const { slug } = useParams()
  const { dict, language } = useI18n()
  const learn = dict.learn
  const guide = getGuide(slug)

  // Unknown slug: an honest "not found" that keeps the reader inside the library.
  if (!guide) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {learn.guideNotFoundTitle}
        </h1>
        <p className="mt-4 max-w-xl text-muted">{learn.guideNotFoundBody}</p>
        <Button asChild variant="secondary" className="mt-8">
          <Link to="/learn">{learn.backToGuides}</Link>
        </Button>
      </main>
    )
  }

  const copy = guide[language]

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/learn"
        className="inline-flex items-center gap-2 text-sm font-bold text-terra-dark hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {learn.backToGuides}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span
          className={cn(
            'inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide',
            categoryStyles[guide.category],
          )}
        >
          {learn.categories[guide.category]}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          <Clock className="h-4 w-4" />
          {guide.minutes} {learn.minutes}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {copy.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{copy.summary}</p>

      {copy.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            {section.heading}
          </h2>
          {section.body.map((paragraph, index) => (
            <p key={index} className="mt-4 leading-relaxed text-ink/85">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      {/* Medical safety callout — every guide ends with this */}
      <div className="mt-12 rounded-3xl bg-white p-8 ring-1 ring-terra-dark/30 sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terra-dark/10">
            <TriangleAlert className="h-5 w-5 text-terra-dark" />
          </div>
          <h2 className="text-xl font-extrabold tracking-tight text-ink">
            {learn.seeDentistTitle}
          </h2>
        </div>
        <p className="mt-4 leading-relaxed text-muted">{learn.seeDentistLead}</p>
        <ul className="mt-4 space-y-2.5">
          {copy.seeDentist.map((item) => (
            <li key={item} className="flex items-start gap-2.5 leading-relaxed text-ink/85">
              <span
                aria-hidden
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terra-dark"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 border-t border-line pt-6 text-xs leading-relaxed text-muted">
        {learn.articleDisclaimer}
      </p>
    </main>
  )
}