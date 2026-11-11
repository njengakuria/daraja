import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'
import { LanguageProvider, useI18n } from '@/i18n/LanguageContext'
import type { Language } from '@/i18n/language'

const languageOptions: Language[] = ['en', 'sw']

// Temporary switcher for testing — the permanent one arrives in the navbar.
function LanguageSwitch() {
  const { language, setLanguage } = useI18n()
  return (
    <div className="inline-flex items-center rounded-full bg-ivory p-1 ring-1 ring-line">
      {languageOptions.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          title="Change language · Badilisha lugha"
          className={
            lang === language
              ? 'cursor-pointer rounded-full bg-deep-teal px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white'
              : 'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-muted transition-colors hover:text-deep-teal'
          }
        >
          {lang === 'en' ? 'EN' : 'SW'}
        </button>
      ))}
    </div>
  )
}

function ShowcasePage() {
  const { dict } = useI18n()
  const s = dict.showcase

  const palette = [
    { name: 'deep-teal', hex: '#0A4969', className: 'bg-deep-teal', role: s.roleDeepTeal },
    { name: 'teal-dark', hex: '#083951', className: 'bg-teal-dark', role: s.roleTealDark },
    { name: 'forest-green', hex: '#234B3B', className: 'bg-forest-green', role: s.roleForest },
    { name: 'terracotta', hex: '#C87558', className: 'bg-terracotta', role: s.roleTerracotta },
    { name: 'terra-dark', hex: '#9C5238', className: 'bg-terra-dark', role: s.roleTerraDark },
    { name: 'ivory', hex: '#F7F3E9', className: 'bg-ivory', role: s.roleIvory },
    { name: 'sand', hex: '#EDE5D4', className: 'bg-sand', role: s.roleSand },
    { name: 'ink', hex: '#1B2B33', className: 'bg-ink', role: s.roleInk },
    { name: 'muted', hex: '#4E626B', className: 'bg-muted', role: s.roleMuted },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-8">
      {/* Brand lockup */}
      <header className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-8 ring-1 ring-line sm:flex-row sm:items-center sm:p-10">
        <Logo size="lg" withTagline tagline={dict.brand.tagline} />
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <LanguageSwitch />
          <p className="max-w-[260px] text-xs text-muted">{s.tempSwitchNote}</p>
        </div>
      </header>

      {/* Typography scale */}
      <section className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {s.typographyTitle}
        </h2>
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-terra-dark">
            {s.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {s.heroTitle}
          </h1>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-deep-teal">
            {s.heroSecond}
          </h2>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-ink">
            {s.bodyText}
          </p>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
            {s.mutedText}
          </p>
        </div>
      </section>

      {/* Buttons */}
      <section className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {s.buttonsTitle}
        </h2>
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg">{s.btnLg}</Button>
            <Button>{s.btnMd}</Button>
            <Button size="sm">{s.btnSm}</Button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button variant="accent">{s.btnAccent}</Button>
            <Button variant="secondary" asChild>
              <a href="#palette">{s.btnSecondary}</a>
            </Button>
            <Button variant="ghost">{s.btnGhost}</Button>
            <Button disabled>{s.btnDisabled}</Button>
          </div>
          <p className="mt-5 text-sm text-muted">{s.buttonsTip}</p>
        </div>
      </section>

      {/* Palette */}
      <section className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {s.paletteTitle}
        </h2>
        <div id="palette" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map((color) => (
            <div
              key={color.name}
              className="flex items-center gap-4 rounded-2xl bg-ivory/60 p-4 ring-1 ring-line"
            >
              <span
                className={`h-12 w-12 shrink-0 rounded-xl ring-1 ring-black/10 ${color.className}`}
              />
              <span className="text-sm">
                <span className="block font-bold text-ink">{color.name}</span>
                <span className="block text-muted">{color.hex}</span>
                <span className="block text-xs text-muted">{color.role}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Elevation */}
      <section className="rounded-3xl bg-white p-8 ring-1 ring-line sm:p-10">
        <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {s.elevationTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-line">
            <p className="font-bold text-ink">{s.softName}</p>
            <p className="mt-1 text-sm text-muted">{s.softDesc}</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-lift ring-1 ring-line">
            <p className="font-bold text-ink">{s.liftName}</p>
            <p className="mt-1 text-sm text-muted">{s.liftDesc}</p>
          </div>
        </div>
      </section>

      <footer className="pb-4 text-center text-sm text-muted">{s.footer}</footer>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <ShowcasePage />
    </LanguageProvider>
  )
}

export default App