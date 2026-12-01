import { useEffect } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { DocumentTitle } from '@/components/TextPage'
import { useI18n } from '@/i18n/LanguageContext'

export default function NotFoundPage() {
  const { dict } = useI18n()
  const copy = dict.notFound

  useEffect(() => {
    const existing = document.querySelector('meta[name="robots"]')
    const previous = existing?.getAttribute('content')
    const meta = existing ?? document.createElement('meta')
    meta.setAttribute('name', 'robots')
    meta.setAttribute('content', 'noindex, nofollow')
    if (!existing) document.head.append(meta)
    return () => {
      if (existing && previous !== null && previous !== undefined) existing.setAttribute('content', previous)
      else meta.remove()
    }
  }, [])

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <DocumentTitle title={copy.title} />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{copy.title}</h1>
      <p className="mt-4 max-w-xl text-muted">{copy.body}</p>
      <Button asChild variant="secondary" className="mt-7"><Link to="/">{copy.backHome}</Link></Button>
      <nav aria-label={copy.linksLabel} className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3">
        <Link className="font-semibold text-deep-teal underline underline-offset-4" to="/learn">{copy.learn}</Link>
        <Link className="font-semibold text-deep-teal underline underline-offset-4" to="/ask">{copy.ask}</Link>
        <Link className="font-semibold text-deep-teal underline underline-offset-4" to="/find-a-dentist">{copy.find}</Link>
        <Link className="font-semibold text-deep-teal underline underline-offset-4" to="/contact">{copy.contact}</Link>
      </nav>
    </main>
  )
}
