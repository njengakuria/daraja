import { Link, Route, Routes } from 'react-router'
import { Button } from '@/components/ui/Button'
import { PlaceholderPage } from '@/components/PlaceholderPage'
import { SiteLayout } from '@/components/SiteLayout'
import { LanguageProvider, useI18n } from '@/i18n/LanguageContext'
import AskPage from '@/pages/AskPage'
import DentistPage from '@/pages/DentistPage'
import DesignSystemPage from '@/pages/DesignSystemPage'
import GuideArticlePage from '@/pages/GuideArticlePage'
import HomePage from '@/pages/HomePage'
import LearnPage from '@/pages/LearnPage'

function NotFoundPage() {
  const { dict } = useI18n()
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-terra-dark">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {dict.notFound.title}
      </h1>
      <p className="mt-4 max-w-xl text-muted">{dict.notFound.body}</p>
      <Button asChild variant="secondary" className="mt-8">
        <Link to="/">{dict.notFound.backHome}</Link>
      </Button>
    </main>
  )
}

// Lives INSIDE LanguageProvider so every route can read the dictionary.
// Each real page built in upcoming stages replaces one placeholder here.
function AppRoutes() {
  const { dict } = useI18n()
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="learn" element={<LearnPage />} />
        <Route path="learn/:slug" element={<GuideArticlePage />} />
        <Route path="ask" element={<AskPage />} />
        <Route path="find-a-dentist" element={<DentistPage />} />
        <Route path="about" element={<PlaceholderPage title={dict.pages.about} />} />
        <Route path="faqs" element={<PlaceholderPage title={dict.pages.faqs} />} />
        <Route path="contact" element={<PlaceholderPage title={dict.pages.contact} />} />
        <Route path="privacy" element={<PlaceholderPage title={dict.pages.privacy} />} />
        <Route path="terms" element={<PlaceholderPage title={dict.pages.terms} />} />
        <Route
          path="medical-disclaimer"
          element={<PlaceholderPage title={dict.pages.disclaimer} />}
        />
        <Route path="design-system" element={<DesignSystemPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppRoutes />
    </LanguageProvider>
  )
}
