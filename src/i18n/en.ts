// English dictionary — the source of truth for every string on the site.
// The Dictionary type below forces src/i18n/sw.ts to keep the exact same
// shape: TypeScript will flag any missing or extra key in the Kiswahili file.

export const en = {
  brand: {
    tagline: 'Bridging the gap to better oral health',
  },
  showcase: {
    headerCta: 'Ask Daraja',
    tempSwitchNote:
      'Your choice is saved on this device, and you can change it at any point. The permanent switcher joins the navbar in the next stage.',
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
    footer: 'Stage 3 complete — the language engine is live. Next: navigation and layout.',
  },
}

export type Dictionary = typeof en