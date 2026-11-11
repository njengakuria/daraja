import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/Logo'

const palette = [
  {
    name: 'Deep Teal',
    hex: '#0A4969',
    swatch: 'bg-deep-teal',
    role: 'Primary brand color — headers, links, primary buttons.',
  },
  {
    name: 'Teal Dark',
    hex: '#083951',
    swatch: 'bg-teal-dark',
    role: 'Hover shade for deep teal surfaces.',
  },
  {
    name: 'Forest Green',
    hex: '#234B3B',
    swatch: 'bg-forest-green',
    role: 'The DARAJA wordmark and supporting accents.',
  },
  {
    name: 'Terracotta',
    hex: '#C87558',
    swatch: 'bg-terracotta',
    role: 'Warm Kenyan-earth accent for large decorative shapes.',
  },
  {
    name: 'Terra Dark',
    hex: '#9C5238',
    swatch: 'bg-terra-dark',
    role: 'Accessible terracotta — accent buttons and small text.',
  },
  {
    name: 'Terra Deep',
    hex: '#7E3F2B',
    swatch: 'bg-terra-deep',
    role: 'Hover shade for terracotta surfaces.',
  },
  {
    name: 'Ivory',
    hex: '#F7F3E9',
    swatch: 'bg-ivory',
    role: 'The default page background.',
  },
  {
    name: 'Sand',
    hex: '#EDE5D4',
    swatch: 'bg-sand',
    role: 'Alternating sections and quiet cards.',
  },
  {
    name: 'Ink',
    hex: '#1B2B33',
    swatch: 'bg-ink',
    role: 'Headings and body text.',
  },
]

function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">{kicker}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">{title}</h2>
      {children && <p className="mt-3 text-muted">{children}</p>}
    </div>
  )
}

export default function App() {
  return (
    <main className="mx-auto max-w-6xl space-y-24 px-6 py-16 sm:py-20">
      {/* Brand lockup */}
      <section className="animate-fade-up">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">
          Stage 2 · Design system
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          The DARAJA design system
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          One shared vocabulary of color, type, spacing and motion. Every screen we build
          from here on — the homepage, the Learn library, Ask Daraja — will be assembled
          only from the pieces on this page.
        </p>
        <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6 rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line">
          <Logo size="lg" withTagline />
          <Logo size="md" withTagline />
          <Logo size="sm" withTagline />
        </div>
      </section>

      {/* Buttons */}
      <section>
        <SectionHeading kicker="Components" title="Buttons">
          Four variants in three sizes. Hover each one, then press Tab to see the keyboard
          focus ring — it should always be visible.
        </SectionHeading>
        <div className="mt-8 space-y-6 rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
            <Button asChild variant="secondary">
              <a href="#palette">I am really a link</a>
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section>
        <SectionHeading kicker="Typography" title="Manrope, one family for everything">
          Manrope is a modern, highly readable sans-serif with warm geometric shapes. We
          use weight — not a second font — to create hierarchy.
        </SectionHeading>
        <div className="mt-8 space-y-4 rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line">
          <p className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Healthy smiles start with knowledge.
          </p>
          <p className="text-2xl font-bold text-ink">A section heading for the Learn library</p>
          <p className="text-base text-ink">
            Body text at 16px. DARAJA turns trusted oral-health guidance into simple,
            friendly lessons that any Kenyan family can act on today.
          </p>
          <p className="text-sm text-muted">
            Secondary text in muted slate — for captions, helper text and metadata.
          </p>
        </div>
      </section>

      {/* Palette */}
      <section id="palette">
        <SectionHeading kicker="Color" title="The DARAJA palette">
          Nine tokens. Ivory and Sand carry the page, teal and terracotta carry the brand,
          Ink carries the words. Every text pairing here passes WCAG AA contrast.
        </SectionHeading>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map((color) => (
            <div
              key={color.name}
              className="overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-line"
            >
              <div className={`h-24 ${color.swatch}`} />
              <div className="p-5">
                <p className="font-bold text-ink">{color.name}</p>
                <p className="mt-0.5 text-sm font-semibold text-muted">{color.hex}</p>
                <p className="mt-2 text-sm text-muted">{color.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Elevation */}
      <section>
        <SectionHeading kicker="Depth" title="Two levels of shadow">
          Soft for resting cards, lift for elements that respond to the cursor. If
          something needs more drama than this, it probably needs less.
        </SectionHeading>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-line transition-transform hover:-translate-y-1">
            <p className="font-bold text-ink">shadow-soft</p>
            <p className="mt-2 text-sm text-muted">Cards, inputs and quiet containers.</p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-lift ring-1 ring-line transition-transform hover:-translate-y-1">
            <p className="font-bold text-ink">shadow-lift</p>
            <p className="mt-2 text-sm text-muted">Hovered cards and floating panels.</p>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <p className="border-t border-line pt-8 text-center text-sm text-muted">
        This page is a temporary proof that every design token works. We will replace it
        with the real homepage in a later stage.
      </p>
    </main>
  )
}