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
  home: {
    hero: {
      eyebrow: 'Free oral health education · made for Kenya',
      title: 'Bridging the gap to better oral health.',
      lead:
        'Daraja gives you simple, trustworthy answers about your teeth and gums — in English and Kiswahili, completely free, wherever you are.',
      ctaPrimary: 'Start Learning',
      ctaSecondary: 'Ask Daraja',
      chips: {
        pain: 'Toothache & pain',
        basics: 'Brushing & flossing',
        kids: 'Children’s teeth',
        care: 'Finding a dentist',
      },
      badgeLanguages: 'English & Kiswahili',
      badgeFree: 'Free',
    },
    paths: {
      eyebrow: 'What you can do here',
      title: 'Three ways Daraja helps you',
      lead:
        'Everything on Daraja is free, written in plain language, and honest about what it can and cannot do.',
      learn: {
        title: 'Learn',
        desc:
          'Short, plain-language guides on the everyday things — brushing, toothache, bleeding gums, children’s teeth — written with Kenyan families in mind.',
        action: 'Browse the guides',
      },
      ask: {
        title: 'Ask Daraja',
        desc:
          'An AI assistant that answers your oral health questions in seconds — and always tells you honestly when it is time to see a real dentist.',
        action: 'Ask your question',
      },
      find: {
        title: 'Find a Dentist',
        desc:
          'A simple directory to help you locate qualified dental care near you, public and private, without guesswork.',
        action: 'Find care near you',
      },
    },
    emergency: {
      label: 'Emergency',
      title: 'Some dental problems cannot wait.',
      body:
        'Difficulty breathing or swallowing, swelling that spreads towards the eye or neck, bleeding that will not stop, or a tooth knocked out — go to the nearest hospital right away, or call 999 or 112.',
    },
    mission: {
      eyebrow: 'Why Daraja exists',
      title: 'Good information is the first bridge.',
      body:
        'Most oral health problems can be prevented when people understand them early — yet trusted information is not easy for everyone to reach. Daraja exists to close that gap: free, plain-language education in the languages Kenyans speak every day, so you can act early and know when it is time to see a professional.',
      cta: 'Read our story',
    },
    finalCta: {
      title: 'Your smile deserves better information.',
      body: 'Start with a guide, or ask the question you have been putting off.',
      primary: 'Explore the guides',
      secondary: 'Ask Daraja',
    },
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