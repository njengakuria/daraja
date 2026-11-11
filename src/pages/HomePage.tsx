import { Link } from 'react-router'
import {
  ArrowRight,
  Baby,
  BookOpen,
  HeartPulse,
  MapPin,
  MessagesSquare,
  Sparkles,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import { useI18n } from '@/i18n/LanguageContext'

// Topic chips inside the hero visual. These are the real topics the Learn
// library will cover — not statistics, not testimonials, nothing invented.
const heroChips: { key: 'pain' | 'basics' | 'kids' | 'care'; icon: LucideIcon; tone: string }[] = [
  { key: 'pain', icon: HeartPulse, tone: 'text-terra-dark' },
  { key: 'basics', icon: Sparkles, tone: 'text-deep-teal' },
  { key: 'kids', icon: Baby, tone: 'text-forest-green' },
  { key: 'care', icon: MapPin, tone: 'text-deep-teal' },
]

// The three primary destinations of the platform.
const pathCards = [
  {
    to: '/learn',
    key: 'learn' as const,
    icon: BookOpen,
    iconWrap: 'bg-deep-teal/10 text-deep-teal',
  },
  {
    to: '/ask',
    key: 'ask' as const,
    icon: MessagesSquare,
    iconWrap: 'bg-terra-dark/10 text-terra-dark',
  },
  {
    to: '/find-a-dentist',
    key: 'find' as const,
    icon: MapPin,
    iconWrap: 'bg-forest-green/10 text-forest-green',
  },
]

function HeroSection() {
  const { dict } = useI18n()
  const hero = dict.home.hero

  return (
    <section className="relative overflow-hidden">
      {/* Soft background shapes — purely decorative */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-deep-teal/5" />
        <div className="absolute top-40 -left-28 h-80 w-80 rounded-full bg-terracotta/10" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:grid-cols-2 lg:gap-12">
        {/* Copy */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/learn">{hero.ctaPrimary}</Link>
            </Button>
            <Button asChild size="lg" variant="accent">
              <Link to="/ask">{hero.ctaSecondary}</Link>
            </Button>
          </div>
        </div>

        {/* Visual — a composed brand card, honest by design */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative rounded-[2.5rem] bg-white p-8 shadow-lift ring-1 ring-line sm:p-10">
            <div className="flex justify-center">
              <Logo size="lg" withTagline tagline={dict.brand.tagline} />
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {heroChips.map((chip) => {
                const Icon = chip.icon
                return (
                  <div
                    key={chip.key}
                    className="flex items-center gap-2.5 rounded-full bg-ivory px-4 py-2.5 ring-1 ring-line"
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${chip.tone}`} />
                    <span className="text-sm font-semibold text-ink">
                      {dict.home.hero.chips[chip.key]}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -top-4 right-6 -rotate-3 rounded-full bg-terra-dark px-4 py-2 text-xs font-bold text-white shadow-soft">
            {hero.badgeLanguages}
          </div>
          <div className="absolute -bottom-4 left-6 rotate-2 rounded-full bg-deep-teal px-4 py-2 text-xs font-bold text-white shadow-soft">
            {hero.badgeFree}
          </div>
        </div>
      </div>
    </section>
  )
}

function PathsSection() {
  const { dict } = useI18n()
  const paths = dict.home.paths

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
            {paths.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {paths.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{paths.lead}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pathCards.map((card) => {
            const Icon = card.icon
            const copy = dict.home.paths[card.key]
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col rounded-3xl bg-ivory p-8 shadow-soft ring-1 ring-line transition-all duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconWrap}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-ink">{copy.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{copy.desc}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-terra-dark">
                  {copy.action}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function EmergencySection() {
  const { dict } = useI18n()
  const emergency = dict.home.emergency

  return (
    <section className="bg-terra-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-start sm:gap-5 sm:px-6 sm:py-10">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/30">
          <TriangleAlert className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sand">
            {emergency.label}
          </p>
          <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {emergency.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            {emergency.body}
          </p>
        </div>
      </div>
    </section>
  )
}

function MissionSection() {
  const { dict } = useI18n()
  const mission = dict.home.mission

  return (
    <section className="bg-forest-green">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ivory/70">
            {mission.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl">
            {mission.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ivory/85">{mission.body}</p>
          <Button asChild variant="secondary" className="mt-8">
            <Link to="/about">{mission.cta}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function FinalCtaSection() {
  const { dict } = useI18n()
  const finalCta = dict.home.finalCta

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="rounded-[2.5rem] bg-deep-teal px-6 py-14 text-center shadow-lift sm:px-10 sm:py-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{finalCta.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="accent" className="focus-visible:ring-offset-deep-teal">
            <Link to="/learn">{finalCta.primary}</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="focus-visible:ring-offset-deep-teal"
          >
            <Link to="/ask">{finalCta.secondary}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PathsSection />
      <EmergencySection />
      <MissionSection />
      <FinalCtaSection />
    </main>
  )
}