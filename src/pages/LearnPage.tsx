import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { useI18n } from '@/i18n/LanguageContext'
import {
  categoryStyles,
  guideCategories,
  guides,
  type GuideCategory,
} from '@/content/guides'
import { cn } from '@/lib/utils'

const chipBase =
  'cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70'

export default function LearnPage() {
  const { dict, language } = useI18n()
  const learn = dict.learn
  const [filter, setFilter] = useState<GuideCategory | 'all'>('all')

  const visible = filter === 'all' ? guides : guides.filter((g) => g.category === filter)

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
          {learn.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {learn.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{learn.lead}</p>
      </div>

      {/* Topic filters */}
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={learn.filterLabel}>
        <button
          type="button"
          onClick={() => setFilter('all')}
          aria-pressed={filter === 'all'}
          className={cn(
            chipBase,
            filter === 'all'
              ? 'bg-deep-teal text-white shadow-soft'
              : 'bg-white text-muted ring-1 ring-line hover:text-deep-teal hover:ring-deep-teal/40',
          )}
        >
          {learn.filterAll}
        </button>
        {guideCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={cn(
              chipBase,
              filter === category
                ? 'bg-deep-teal text-white shadow-soft'
                : 'bg-white text-muted ring-1 ring-line hover:text-deep-teal hover:ring-deep-teal/40',
            )}
          >
            {learn.categories[category]}
          </button>
        ))}
      </div>

      {/* Guide cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((guide) => {
          const copy = guide[language]
          return (
            <Link
              key={guide.slug}
              to={`/learn/${guide.slug}`}
              className="group flex flex-col rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line transition-all duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"
            >
              <span
                className={cn(
                  'inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide',
                  categoryStyles[guide.category],
                )}
              >
                {learn.categories[guide.category]}
              </span>
              <h2 className="mt-4 text-xl font-extrabold tracking-tight text-ink">{copy.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{copy.summary}</p>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
                  <Clock className="h-4 w-4" />
                  {guide.minutes} {learn.minutes}
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-terra-dark">
                  {learn.readGuide}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">{learn.libraryNote}</p>
    </main>
  )
}