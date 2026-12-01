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
  learn: {
    eyebrow: 'The Learn library',
    title: 'Plain-language guides for everyday oral health',
    lead:
      'Short, practical guides on the things people actually ask about — written in simple words and free for everyone.',
    filterLabel: 'Filter guides by topic',
    filterAll: 'All topics',
    readGuide: 'Read guide',
    minutes: 'min read',
    categories: {
      basics: 'Everyday basics',
      pain: 'Pain & problems',
      gums: 'Gums & bleeding',
    },
    seeDentistTitle: 'When to see a dentist',
    seeDentistLead:
      'This guide is general education. Book a dental visit if any of the following applies to you:',
    articleDisclaimer:
      'DARAJA shares health education, not personal medical advice. A dentist can only diagnose and treat after examining you.',
    backToGuides: 'All guides',
    guideNotFoundTitle: 'Guide not found',
    guideNotFoundBody:
      'The guide you are looking for does not exist. Browse the library to find what you need.',
    libraryNote:
      'New guides are added step by step — the library grows as each guide is written carefully in both languages.',
  },
  ask: {
    eyebrow: 'In English and Kiswahili',
    title: 'Ask Daraja.',
    lead:
      'Simple answers about oral health, in your language. Daraja explains trusted information — it never diagnoses, and it tells you when it is time to see a dentist.',
    safetyNote:
      'Daraja explains and translates trusted information — it never diagnoses, never prescribes, and never replaces a visit to the dentist.',
    suggestionsLabel: 'Try asking',
    suggestions: [
      'How often should I brush my teeth?',
      'My child’s tooth has a black spot — what should I do?',
      'What is the best way to ease toothache at night?',
    ],
    welcome:
      'Habari! I’m Daraja, your oral health guide. Ask me about brushing, toothache, children’s teeth, or finding care near you. I share trusted information — I never diagnose, and in an emergency I will always show you the fastest way to get help.',
    inputLabel: 'Type your question',
    inputPlaceholder: 'Type your question…',
    send: 'Send',
    thinking: 'Daraja is thinking…',
    emergency: {
      title: 'This sounds urgent',
      body:
        'Daraja cannot examine you, and some problems cannot wait. If you are having trouble breathing or swallowing, if swelling is spreading, or if bleeding will not stop — go to the nearest hospital right away, or call 999 or 112.',
    },
    offline: {
      title: 'Daraja could not answer just now',
      body:
        'The answer service is temporarily unavailable. Please try again in a moment, or browse the reviewed guides in the Learn library.',
      link: 'Explore the Learn library',
    },
    disclaimer:
      'Daraja shares general information, not personal medical advice. For care that fits you, visit a dental clinic.',
    disclaimerLink: 'Read our medical disclaimer',
  },
  dentist: {
    eyebrow: 'Dental care nearby',
    title: 'Find a dentist near you',
    lead:
      'Explore dental clinics mapped in OpenStreetMap. Results are sorted by distance from your chosen point.',
    locationPrivacy:
      'Your location is used to find nearby clinics. We round the point to about 1 km before sending it to OpenStreetMap’s Overpass service; nothing is stored.',
    useMyLocation: 'Use my location',
    yourLocation: 'Your location',
    locationRequesting: 'Asking your browser for your location…',
    locationUnsupported:
      'This browser cannot share your location. Choose a county below instead.',
    locationDenied:
      'Location permission was denied. Choose a county below instead.',
    locationUnavailable:
      'Your location is unavailable right now. Choose a county below instead.',
    locationTimeout:
      'The location request timed out. Choose a county below instead.',
    countyLabel: 'County',
    countyPlaceholder: 'Choose a county',
    radiusLabel: 'Search radius',
    radiusOptions: { 8: '8 km', 15: '15 km', 30: '30 km' },
    chooseCountyHint:
      'Choose a county, widen the radius, or share your location to search mapped clinics.',
    searching: 'Searching OpenStreetMap…',
    resultsOne: '{count} dental clinic found within {radius} km of {place}.',
    resultsMany: '{count} dental clinics found within {radius} km of {place}.',
    emptyTitle: 'No mapped clinics found nearby',
    emptyBody:
      'OpenStreetMap coverage is incomplete in some areas. Try a wider radius or a nearby county. This result does not mean there are no dentists in the area.',
    emptyFilter: 'No clinics match this ownership filter.',
    errorTitle: 'Clinic search could not finish',
    errorUnavailable:
      'OpenStreetMap did not return clinic results. Check your connection and try again.',
    errorRateLimit:
      'OpenStreetMap is receiving many searches right now. Wait a little before trying again.',
    errorTimeout:
      'The search took too long to answer. Wait a moment, then try again.',
    retry: 'Try again',
    filterLabel: 'Filter clinics by ownership',
    filters: {
      all: 'All',
      public: 'Public',
      private: 'Private',
      community: 'Faith-based / community',
      unlisted: 'Not listed',
    },
    ownership: {
      public: 'Public',
      private: 'Private',
      community: 'Faith-based / community',
      unlisted: 'Ownership not listed',
    },
    filterCount: '{label} ({count})',
    clinicNameMissing: 'Dental clinic (name not listed)',
    distanceUnit: 'km',
    addressLabel: 'Address',
    hoursLabel: 'Opening hours',
    call: 'Call',
    website: 'Website',
    directions: 'Get directions',
    clinicListTitle: 'Nearby clinics',
    mapLabel: 'Map of nearby dental clinics',
    mapAlternative:
      'The nearby clinics list provides the same clinic information in text.',
    mapContributors: 'contributors',
    osmReminder:
      'Clinic details are added by OpenStreetMap volunteers. Call to confirm hours and services before travelling.',
    emergencyTitle: 'When to get urgent help',
    emergencyBody:
      'For severe facial swelling, trouble breathing or swallowing, or bleeding that will not stop, go to the nearest hospital or call 999 or 112.',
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
