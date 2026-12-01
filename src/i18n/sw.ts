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
  home: {
    hero: {
      eyebrow: 'Elimu bila malipo ya afya ya meno · kwa Kenya',
      title: 'Kuunganisha pengo kuelekea afya bora ya meno.',
      lead:
        'Daraja hukupa majibu sahili na ya kuaminika kuhusu meno na fizi zako — kwa Kiswahili na Kiingereza, bila malipo kabisa, popote ulipo.',
      ctaPrimary: 'Anza Kujifunza',
      ctaSecondary: 'Uliza Daraja',
      chips: {
        pain: 'Maumivu ya meno',
        basics: 'Kusafisha na kutunza meno',
        kids: 'Meno ya watoto',
        care: 'Kupata daktari wa meno',
      },
      badgeLanguages: 'Kiswahili & Kiingereza',
      badgeFree: 'Bila malipo',
    },
    paths: {
      eyebrow: 'Unachoweza kufanya hapa',
      title: 'Njia tatu za kupata msaada',
      lead:
        'Kila kitu kwenye Daraja ni bila malipo, kimeandikwa kwa lugha sahili, na kinakuambia wazi kile ambacho kinaweza na kile ambacho hakiwezi kufanya.',
      learn: {
        title: 'Kujifunza',
        desc:
          'Miongozo mifupi na ya lugha rahisi kuhusu mambo ya kila siku — kusafisha meno, maumivu ya meno, fizi zinazotokwa damu, na meno ya watoto — yaliyoandaliwa kwa makini kwa familia za Kenya.',
        action: 'Tazama miongozo',
      },
      ask: {
        title: 'Uliza Daraja',
        desc:
          'Msaidizi wa AI hujibu swali lako kuhusu afya ya meno papo hapo — na hukuambia wazi wakati wowote ni bora uonane na daktari halisi.',
        action: 'Uliza swali lako',
      },
      find: {
        title: 'Tafuta Daktari wa Meno',
        desc:
          'Orodha sahili inayokusaidia kupata huduma halali ya meno karibu nawe — ya umma na ya binafsi — bila kukisia.',
        action: 'Tafuta huduma karibu nawe',
      },
    },
    emergency: {
      label: 'Dharura',
      title: 'Matatizo mengine ya meno hayawezi kusubiri.',
      body:
        'Ukikuta ugumu wa kupumua au kumeza, uvimbe unaosambaa hadi jicho au shingo, damu isiyokoma, au jino lililopigwa nje — nenda hospitali iliyo karibu mara moja, au piga 999 au 112.',
    },
    mission: {
      eyebrow: 'Kwa nini Daraja ipo',
      title: 'Habari bora ni daraja la kwanza.',
      body:
        'Magonjwa mengi ya afya ya meno yanaweza kuzuika mtu akiiyaelewa mapema — ila habari za kuaminika hazifiki kila mtu kwa urahisi. Daraja ilianzishwa kujaza pengo hili: elimu bila malipo, kwa lugha sahili ambazo Wakenya wanazungumza kila siku, ili uweze kuchukua hatua mapema na kujua wakati wa kuonana na mtaalamu.',
      cta: 'Soma hadithi yetu',
    },
    finalCta: {
      title: 'Tabasamu lako linastahili habari bora.',
      body: 'Anza na miongozo yetu, au ulize swali ambalo umekuwa ukiwachelewesha.',
      primary: 'Chunguza miongozo',
      secondary: 'Uliza Daraja',
    },
  },
  learn: {
    eyebrow: 'Maktaba ya Kujifunza',
    title: 'Miongozo ya lugha rahisi kwa afya ya meno ya kila siku',
    lead:
      'Miongozo mifupi na ya vitendo kuhusu mambo ambayo watu huuliza kweli — yameandikwa kwa maneno sahili na ni bila malipo kwa wote.',
    filterLabel: 'Chuja miongozo kwa mada',
    filterAll: 'Mada zote',
    readGuide: 'Soma mwongozo',
    minutes: 'dakika za kusoma',
    categories: {
      basics: 'Misingi ya kila siku',
      pain: 'Maumivu na matatizo',
      gums: 'Fizi na kutokwa damu',
    },
    seeDentistTitle: 'Ni lini uonane na daktari wa meno',
    seeDentistLead:
      'Mwongozo huu ni elimu ya jumla. Panga kuonana na daktari wa meno kama yoyote ya haya inakuhusu:',
    articleDisclaimer:
      'DARAJA hutoa elimu ya afya, si ushauri wa kimatibabu wa kibinafsi. Ni daktari wa meno tu, baada ya ukaguzi, anayeweza kupima na kutibu.',
    backToGuides: 'Miongozo yote',
    guideNotFoundTitle: 'Mwongozo haupatikani',
    guideNotFoundBody:
      'Mwongozo unautafuta haupo. Chunguza maktaba kupata ule unaohitaji.',
    libraryNote:
      'Miongozo mipya huongezwa hatua kwa hatua — maktaba hukua kadiri kila mwongozo unapoandikwa kwa makini kwa lugha zote mbili.',
  },
  ask: {
    eyebrow: 'Kwa Kiswahili na Kiingereza',
    title: 'Uliza Daraja.',
    lead:
      'Majibu sahili kuhusu afya ya meno, kwa lugha yako. Daraja anaeleza habari za kuaminika — hatoi utambuzi, na hukuambia ni lini uonane na daktari.',
    safetyNote:
      'Daraja hutoa maelezo na tafsiri ya habari za kuaminika — hatoi utambuzi, hatoi dawa, wala haibadilishi daktari wa meno.',
    suggestionsLabel: 'Jaribu kuuliza',
    suggestions: [
      'Ni mara ngapi nisugu meno yangu?',
      'Jino la mtoto wangu lina doa jeusi — nifanye nini?',
      'Ni njia gani bora ya kutuliza maumivu ya meno usiku?',
    ],
    welcome:
      'Habari! Mimi ni Daraja, mwongozo wako wa afya ya meno. Niulize chochote kuhusu kusugu meno, maumivu ya jino, meno ya watoto, au kupata huduma karibu nawe. Natoa habari za kuaminika — sitoi utambuzi, na katika dharura nitakuonyesha njia ya haraka ya kupata msaada.',
    inputLabel: 'Andika swali lako',
    inputPlaceholder: 'Andika swali lako…',
    send: 'Tuma',
    thinking: 'Daraja anafikiri…',
    emergency: {
      title: 'Hii inaonekana kuwa dharura',
      body:
        'Daraja hawezi kukupima, na matatizo mengine hayawezi kusubiri. Ikiwa unapata ugumu wa kupumua au kumeza, ikiwa uvimbe unaenea, au ikiwa damu haiishi — nenda hospitali iliyo karibu mara moja, au piga 999 au 112.',
    },
    offline: {
      title: 'Daraja haijaweza kujibu kwa sasa',
      body:
        'Huduma ya majibu haipatikani kwa sasa. Tafadhali jaribu tena baada ya muda mfupi, au soma miongozo iliyokaguliwa katika maktaba ya Learn.',
      link: 'Chunguza maktaba ya Learn',
    },
    disclaimer:
      'Daraja hutoa habari za jumla, si ushauri wa kimatibabu wa kibinafsi. Kwa huduma inayokufaa, tembelea kliniki ya meno.',
    disclaimerLink: 'Soma kanusho yetu ya kimatibabu',
  },
  dentist: {
    eyebrow: 'Huduma ya meno iliyo karibu',
    title: 'Tafuta daktari wa meno karibu nawe',
    lead:
      'Chunguza kliniki za meno zilizo kwenye ramani ya OpenStreetMap. Matokeo hupangwa kwa umbali kutoka eneo ulilochagua.',
    locationPrivacy:
      'Eneo lako hutumika kutafuta kliniki zilizo karibu. Tunazungusha eneo hilo hadi takriban kilomita 1 kabla ya kulituma kwa huduma ya OpenStreetMap ya Overpass; hatulihifadhi.',
    useMyLocation: 'Tumia eneo langu',
    yourLocation: 'Eneo lako',
    locationRequesting: 'Tunaiomba kivinjari chako kitutumie eneo lako…',
    locationUnsupported:
      'Kivinjari hiki hakiwezi kushiriki eneo lako. Chagua kaunti hapa chini badala yake.',
    locationDenied:
      'Ruhusa ya kutumia eneo imekataliwa. Chagua kaunti hapa chini badala yake.',
    locationUnavailable:
      'Eneo lako halipatikani kwa sasa. Chagua kaunti hapa chini badala yake.',
    locationTimeout:
      'Ombi la eneo limechukua muda mrefu. Chagua kaunti hapa chini badala yake.',
    countyLabel: 'Kaunti',
    countyPlaceholder: 'Chagua kaunti',
    radiusLabel: 'Umbali wa kutafuta',
    radiusOptions: { 8: 'km 8', 15: 'km 15', 30: 'km 30' },
    chooseCountyHint:
      'Chagua kaunti, ongeza umbali wa kutafuta, au shiriki eneo lako ili kutafuta kliniki zilizo kwenye ramani.',
    searching: 'Inatafuta kwenye OpenStreetMap…',
    resultsOne: 'Kliniki 1 ya meno imepatikana ndani ya kilomita {radius} kutoka {place}.',
    resultsMany:
      'Kliniki {count} za meno zimepatikana ndani ya kilomita {radius} kutoka {place}.',
    emptyTitle: 'Hakuna kliniki zilizo kwenye ramani zilizopatikana karibu',
    emptyBody:
      'Taarifa za OpenStreetMap hazijakamilika katika baadhi ya maeneo. Jaribu umbali mkubwa zaidi au kaunti ya jirani. Matokeo haya hayamaanishi kwamba hakuna madaktari wa meno katika eneo hilo.',
    emptyFilter: 'Hakuna kliniki zinazolingana na kichujio hiki cha umiliki.',
    errorTitle: 'Utafutaji wa kliniki haukukamilika',
    errorUnavailable:
      'OpenStreetMap haikurejesha matokeo ya kliniki. Kagua muunganisho wako wa intaneti kisha ujaribu tena.',
    errorRateLimit:
      'OpenStreetMap inapokea maombi mengi ya utafutaji kwa sasa. Subiri kidogo kabla ya kujaribu tena.',
    errorTimeout:
      'Utafutaji umechukua muda mrefu sana kujibiwa. Subiri kidogo, kisha ujaribu tena.',
    retry: 'Jaribu tena',
    filterLabel: 'Chuja kliniki kulingana na umiliki',
    filters: {
      all: 'Zote',
      public: 'Za umma',
      private: 'Za binafsi',
      community: 'Za kidini / kijamii',
      unlisted: 'Hazijaorodheshwa',
    },
    ownership: {
      public: 'Ya umma',
      private: 'Ya binafsi',
      community: 'Ya kidini / kijamii',
      unlisted: 'Umiliki haujaorodheshwa',
    },
    filterCount: '{label} ({count})',
    clinicNameMissing: 'Kliniki ya meno (jina halijaorodheshwa)',
    distanceUnit: 'km',
    addressLabel: 'Anwani',
    hoursLabel: 'Saa za kazi',
    call: 'Piga simu',
    website: 'Tovuti',
    directions: 'Pata maelekezo',
    clinicListTitle: 'Kliniki zilizo karibu',
    mapLabel: 'Ramani ya kliniki za meno zilizo karibu',
    mapAlternative:
      'Orodha ya kliniki zilizo karibu inatoa taarifa zilezile kwa maandishi.',
    mapContributors: 'wachangiaji',
    osmReminder:
      'Taarifa za kliniki huongezwa na watu wanaochangia OpenStreetMap. Piga simu kuthibitisha saa za kazi na huduma kabla ya kusafiri.',
    emergencyTitle: 'Wakati wa kutafuta msaada wa haraka',
    emergencyBody:
      'Kwa uvimbe mkubwa usoni, shida ya kupumua au kumeza, au damu isiyokoma, nenda hospitali iliyo karibu au piga 999 au 112.',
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
