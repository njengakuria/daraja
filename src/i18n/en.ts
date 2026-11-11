// English dictionary — the source of truth for every string on the site.
// The Dictionary type below forces src/i18n/sw.ts to keep the exact same
// shape: TypeScript will flag any missing or extra key in the Kiswahili file.

export const en = {
  brand: {
    tagline: 'Bridging the gap to better oral health',
  },
  pages: {
    home: 'Home',
    learn: 'Learn',
    ask: 'Ask Daraja',
    find: 'Find a Dentist',
    about: 'About',
    faqs: 'FAQs',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    disclaimer: 'Medical Disclaimer',
  },
  navbar: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  placeholder: {
    badge: 'Under construction',
    body: 'This page is part of the DARAJA roadmap and arrives in an upcoming stage. In the meantime, you can visit the design system or head back home.',
    backHome: 'Back to Home',
  },
  notFound: {
    title: 'Page not found',
    body: 'The page you are looking for does not exist or may have moved.',
    backHome: 'Back to Home',
  },
  footer: {
    mission: 'Simple, trusted oral health education for every Kenyan family.',
    explore: 'Explore',
    company: 'Company',
    legal: 'Legal',
    disclaimer:
      'DARAJA provides health education, not medical advice. For personal concerns, always consult a qualified oral health professional.',
    rights: 'All rights reserved.',
  },
  showcase: {
    typographyTitle: 'Typography — Manrope Variable',
    eyebrow: 'Section eyebrow',
    heroTitle: 'Your smile deserves better information.',
    heroSecond: 'Knowledge is the beginning of better oral health.',
    bodyText:
      'This is body text in Manrope at a comfortable reading size. It carries the main explanations across the site.',
    mutedText:
      'This is secondary text in the muted tone, used for captions and supporting detail.',
    buttonsTitle: 'Buttons',
    btnLg: 'Ask Daraja',
    btnMd: 'Find Dental Care',
    btnSm: 'Start Learning',
    btnAccent: 'Ask Your Question',
    btnSecondary: 'Explore Oral Health',
    btnGhost: 'Learn more',
    btnDisabled: 'Disabled',
    buttonsTip:
      'Tip: press the Tab key to see the terracotta focus ring on each button — keyboard users navigate this way.',
    paletteTitle: 'Palette',
    roleDeepTeal: 'Primary actions, headings',
    roleTealDark: 'Primary hover state',
    roleForest: 'Secondary sections',
    roleTerracotta: 'Highlights, accents',
    roleTerraDark: 'Accent buttons, tags',
    roleIvory: 'Page background',
    roleSand: 'Alternating sections',
    roleInk: 'Body text',
    roleMuted: 'Secondary text',
    elevationTitle: 'Elevation',
    softName: 'shadow-soft',
    softDesc: 'Resting cards and quiet surfaces.',
    liftName: 'shadow-lift',
    liftDesc: 'Hover states and emphasised moments.',
    footer:
      'Design system reference — every token and component on this page is the single source of truth for the whole site.',
  },
}

export type Dictionary = typeof en