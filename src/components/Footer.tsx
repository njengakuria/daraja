import { Link } from 'react-router'
import { Logo } from '@/components/Logo'
import { useI18n } from '@/i18n/LanguageContext'

export function Footer() {
  const { dict } = useI18n()

  const columns = [
    {
      heading: dict.footer.explore,
      links: [
        { to: '/', label: dict.pages.home },
        { to: '/learn', label: dict.pages.learn },
        { to: '/ask', label: dict.pages.ask },
        { to: '/find-a-dentist', label: dict.pages.find },
      ],
    },
    {
      heading: dict.footer.company,
      links: [
        { to: '/about', label: dict.pages.about },
        { to: '/faqs', label: dict.pages.faqs },
        { to: '/contact', label: dict.pages.contact },
      ],
    },
    {
      heading: dict.footer.legal,
      links: [
        { to: '/privacy', label: dict.pages.privacy },
        { to: '/terms', label: dict.pages.terms },
        { to: '/medical-disclaimer', label: dict.pages.disclaimer },
      ],
    },
  ]

  return (
    <footer className="border-t border-line bg-sand">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {dict.footer.mission}
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                {column.heading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-deep-teal underline-offset-4 transition-colors hover:text-terra-dark hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-muted">
            {dict.footer.disclaimer}
          </p>
          <p className="mt-3 text-xs font-semibold text-muted">
            © {new Date().getFullYear()} DARAJA. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}