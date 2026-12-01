import { Route, Routes } from 'react-router'
import { SiteLayout } from '@/components/SiteLayout'
import { LanguageProvider } from '@/i18n/LanguageContext'
import AboutPage from '@/pages/AboutPage'
import AskPage from '@/pages/AskPage'
import ContactPage from '@/pages/ContactPage'
import DentistPage from '@/pages/DentistPage'
import DesignSystemPage from '@/pages/DesignSystemPage'
import FAQsPage from '@/pages/FAQsPage'
import GuideArticlePage from '@/pages/GuideArticlePage'
import HomePage from '@/pages/HomePage'
import LearnPage from '@/pages/LearnPage'
import MedicalDisclaimerPage from '@/pages/MedicalDisclaimerPage'
import NotFoundPage from '@/pages/NotFoundPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'


// Lives INSIDE LanguageProvider so every route can read the dictionary.
function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="learn" element={<LearnPage />} />
        <Route path="learn/:slug" element={<GuideArticlePage />} />
        <Route path="ask" element={<AskPage />} />
        <Route path="find-a-dentist" element={<DentistPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="faqs" element={<FAQsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="medical-disclaimer" element={<MedicalDisclaimerPage />} />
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
