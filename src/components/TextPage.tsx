import { useEffect } from 'react'
import { Link } from 'react-router'
import { site } from '@/lib/site'

export interface TextPageSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface TextPageLink {
  label: string
  to: string
}

interface TextPageProps {
  title: string
  intro: string
  sections: TextPageSection[]
  links?: TextPageLink[]
  lastUpdatedLabel?: string
  draftNotice?: string
  relatedPagesLabel?: string
}

function useDocumentTitle(title: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | DARAJA`
    return () => {
      document.title = previousTitle
    }
  }, [title])
}

export function DocumentTitle({ title }: { title: string }) {
  useDocumentTitle(title)
  return null
}

export function TextPage({
  title,
  intro,
  sections,
  links,
  lastUpdatedLabel,
  draftNotice,
  relatedPagesLabel,
}: TextPageProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <DocumentTitle title={title} />
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
      </header>
      {lastUpdatedLabel && (
        <p className="mt-4 text-sm text-muted">{lastUpdatedLabel}</p>
      )}
      {draftNotice && (
        <p className="mt-5 rounded-xl bg-sand p-4 text-sm font-semibold text-ink ring-1 ring-line">
          {draftNotice}
        </p>
      )}
      <div className="mt-8 space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-bold text-ink">{section.heading}</h2>
            {section.paragraphs && (
              <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph.replaceAll('{founder}', site.founderName)}</p>
                ))}
              </div>
            )}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
      {links && links.length > 0 && (
        <nav aria-label={relatedPagesLabel} className="mt-10 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-deep-teal underline underline-offset-4 hover:text-terra-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </main>
  )
}
