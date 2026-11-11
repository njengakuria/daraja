import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { useI18n } from '@/i18n/LanguageContext'

interface PlaceholderPageProps {
  title: string
}

// Honest interim page: it keeps the navbar, footer and URLs working while
// real pages are built in upcoming stages. Each stage replaces one
// placeholder — nothing here pretends to be finished content.
export function PlaceholderPage({ title }: PlaceholderPageProps) {
  const { dict } = useI18n()
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
        {dict.placeholder.badge}
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-muted">{dict.placeholder.body}</p>
      <Button asChild variant="secondary" className="mt-8">
        <Link to="/">{dict.placeholder.backHome}</Link>
      </Button>
    </main>
  )
}