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
      'Ask Daraja hutumia AI kutoa elimu ya jumla kuhusu afya ya kinywa. Si daktari wa meno, haiwezi kutambua ugonjwa au kuagiza dawa, wala haichukui nafasi ya kupimwa.',
    suggestionsLabel: 'Jaribu kuuliza',
    suggestions: [
      'Ni mara ngapi nisugu meno yangu?',
      'Kwa nini fizi hutokwa damu ninapotumia uzi wa meno?',
      'Ni nini husababisha meno kuoza?',
      'Ninawezaje kuzuia harufu mbaya ya mdomo?',
      'Watoto wanapaswa kumwona daktari wa meno kwa mara ya kwanza lini?',
      'Ni nini hutokea wakati wa matibabu ya mzizi wa jino?',
      'Mkaa ni salama kwa kufanya meno meupe?',
      'Mswaki wa miswak ni nini, na ushahidi unasema nini?',
    ],
    welcome:
      'Habari! Mimi ni Daraja, mwongozo wako wa afya ya meno. Niulize chochote kuhusu kusugu meno, maumivu ya jino, meno ya watoto, au kupata huduma karibu nawe. Natoa habari za kuaminika — sitoi utambuzi, na katika dharura nitakuonyesha njia ya haraka ya kupata msaada.',
    inputLabel: 'Andika swali lako',
    inputPlaceholder: 'Andika swali lako…',
    send: 'Tuma',
    clearConversation: 'Futa mazungumzo',
    generalInfo: 'Taarifa ya jumla ya kielimu',
    sourceLabel: 'Mwongozo unaohusiana wa Learn',
    linksTitle: 'Zaidi kutoka DARAJA',
    findDentistLink: 'Tafuta Daktari wa Meno',
    contactLink: 'Mawasiliano',
    thinking: 'Daraja anafikiri…',
    emergency: {
      title: 'Hii inaonekana kuwa dharura',
      body:
        'Huenda unahitaji huduma ya haraka sasa. Ukipata shida kupumua au kumeza, au uvimbe wa uso au shingo unaosambaa haraka, nenda hospitali iliyo karibu au piga 999 au 112. Damu isiyokoma, jino la kudumu lililotoka au maumivu makali yanahitaji huduma ya haraka ya meno sasa. Usisubiri jibu la mtandaoni.',
    },
    offline: {
      title: 'Ask Daraja haijaweza kujibu kwa sasa',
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
  infoPages: {
    lastUpdated: 'Ilisasishwa mwisho',
    legalDraft: 'Hati hii ni rasimu ya kazi na bado haijapitiwa na mtaalamu wa sheria.',
    about: {
      title: 'Kuhusu DARAJA',
      intro: 'DARAJA ni sehemu moja inayounganisha elimu ya afya ya kinywa, kutafuta huduma ya meno na maelezo ya kielimu yanayosaidiwa na AI.',
      sections: [
        { heading: 'Daraja la kuelekea taarifa muhimu', paragraphs: ['“Daraja” ni njia inayounganisha pande mbili. DARAJA humsaidia mtu kutoka kwenye swali au wasiwasi hadi kwenye taarifa zinazoeleweka na, inapofaa, njia ya kupata huduma ya kitaalamu ya meno. DARAJA si daktari wa meno, haitambui magonjwa wala haitoi huduma ya dharura.', 'Lengo ni kurahisisha kujifunza kuhusu tatizo, kutambua dalili zinazohitaji msaada wa haraka, kutafuta mtoa huduma na kuelewa hatua inayofuata katika sehemu moja.'] },
        { heading: 'Imetengenezwa kwa ajili ya nani?', paragraphs: ['DARAJA imeundwa kwanza kwa kuzingatia jamii za mijini za Nairobi ambazo hazipati huduma kwa urahisi, pamoja na watu wanaotumia simu zaidi kupata intaneti. Kurasa hutumia lugha rahisi na zimeundwa kwa skrini ndogo. Taarifa zinaweza kuwasaidia watu kote Kenya.'] },
        { heading: 'Unachoweza kutumia sasa', paragraphs: ['Learn ina miongozo mifupi ya afya ya kinywa kwa Kiingereza na Kiswahili. Ask Daraja ni mazungumzo ya kielimu yanayosaidiwa na AI; hayawezi kukupima au kukutambua. Find a Dentist hutafuta taarifa za kliniki zilizowekwa kwenye ramani na wachangiaji wa OpenStreetMap.'] },
        { heading: 'Kuhusu kliniki zilizo kwenye orodha', paragraphs: ['Find a Dentist hutumia taarifa zilizowekwa kwenye OpenStreetMap na watu wanaojitolea. DARAJA haikagui kliniki zilizo kwenye orodha, na taarifa zinaweza kukosekana au kuwa za zamani. DARAJA hailipishwi ili kliniki ionekane au ipangwe juu. Piga simu kuthibitisha taarifa kabla ya kusafiri. Unaweza kuripoti taarifa isiyo sahihi kupitia Contact.'] },
        { heading: 'Jinsi taarifa zinavyoandaliwa', paragraphs: ['Tovuti ina miongozo iliyoandikwa na majibu ya kielimu. Faili za mradi zilizopo hazithibitishi kuwa daktari wa meno au mtaalamu mwingine wa afya amekagua maudhui. TODO(owner): thibitisha na uandike utaratibu wa ukaguzi wa maudhui kabla ya kudai kuwa yamekaguliwa.'] },
        { heading: 'Nani anaendesha DARAJA?', paragraphs: ['DARAJA ilianzishwa na inaendeshwa na {founder}. Haiendeshwi na kampuni au shirika.'] },
        { heading: 'Mtazamo wetu', paragraphs: ['DARAJA inalenga kutumia lugha rahisi, kutowahukumu watu na kuwa mwangalifu kuhusu taarifa binafsi. Si tovuti ya hospitali, orodha ya matangazo ya kliniki, wala gumzo linalojifanya daktari wa meno. Soma Sera ya Faragha kuona jinsi taarifa zinavyoshughulikiwa.'] },
        { heading: 'Wasiliana nasi', paragraphs: ['Kliniki na mashirika ya kijamii yanaweza kutumia Contact kutoa maoni au kuuliza kuhusu kushiriki. Hakuna utaratibu wa kujisajili.'] },
      ],
    },
    aboutLinks: [
      { label: 'Sera ya Faragha', to: '/privacy' },
      { label: 'Mawasiliano', to: '/contact' },
      { label: 'Kanusho la Kimatibabu', to: '/medical-disclaimer' },
    ],
    faqs: {
      title: 'Maswali yanayoulizwa mara kwa mara',
      intro: 'Majibu kuhusu DARAJA na jinsi tovuti inavyofanya kazi.',
      questions: [
        { question: 'DARAJA ni nini?', answer: 'DARAJA inaunganisha miongozo ya afya ya kinywa, gumzo la kielimu linalosaidiwa na AI, na utafutaji wa kliniki zilizowekwa kwenye OpenStreetMap.' },
        { question: 'Nani anaendesha DARAJA?', answer: 'DARAJA ilianzishwa na inaendeshwa na Antonio Maxwell.' },
        { question: 'Je, kutumia DARAJA ni bure?', answer: 'DARAJA haitozwi kwa maudhui na zana za tovuti. Mtoa huduma wako wa intaneti anaweza kutoza matumizi ya data.' },
        { question: 'Je, Ask Daraja ni daktari wa meno?', answer: 'La. Ni taarifa za kielimu zinazosaidiwa na AI. Haiwezi kukupima, kutambua ugonjwa au kuchukua nafasi ya daktari wa meno.' },
        { question: 'Ninaweza kuuliza Ask Daraja nini?', answer: 'Unaweza kuuliza kuhusu afya ya kinywa, meno, fizi na taratibu za matibabu ya meno. Kwa tatizo lako binafsi, chukulia jibu kama taarifa ya jumla na zungumza na mtaalamu wa meno.' },
        { question: 'Je, Ask Daraja inaweza kunitambua au kuniambia nitumie dawa gani?', answer: 'La. Haiwezi kutambua ugonjwa, kuagiza dawa au kukuchagulia dawa. Soma Kanusho la Kimatibabu na zungumza na daktari wa meno au mfamasia kuhusu huduma yako.' },
        { question: 'Nifanye nini wakati wa dharura?', answer: 'DARAJA si huduma ya dharura. Tafuta msaada katika hospitali iliyo karibu au tumia nambari za dharura zilizo kwenye Kanusho la Kimatibabu.' },
        { question: 'Je, Ask Daraja hukumbuka mazungumzo yangu?', answer: 'Ukurasa huhifadhi ujumbe wa hivi karibuni kwenye kumbukumbu ya muda wakati uko wazi, na hutuma hadi ujumbe sita wa karibuni pamoja na swali jipya ili kusaidia maswali ya kufuatilia. Seva ya DARAJA haihifadhi gumzo hilo, wala haliwekwi kwenye hifadhi ya kivinjari.' },
        { question: 'Find a Dentist hufanya kazi vipi?', answer: 'Hutafuta taarifa za kliniki zilizo kwenye OpenStreetMap karibu na kituo cha kaunti au eneo unalochagua kushiriki. OpenStreetMap inaweza kuwa na taarifa zisizokamilika au za zamani.' },
        { question: 'Je, DARAJA hukagua kliniki?', answer: 'La. Wachangiaji wa OpenStreetMap huweka taarifa hizo na DARAJA haizikagui. Piga simu kuthibitisha kabla ya kusafiri.' },
        { question: 'Je, DARAJA huona eneo langu?', answer: 'Kivinjari huomba ruhusa ya eneo baada tu ya kubonyeza “Tumia eneo langu”. Utafutaji huzungusha eneo hilo hadi takriban kilomita 1 kabla ya kulituma kwa huduma ya Overpass ya OpenStreetMap. DARAJA haihifadhi eneo hilo.' },
        { question: 'DARAJA inatumia lugha zipi?', answer: 'Tovuti na Ask Daraja zinatumia Kiingereza na Kiswahili. Jibu jipya hutumia lugha uliyochagua kwenye tovuti, isipokuwa ukiomba lugha nyingine.' },
        { question: 'Ninawezaje kuripoti kosa au kuwasiliana na DARAJA?', answer: 'Tumia simu au WhatsApp iliyo kwenye Contact kuripoti taarifa isiyo sahihi ya kliniki, kuuliza swali la jumla au kutoa maoni.' },
        { question: 'Kliniki yangu inaweza kuorodheshwa?', answer: 'Taarifa za kliniki hutoka OpenStreetMap. DARAJA haiuzi nafasi kwenye orodha. Wasiliana na DARAJA kuuliza kuhusu kusahihisha taarifa za OpenStreetMap.' },
      ],
      moreInfo: 'Kwa taarifa za afya, tembelea Learn. Ili kuelewa mipaka ya tovuti hii, soma',
      disclaimerLink: 'Kanusho la Kimatibabu',
    },
    contact: {
      title: 'Wasiliana na DARAJA',
      intro: 'Piga simu au anza mazungumzo ya WhatsApp kwa kutumia vitufe hapa chini.',
      founder: 'DARAJA inaendeshwa na mwanzilishi wake,',
      call: 'Piga simu',
      whatsapp: 'Zungumza kupitia WhatsApp',
      number: 'Nambari ya simu',
      whatsappGreetingEn: 'Hello, I have a question about DARAJA.',
      whatsappGreetingSw: 'Habari, nina swali kuhusu DARAJA.',
      contactAboutTitle: 'Unaweza kuwasiliana na DARAJA kuhusu',
      contactAbout: ['Maswali ya jumla kuhusu tovuti', 'Kuripoti taarifa za kliniki zisizo sahihi', 'Kliniki au mashirika ya kijamii yanayotaka kushiriki', 'Maoni kuhusu tovuti'],
      safetyTitle: 'Usalama na faragha',
      safetyBody: 'Usitumie simu au WhatsApp kwa dharura ya kimatibabu au ushauri kuhusu afya yako binafsi. Kwa msaada wa haraka, nenda hospitali iliyo karibu au piga',
      privacyBody: 'Tafadhali usitume picha, nambari za kitambulisho au taarifa binafsi za afya. Hakuna anayeweza kukutambua kwa simu au WhatsApp. Ukiwasiliana na DARAJA kwa WhatsApp, mpokeaji ataona nambari yako ya simu, na masharti pamoja na sera ya faragha ya WhatsApp yatatumika kwenye mazungumzo hayo.',
      disclaimerLead: 'Soma kile ambacho DARAJA inaweza na haiwezi kufanya kwenye',
      disclaimerLink: 'Kanusho la Kimatibabu',
    },
    privacy: {
      title: 'Sera ya Faragha',
      intro: 'Sera hii inaeleza jinsi DARAJA inavyoshughulikia taarifa unapotumia tovuti, Ask Daraja, Find a Dentist au unapowasiliana nasi.',
      sections: [
        { heading: '1. Sisi ni nani', paragraphs: ['DARAJA ni tovuti inayowasaidia watu nchini Kenya kujifunza kuhusu afya ya kinywa, kuuliza maswali ya jumla kuhusu meno na kutafuta kliniki za meno. DARAJA inaendeshwa na mwanzilishi wake, Antonio Maxwell, kama mtu binafsi. Kwa sasa hakuna kampuni au shirika linaloiendesha. Katika sera hii, “sisi” na “DARAJA” vinamaanisha Antonio Maxwell katika jukumu lake la kuendesha DARAJA.', 'Unaweza kuwasiliana nasi kwa simu au WhatsApp kupitia +254 725 149 010.'] },
        { heading: '2. Muhtasari mfupi', bullets: ['Huhitaji akaunti. Hatukuombi jina, nambari ya kitambulisho, anwani ya nyumbani au taarifa za malipo.', 'Unapotumia Ask Daraja, maswali unayoandika hutumwa kwa seva yetu na huduma ya AI ya kampuni nyingine ili kuandaa jibu. Tafadhali usiandike jina, nambari ya simu au taarifa nyingine zinazokutambulisha.', 'Eneo lako hutumika tu ukibonyeza “Tumia eneo langu”. Tunalikadiria kwa umbali wa takriban kilomita moja kabla ya kutafuta, na hatulihifadhi kwenye seva za DARAJA.', 'Hatuuzi taarifa zako wala kuonyesha matangazo.', 'Hatuwapi kliniki maswali yako au taarifa za mawasiliano.', 'Unaweza kuuliza taarifa tulizo nazo kukuhusu na, pale sheria inaporuhusu, kuomba zisahihishwe au zifutwe kwa simu au WhatsApp.'] },
        { heading: '3. Taarifa tunazoweza kushughulikia na sababu zake', paragraphs: [] },
        { heading: '3.1 Ask Daraja', paragraphs: ['Taarifa: maswali unayoandika na ujumbe wako wa hivi karibuni katika ziara hiyo hiyo ili maswali ya kufuatilia yaeleweke. Pia tunatumia lugha uliyochagua (Kiingereza au Kiswahili) ili jibu litolewe kwa lugha hiyo.', 'Sababu: kuandaa jibu la swali lako.', 'Jinsi: ujumbe wako husafiri kutoka kwenye kivinjari hadi seva ya DARAJA, kisha kwa mtoa huduma wa AI wa kampuni nyingine anayeandika jibu. Hatukuombi utambulisho wako. Ukiandika mwenyewe taarifa binafsi au za afya, zitatumwa pia, kwa hiyo tafadhali usiziandike. Ask Daraja ni kwa taarifa za jumla pekee.', 'Hifadhi: DARAJA haihifadhi mazungumzo yako kwenye seva zake wala kuyaunganisha na utambulisho wako. Mtoa huduma wa AI hushughulikia maandishi hayo chini ya masharti yake na anaweza kuyahifadhi kwa muda. Tumia Ask Daraja kama huduma nyingine yoyote ya mtandaoni na usiweke taarifa binafsi kwenye maswali. Ujumbe hubaki kwenye kivinjari hadi ufute mazungumzo au uondoke kwenye ukurasa.'] },
        { heading: '3.2 Find a Dentist', paragraphs: ['Ukibonyeza “Tumia eneo langu”, kivinjari huomba ruhusa yako kwanza. Ukikubali, tunakadiria eneo lako kwa umbali wa takriban kilomita moja kabla ya kulitumia kutafuta kliniki zilizo karibu kupitia huduma ya Overpass ya OpenStreetMap. Eneo lako halisi hutumika kwenye kifaa chako pekee kukokotoa umbali. DARAJA haihifadhi eneo lako. Ukipenda, unaweza kuchagua kaunti badala yake bila kushiriki eneo.', 'Ramani hupakiwa kutoka seva za OpenStreetMap. Hii inamaanisha OpenStreetMap inaweza kuona anwani yako ya IP na maelezo ya kifaa. Ukigusa kiungo cha maelekezo, huduma nyingine kama Google Maps hufunguka, na sera ya faragha ya huduma hiyo hutumika.'] },
        // TODO(owner): Thibitisha matumizi ya nambari na ujumbe wa simu/WhatsApp pamoja na muda na utaratibu wa kufuta ujumbe kabla ya kuondoa taarifa ya rasimu.
        { heading: '3.3 Kuwasiliana nasi', paragraphs: ['Ukitupigia simu au kututumia ujumbe wa WhatsApp, tunaona nambari yako ya simu na chochote unachotuma. Tafadhali usitume picha, nambari za kitambulisho au taarifa binafsi za afya. Masharti na sera ya faragha ya WhatsApp hutumika kwa ujumbe unaotumwa huko, na kampuni yako ya simu hushughulikia simu.'] },
        { heading: '3.4 Taarifa za kiufundi', paragraphs: ['Watoa huduma wetu wa upangishaji wanaweza kurekodi taarifa za kiufundi kama anwani ya IP, aina ya kivinjari, kurasa zilizoombwa na muda wa maombi. Hii husaidia usalama na uendeshaji wa huduma. Seva yetu pia huhesabu kwa muda maombi kutoka kila anwani ya IP ili kuweka kikomo cha maswali kwa dakika na kuzuia matumizi mabaya. Hesabu hiyo ya muda haihifadhiwi kwenye hifadhidata ya DARAJA.'] },
        { heading: '3.5 Kifaa chako', paragraphs: ['DARAJA hukumbuka lugha uliyochagua kwenye kifaa chako ili tovuti ifunguke kwa lugha hiyo utakaporudi. Kwa sasa hatutumii vidakuzi vya matangazo au ufuatiliaji, wala zana za kuchanganua matumizi.'] },
        { heading: '4. Mambo tusiyofanya', bullets: ['Hatuuzi wala kukodisha taarifa zako.', 'Hatuonyeshi matangazo wala kuunda wasifu wako.', 'Hatushiriki mazungumzo ya Ask Daraja au taarifa zako za mawasiliano na kliniki au mtu mwingine kwa madhumuni ya matangazo.', 'Hatukusanyi rekodi za afya, rekodi za wagonjwa au picha za kliniki zinazoweza kumtambulisha mtu.'] },
        { heading: '5. Wengine wanaoshughulikia taarifa', paragraphs: ['Ili kuendesha DARAJA tunategemea huduma nyingine, kila moja ikiwa na masharti yake ya faragha:'], bullets: ['Watoa huduma wa upangishaji wanaowasilisha tovuti na seva.', 'Mtoa huduma wa AI wa kampuni nyingine anayeandika majibu ya Ask Daraja.', 'OpenStreetMap kwa ramani na utafutaji wa kliniki.', 'WhatsApp ukitutumia ujumbe huko, na Google Maps ukigusa kiungo cha maelekezo.', 'Mamlaka, ikiwa sheria itatulazimisha kushiriki taarifa.'] },
        { heading: '6. Uhamisho wa taarifa nje ya Kenya', paragraphs: ['Baadhi ya huduma hizi zinaweza kuchakata taarifa kwenye seva zilizo nje ya Kenya. Tunalenga kutuma taarifa zinazohitajika tu, kama eneo lililokadiriwa badala ya eneo halisi. Sheria za Kenya zina masharti kuhusu kutuma data binafsi nje ya nchi; mipango ya kila huduma inapaswa kuthibitishwa kabla ya uzinduzi.'] },
        { heading: '7. Muda wa kuhifadhi taarifa', bullets: ['Mazungumzo ya Ask Daraja: DARAJA haiyahifadhi. Ujumbe hubaki kwenye kivinjari hadi ufute mazungumzo au uondoke kwenye ukurasa. Mtoa huduma wa AI anaweza kuhifadhi maandishi yaliyotumwa chini ya masharti yake.', 'Eneo: DARAJA halilihifadhi.', 'Ujumbe wa simu na WhatsApp: hushughulikiwa ili kujibu au kutekeleza ujumbe wako. Rasimu hii haijaweka muda wa kuyahifadhi.', 'Kumbukumbu za kiufundi: huhifadhiwa na watoa huduma wa upangishaji kulingana na ratiba zao.', 'Lugha uliyochagua: hubaki kwenye kifaa chako hadi ufute data ya kivinjari.'] },
        { heading: '8. Kulinda taarifa', paragraphs: ['Tunachukua hatua zinazofaa kulinda taarifa. Hizi ni pamoja na kutumia miunganisho salama ya HTTPS, kuweka funguo za siri kwenye seva na kamwe si kwenye kivinjari, kuweka kikomo cha wanaoweza kufikia taarifa tulizonazo, na kupunguza idadi ya maombi yanayoweza kutumwa. Hakuna huduma ya mtandaoni iliyo salama kabisa. Ukidhani tatizo limetokea, tafadhali tujulishe.'] },
        { heading: '9. Chaguo na haki zako', paragraphs: ['Sheria ya Kenya ya Ulinzi wa Data ya mwaka 2019 huwapa watu haki kuhusu data yao binafsi. Haki hizi zinajumuisha kufahamishwa jinsi inavyotumika, kuipata, kupinga matumizi yake, na kuomba isahihishwe au ifutwe pale sheria inaporuhusu. Ili kuuliza kuhusu haki hizi, wasiliana nasi kwa simu au WhatsApp. Usiporidhika na jinsi taarifa zako zilivyoshughulikiwa, unaweza kuwasilisha malalamiko kwa Ofisi ya Kamishna wa Ulinzi wa Data (ODPC).'], bullets: ['Usibonyeze “Tumia eneo langu”; chagua kaunti badala yake.', 'Tumia kitufe cha kufuta mazungumzo ndani ya Ask Daraja.', 'Usiweke taarifa binafsi kwenye maswali au ujumbe wako.', 'Tumia mipangilio ya kivinjari kuzuia ruhusa ya eneo au kufuta data iliyohifadhiwa.'] },
        { heading: '10. Watoto', paragraphs: ['DARAJA ni tovuti ya elimu ya jumla. Hatukuombi jina au umri. Vijana wanapaswa kutumia Ask Daraja pamoja na mzazi au mtu mzima wanayemwamini na hawapaswi kushiriki taarifa binafsi. Ukidhani taarifa binafsi za mtoto zimetumwa kwetu, kwa mfano kupitia WhatsApp, tafadhali tujulishe.'] },
        { heading: '11. Viungo vya tovuti nyingine', paragraphs: ['DARAJA ina viungo vya tovuti na huduma nyingine, kama ramani na WhatsApp. Hatuwajibikii maudhui au taratibu zao za faragha.'] },
        { heading: '12. Mabadiliko ya sera hii', paragraphs: ['Tunaweza kusasisha sera hii. Tarehe iliyo juu inaonyesha ilipobadilishwa mara ya mwisho. Tukifanya mabadiliko muhimu, tutatoa taarifa kwenye tovuti.'] },
        { heading: '13. Mawasiliano', paragraphs: ['Antonio Maxwell, Mwanzilishi, DARAJA. Simu au WhatsApp: +254 725 149 010.'] },
      ],
    },
    privacyLinks: [
      { label: 'Mawasiliano', to: '/contact' },
      { label: 'Kanusho la Kimatibabu', to: '/medical-disclaimer' },
    ],
    terms: {
      title: 'Masharti ya Matumizi',
      intro: 'Masharti haya yanatumika unapotumia tovuti ya DARAJA, ikiwemo Learn, Ask Daraja na Find a Dentist. DARAJA inaendeshwa na mwanzilishi wake, Antonio Maxwell, kama mtu binafsi.',
      sections: [
        { heading: 'Muhtasari mfupi', bullets: ['DARAJA hutoa elimu ya jumla ya afya ya kinywa. Si ushauri wa kitabibu au wa meno.', 'Ask Daraja hutumia AI na inaweza kukosea. Haiwezi kukutambua wala kukuandikia dawa.', 'Wakati wa dharura, nenda hospitali iliyo karibu au piga 999 au 112.', 'Taarifa za kliniki kwenye Find a Dentist hazikaguliwi nasi. Tafadhali piga simu kwanza.', 'Tumia DARAJA kwa haki.', 'Sheria ya Kenya inatumika.'] },
        { heading: '1. Kuhusu masharti haya', paragraphs: ['Masharti haya yanatumika unapotumia tovuti ya DARAJA, ikiwemo miongozo ya Learn, Ask Daraja na Find a Dentist. Kwa kutumia DARAJA, unakubali masharti haya. Usipokubaliana nayo, tafadhali usitumie tovuti. DARAJA inaendeshwa na mwanzilishi wake, Antonio Maxwell, kama mtu binafsi. “Sisi” na “DARAJA” vinamaanisha yeye katika jukumu hilo. Tafadhali soma masharti haya pamoja na Sera yetu ya Faragha.'] },
        { heading: '2. DARAJA ni nini', paragraphs: ['“Daraja” humaanisha njia inayounganisha pande mbili. DARAJA ni sehemu moja ya kujifunza afya ya kinywa, kutafuta huduma ya meno na kupata taarifa zinazotayarishwa kwa msaada wa AI kwa uwajibikaji. Husaidia mtu kutoka kwenye swali au wasiwasi hadi taarifa inayoeleweka na, inapohitajika, kuelekea huduma ya kitaalamu. Haichukui nafasi ya daktari wa meno wala si huduma ya kutambua magonjwa.'] },
        { heading: '3. Taarifa za afya na dharura', bullets: ['Kila kitu kwenye DARAJA ni kwa elimu pekee. Si ushauri, utambuzi au matibabu ya kitabibu au ya meno.', 'DARAJA si mbadala wa uchunguzi wa mtaalamu wa meno au afya aliyehitimu. Kutumia DARAJA hakuundi uhusiano wa daktari na mgonjwa.', 'Usipuuze wala kuchelewesha kutafuta huduma kwa sababu ya ulichosoma au kuambiwa na DARAJA.', 'Nenda idara ya dharura ya hospitali iliyo karibu au piga 999 au 112 mara moja ukipata shida kupumua au kumeza, uvimbe wa uso au shingo unaosambaa haraka, au uvimbe unaoambatana na kujisikia mgonjwa sana.', 'Tafuta huduma ya haraka ya meno au kitabibu siku hiyo hiyo ikiwa una uvimbe mkubwa usoni, homa pamoja na maumivu ya jino, usaha, maambukizi yanayozidi, damu isiyokoma, maumivu makali au jino la kudumu lililotoka.'] },
        { heading: '4. Ask Daraja', bullets: ['Ask Daraja hutumia akili unde (AI). Jibu linaweza kuwa na makosa, kutokamilika au kupitwa na wakati, na linaweza kuelewa swali lako vibaya.', 'Hutoa taarifa za jumla. Haitambui magonjwa, haiagizi dawa au vipimo, haitafsiri picha, wala haitoi mpango binafsi wa matibabu.', 'Inaweza kueleza taratibu kama matibabu ya mzizi wa jino au kung’oa jino kwa jumla. Maelezo hayo hayamaanishi kuwa unahitaji matibabu hayo au kuwa yatakuwa hivyo kwako. Daktari wa meno anayekupima pekee ndiye anayeweza kukushauri kuhusu hali yako.', 'Hujibu kwa Kiingereza au Kiswahili kulingana na lugha uliyochagua. Tafsiri zinaweza kuwa na makosa.', 'Tafadhali usishiriki taarifa binafsi, wala usitumie Ask Daraja wakati wa dharura.', 'Ask Daraja inaweza kutopatikana nyakati fulani. Tunaweza kuweka kikomo cha maswali ili huduma iendelee kufanya kazi na kuzuia matumizi mabaya.', 'Unawajibikia maamuzi unayofanya baada ya kutumia Ask Daraja. Tafadhali thibitisha jambo lolote muhimu na daktari wa meno.'] },
        { heading: '5. Find a Dentist', bullets: ['Taarifa za kliniki hutoka kwa wachangiaji wa OpenStreetMap na vyanzo vingine vya umma. DARAJA haizihakiki. Zinaweza kuwa na makosa, kutokamilika au kuwa za zamani; kutokuwepo kwa kliniki kwenye orodha hakumaanishi kuwa haipo.', 'Kuorodheshwa si pendekezo, uthibitisho au mpangilio wa ubora. Hakuhakikishi leseni, sifa, ubora, usalama, bei, saa za kazi au upatikanaji wa kliniki. Tafadhali piga simu kwanza na uulize maelezo ya leseni. Unaweza pia kuthibitisha na Baraza la Madaktari na Madaktari wa Meno Kenya.', 'DARAJA hailipwi ili kliniki ionekane kwenye orodha au ichukue nafasi fulani.', 'DARAJA haipangi miadi. Unawasiliana na kliniki mwenyewe. Makubaliano yoyote ni kati yako na kliniki. DARAJA haiwajibikii huduma, gharama au matokeo yake.', 'Ukiona taarifa isiyo sahihi, tafadhali tujulishe kwa simu au WhatsApp.'] },
        { heading: '6. Miongozo ya Learn', paragraphs: ['Miongozo ya Learn ni nyenzo za elimu ya jumla zilizoandikwa kwa lugha rahisi. Tunajitahidi ziwe sahihi, lakini maarifa na mwongozo wa meno hubadilika, na miongozo haiwezi kushughulikia kila hali.'] },
        { heading: '7. Kutumia DARAJA kwa haki', paragraphs: ['Tafadhali usifanye mambo yafuatayo:'], bullets: ['Kuvunja sheria au kutumia DARAJA kumdhuru, kumsumbua au kumdanganya mtu.', 'Kujaribu kudukua, kulemea, kunakili au kutuma maombi ya kiotomatiki kwa DARAJA, au kukwepa vikomo vyake.', 'Kujaribu kufanya Ask Daraja ipuuze sheria zake za usalama au itoe maudhui hatari.', 'Kututumia taarifa binafsi za afya za mtu mwingine bila ruhusa yake.', 'Kututumia barua taka, ujumbe wa matusi au taarifa za uongo kuhusu kliniki.'] },
        { heading: '8. Kuwasiliana nasi', paragraphs: ['Unaweza kutupigia simu au kututumia WhatsApp kupitia +254 725 149 010. Nambari hii si ya dharura au ushauri wa afya, na hatuwezi kutambua ugonjwa kwa simu au ujumbe. Tafadhali usitume picha, nambari za kitambulisho au taarifa binafsi za afya.'] },
        { heading: '9. Umiliki na maudhui ya wengine', paragraphs: ['Maandishi, muundo na nembo ambazo ni mali ya DARAJA ni mali ya DARAJA na mwanzilishi wake. Unaweza kusoma tovuti, kushiriki viungo vyake na kuitumia kwa matumizi binafsi yasiyo ya kibiashara. Tafadhali usinakili au kuchapisha upya sehemu kubwa, au kuitumia kibiashara, bila kutuomba kwanza. Usitumie jina au nembo ya DARAJA kwa njia inayoweza kuwapotosha watu.', 'Data ya ramani ni © ya wachangiaji wa OpenStreetMap na inapatikana chini ya Leseni ya Hifadhidata Huria (Open Database Licence). Maudhui mengine ya wahusika wengine ni mali ya wamiliki wake.'] },
        { heading: '10. Huduma na viungo vingine', paragraphs: ['DARAJA inaunganisha na kutegemea huduma nyingine kama OpenStreetMap, WhatsApp na Google Maps. Hatuvidhibiti na hatuwajibikii maudhui, upatikanaji au taratibu zake za faragha.'] },
        { heading: '11. Mabadiliko na upatikanaji', paragraphs: ['Tunaweza kubadilisha, kusitisha kwa muda au kuacha sehemu yoyote ya DARAJA wakati wowote. Hatuahidi kuwa itapatikana kila wakati au kuwa haitakuwa na hitilafu.'] },
        { heading: '12. Hakuna dhamana', paragraphs: ['DARAJA hutolewa “kama ilivyo” na “kadiri inavyopatikana”. Kwa kiwango cha juu kinachoruhusiwa na sheria, hatuahidi kuwa taarifa zake ni sahihi, kamili au zinafaa kwa kusudi fulani.'] },
        // Kifungu cha kupunguza dhima kilichotolewa kinahitaji mapitio ya mtaalamu wa sheria aliyehitimu.
        { heading: '13. Mipaka ya uwajibikaji wetu', paragraphs: ['Kwa kiwango kinachoruhusiwa na sheria ya Kenya, hatuwajibikii hasara au madhara yanayotokana na kutumia DARAJA au kutegemea taarifa zake. Hii inajumuisha matokeo ya afya, maamuzi yaliyotokana na Ask Daraja au miongozo ya Learn, shughuli na kliniki, na kutopatikana au kuwa na makosa kwa huduma. Hakuna sehemu ya masharti haya inayopunguza wajibu ambao hauwezi kupunguzwa kisheria.'] },
        { heading: '14. Faragha', paragraphs: ['Jinsi tunavyoshughulikia taarifa imeelezwa kwenye Sera yetu ya Faragha.'] },
        { heading: '15. Mabadiliko ya masharti haya', paragraphs: ['Tunaweza kusasisha masharti haya. Tarehe iliyo juu inaonyesha yalipobadilishwa mara ya mwisho. Ukiendelea kutumia DARAJA baada ya mabadiliko, unakubali masharti yaliyosasishwa.'] },
        { heading: '16. Sheria inayotumika', paragraphs: ['Masharti haya yanaongozwa na sheria za Kenya, na mahakama za Kenya zinaweza kusikiliza mzozo wowote. Ukiwa na wasiwasi, tafadhali wasiliana nasi kwanza ili tujaribu kuutatua.'] },
        { heading: '17. Mawasiliano', paragraphs: ['Antonio Maxwell, Mwanzilishi, DARAJA. Simu au WhatsApp: +254 725 149 010.'] },
      ],
    },
    termsLinks: [
      { label: 'Kanusho la Kimatibabu', to: '/medical-disclaimer' },
      { label: 'Mawasiliano', to: '/contact' },
    ],
    disclaimer: {
      title: 'Kanusho la Kimatibabu',
      intro: 'DARAJA hutoa elimu ya afya ya kinywa pekee. Si huduma ya meno au matibabu.',
      sections: [
        { heading: 'Si mbadala wa kupimwa', paragraphs: ['DARAJA haiwezi kukupima au kutambua ugonjwa. Ask Daraja haiwezi kutambua, kuagiza dawa au kupendekeza matibabu binafsi, hata inapoeleza taratibu changamano za meno. Kutumia tovuti hii hakutengenezi uhusiano wa daktari na mgonjwa.', 'Usicheleweshe kutafuta huduma kwa sababu ya ulichosoma kwenye DARAJA. Muulize mtaalamu wa meno kuhusu dalili na matibabu yako binafsi.'] },
        { heading: 'Tafuta msaada wa haraka sasa', paragraphs: ['Tafuta huduma ya haraka ukipata shida kupumua au kumeza, uvimbe wa uso au shingo unaosambaa haraka, homa pamoja na maumivu au uvimbe wa jino, damu isiyokoma, maumivu makali au jino la kudumu lililotoka. Nenda hospitali iliyo karibu au piga'], bullets: ['999', '112'] },
      ],
    },
    disclaimerLinks: [
      { label: 'Tafuta Daktari wa Meno', to: '/find-a-dentist' },
      { label: 'Mawasiliano', to: '/contact' },
    ],
    relatedPagesLabel: 'Kurasa zinazohusiana',
  },
  placeholder: {
    badge: 'Inaendelea Kujengwa',
    body: 'Ukurasa huu ni sehemu ya mpango wa DARAJA na utafika katika hatua ijayo. Kwa sasa, unaweza kutembelea mfumo wa muundo au kurudi mwanzo.',
    backHome: 'Rudi Mwanzo',
  },
  notFound: {
    title: 'Ukurasa Haukupatikana',
    body: 'Ukurasa huo haujapatikana. Tumia kiungo kimoja kati ya hivi kuendelea.',
    backHome: 'Rudi Mwanzo',
    linksLabel: 'Kurasa zinazoweza kusaidia',
    learn: 'Kujifunza',
    ask: 'Uliza Daraja',
    find: 'Tafuta Daktari wa Meno',
    contact: 'Mawasiliano',
  },
  footer: {
    mission: 'Elimu sahili na ya kuaminika ya afya ya meno kwa kila familia ya Kenya.',
    explore: 'Chunguza',
    company: 'Kuhusu DARAJA',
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
