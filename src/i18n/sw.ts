// Kiswahili dictionary — natural, conversational Kenyan Kiswahili.
// The `Dictionary` type guarantees every key in en.ts exists here too:
// delete or rename a key and TypeScript will stop you immediately.

import type { Dictionary } from './en'

export const sw: Dictionary = {
  brand: {
    tagline: 'Kuunganisha pengo kuelekea afya bora ya meno',
  },
  pages: {
    home: 'Mwanzo',
    learn: 'Kujifunza',
    ask: 'Uliza Daraja',
    find: 'Tafuta Daktari wa Meno',
    about: 'Kuhusu Sisi',
    faqs: 'Maswali',
    contact: 'Mawasiliano',
    privacy: 'Sera ya Faragha',
    terms: 'Masharti ya Matumizi',
    disclaimer: 'Kanusho la Kimatibabu',
  },
  navbar: {
    openMenu: 'Fungua menyu',
    closeMenu: 'Funga menyu',
  },
  placeholder: {
    badge: 'Inaendelea Kujengwa',
    body: 'Ukurasa huu ni sehemu ya mpango wa DARAJA na utafika katika hatua ijayo. Kwa sasa, unaweza kutembelea mfumo wa muundo au kurudi mwanzo.',
    backHome: 'Rudi Mwanzo',
  },
  notFound: {
    title: 'Ukurasa Haukupatikana',
    body: 'Ukurasa unautafuta haupo au unaweza kuwa umehamishwa.',
    backHome: 'Rudi Mwanzo',
  },
  footer: {
    mission: 'Elimu sahili na ya kuaminika ya afya ya meno kwa kila familia ya Kenya.',
    explore: 'Chunguza',
    company: 'Kampuni',
    legal: 'Kisheria',
    disclaimer:
      'DARAJA hutoa elimu ya afya, si ushauri wa matibabu. Kwa maswali ya kibinafsi, wasiliana daima na mtaalamu aliyeidhinishwa wa afya ya meno.',
    rights: 'Haki zote zimehifadhiwa.',
  },
  showcase: {
    typographyTitle: 'Maandishi — Manrope Variable',
    eyebrow: 'Lebo ndogo ya sehemu',
    heroTitle: 'Tabasamu lako linastahili habari bora.',
    heroSecond: 'Maarifa ni mwanzo wa afya bora ya meno.',
    bodyText:
      'Hii ni maandishi ya kawaida kwa herufi za Manrope kwa ukubwa unaofaa kusoma. Yanabeba maelezo makuu katika tovuti nzima.',
    mutedText:
      'Hii ni maandishi ya pili kwa rangi tulivu, hutumika kwa maelezo madogo na maelezo ya ziada.',
    buttonsTitle: 'Vitufe',
    btnLg: 'Uliza Daraja',
    btnMd: 'Tafuta Huduma ya Meno',
    btnSm: 'Anza Kujifunza',
    btnAccent: 'Uliza Swali Lako',
    btnSecondary: 'Chunguza Afya ya Meno',
    btnGhost: 'Jifunze zaidi',
    btnDisabled: 'Imezimwa',
    buttonsTip:
      'Kidokezo: tumia kitufe cha Tab kwenye kibodi ili kuona jinsi kila kitufe kinavyoashiriwa kinapochaguliwa — njia hii husaidia watumiaji wa kibodi.',
    paletteTitle: 'Rangi za chapa',
    roleDeepTeal: 'Vitufe vya msingi na vichwa',
    roleTealDark: 'Hali ya hover ya vitufe vya msingi',
    roleForest: 'Sehemu za pili za ukurasa',
    roleTerracotta: 'Vidokezo na mapambo',
    roleTerraDark: 'Vitufe vya mikazo na lebo',
    roleIvory: 'Mandhari ya ukurasa',
    roleSand: 'Sehemu mbadala za ukurasa',
    roleInk: 'Maandishi makuu',
    roleMuted: 'Maandishi ya pili',
    elevationTitle: 'Vivuli',
    softName: 'shadow-soft',
    softDesc: 'Kadi tulivu na sehemu za kawaida.',
    liftName: 'shadow-lift',
    liftDesc: 'Hali za hover na vipengele muhimu.',
    footer:
      'Marejeleo ya mfumo wa muundo — kila tokeni na kipengele kwenye ukurasa huu ni chanzo kimoja cha ukweli kwa tovuti nzima.',
  },
}