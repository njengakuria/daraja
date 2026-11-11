// The Learn library's content model.
//
// Page-level UI strings (headings, buttons, labels) live in the i18n
// dictionaries. Guide CONTENT lives here, structured and bilingual, so an
// article can switch language instantly without reloading anything.
//
// Every guide must:
//  - give real, plain-language education only (no diagnosis, no prescriptions)
//  - end with a "when to see a dentist" list (medical safety)
//  - be complete in BOTH en and sw before it ships (the types below enforce it)

export type GuideCategory = 'basics' | 'pain' | 'gums'

export interface GuideSection {
  heading: string
  body: string[] // one or more paragraphs
}

export interface LocalizedGuide {
  title: string
  summary: string
  sections: GuideSection[]
  seeDentist: string[]
}

export interface Guide {
  slug: string // URL piece: /learn/:slug
  category: GuideCategory
  minutes: number // honest reading-time estimate
  en: LocalizedGuide
  sw: LocalizedGuide
}

export const guideCategories: GuideCategory[] = ['basics', 'pain', 'gums']

// Presentation helper shared by the Learn index and article pages.
// Plain string literals so Tailwind can see every class name.
export const categoryStyles: Record<GuideCategory, string> = {
  basics: 'bg-deep-teal/10 text-deep-teal',
  pain: 'bg-terra-dark/10 text-terra-dark',
  gums: 'bg-forest-green/10 text-forest-green',
}

export function getGuide(slug: string | undefined): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export const guides: Guide[] = [
  {
    slug: 'brushing',
    category: 'basics',
    minutes: 4,
    en: {
      title: 'Brushing your teeth the right way',
      summary:
        'Twice a day, two minutes, fluoride toothpaste — the small habits that prevent most dental problems.',
      sections: [
        {
          heading: 'Why brushing matters',
          body: [
            'Every day, a soft layer of bacteria called plaque forms on your teeth. If it is not removed, it hardens into tartar that only a dental professional can remove, and it leads to tooth decay and gum disease.',
            'Brushing removes plaque before it can do damage. Done well, it is the single most effective habit for protecting your teeth and gums — and it costs almost nothing.',
          ],
        },
        {
          heading: 'Twice a day, two minutes each time',
          body: [
            'Brush once before bed and once more during the day. Two minutes is the target: divide your mouth into four corners and give each one about 30 seconds. A phone timer works well, and children often brush longer with a short song.',
            'The brush before bed matters most — the flow of saliva drops while you sleep, so bacteria left behind get a quiet night to do harm.',
          ],
        },
        {
          heading: 'Fluoride toothpaste and a soft brush',
          body: [
            'Fluoride is what makes toothpaste work: it strengthens enamel and can repair early decay before it becomes a cavity. Look for the word fluoride on the pack.',
            'Choose a brush with soft bristles and a head small enough to reach your back teeth. Scrubbing hard does not clean better — it wears away enamel and injures gums. Gentle circles are enough.',
          ],
        },
        {
          heading: 'Spit, don’t rinse',
          body: [
            'After brushing, spit out the foam but do not rinse your mouth with water. The thin film of fluoride that stays on your teeth keeps protecting them until the next brush. It feels strange at first, but it is one of the easiest upgrades you can make.',
          ],
        },
        {
          heading: 'Clean between your teeth every day',
          body: [
            'A brush cannot reach the spaces between your teeth or under the gumline — exactly where decay and gum problems like to start. Use dental floss or a small interdental brush once a day, gently.',
            'If your gums bleed a little at first, keep going gently; that usually settles within a week or two.',
          ],
        },
        {
          heading: 'Retire your brush every three months',
          body: [
            'Bristles wear out and splay, and a worn brush cleans badly. Replace it every three months, or sooner if the bristles start to bend. After a cold, flu, or any mouth infection, start with a fresh one.',
          ],
        },
      ],
      seeDentist: [
        'Your gums keep bleeding even though you brush gently twice a day',
        'Bad breath persists despite good daily cleaning',
        'You can see brown, white, or black spots on your teeth that do not wash away',
        'It has been more than a year since your last dental check-up',
      ],
    },
    sw: {
      title: 'Kusafisha meno kwa usahihi',
      summary:
        'Mara mbili kwa siku, dakika mbili, mswaki wa fluoride — tabia ndogo zinazozuia matatizo mengine mengi ya meno.',
      sections: [
        {
          heading: 'Kwa nini kusafisha meno ni muhimu',
          body: [
            'Kila siku, kanda nyororo ya bakteria inayoitwa plaque hutengeneza kwenye meno yako. Kama haiondolewi, huwahi kuwa ganda gumu (tartar) ambalo ni daktari wa meno tu anayeweza kuliondoa, na husababisha kuoza kwa meno na magonjwa ya fizi.',
            'Kusafisha meno huondoa plaque kabla ya kuleta uharibifu. Ukiifanya vizuri, ni tabia yenye nguvu kuliko zote kwa kulinda meno na fizi zako — na gharama yake ni ndogo kabisa.',
          ],
        },
        {
          heading: 'Mara mbili kwa siku, dakika mbili kila mara',
          body: [
            'Safisha meno kabla ya kulala na mara moja zaidi mchana. Lengo ni dakika mbili: gawanya mdomo wako kona nne na upe kila kona sekunde thelathini. Kipima muda cha simu hufanya kazi vizuri, na watoto mara nyingi husafisha muda mrefu zaidi kwa wimbo mfupi.',
            'Usafishaji kabla ya kulala ni muhimu zaidi — mtiririko wa mate hupungua unapolala, hivyo bakteria waliobaki hupata usiku mzima wa kimya wa kudhuru.',
          ],
        },
        {
          heading: 'Mswaki wa fluoride na brashi laini',
          body: [
            'Fluoride ndiyo inayofanya mswaki kazi: huimarisha kioo cha meno na hutengemeza uharibifu wa mwanzo kabla haujawa kuvu. Tafuta neno fluoride kwenye kifurushi.',
            'Chagua brashi yenye nywele laini na kichwa kidogo kinachofikisha meno ya nyuma. Kusugu kwa nguvu hakusafishi vizuri zaidi — huimea kioo cha meno na kuumiza fizi. Miduara laini inatosha.',
          ],
        },
        {
          heading: 'Temusha, usioshe',
          body: [
            'Baada ya kusafisha, temusha ubleki lakini usioshe mdomo wako kwa maji. Kanda nyepesi ya fluoride inayobaki kwenye meno huendelea kuyalinda hadi usafishaji ujao. Mwanzoni unaehisi ni ya ajabu, ila ni uboreshaji rahisi kuliko wote unayoweza kufanya.',
          ],
        },
        {
          heading: 'Safisha kati ya meno kila siku',
          body: [
            'Brashi hufikia nafasi kati ya meno na chini ya fizi — mahali hasa pakuanzia kuoza kwa meno na matatizo ya fizi. Tumia uzi wa meno (dental floss) au brashi ndogo ya interdental mara moja kwa siku, kwa upole.',
            'Kama fizi zitatokwa damu kidogo mwanzoni, endelea taratibu; kwa kawaida hutulia ndani ya wiki moja au mbili.',
          ],
        },
        {
          heading: 'Badilisha brashi yako kila miezi mitatu',
          body: [
            'Nywele za brashi huchoka na kufunjika, na brashi iliyochoka husafisha vibaya. Badilisha kila miezi mitatu, au mapema zaidi kama nywele zimeanza kupenyuka. Baada ya mafua au maambukizi yoyote ya mdomo, anza na mpya.',
          ],
        },
      ],
      seeDentist: [
        'Fizi zinatokwa damu hata unaposafisha kwa upole mara mbili kwa siku',
        'Hedi ya mdomo haipotei hata unaposafisha meno vizuri kila siku',
        'Unaona doa kahawia, nyeupe, au nyeusi kwenye meno ambayo hayaotholewi kwa maji',
        'Imepita zaidi ya mwaka mmoja bila ukaguzi wa meno',
      ],
    },
  },
  {
    slug: 'toothache',
    category: 'pain',
    minutes: 3,
    en: {
      title: 'Toothache: what helps and what to do next',
      summary:
        'Safe steps you can take at home today — and the signs that mean you should see a dentist now.',
      sections: [
        {
          heading: 'What a toothache usually means',
          body: [
            'A toothache is a signal, not a diagnosis. The most common causes are decay that has reached the softer inside of the tooth, an infected or swollen gum, a cracked tooth, food wedged tightly between teeth, or grinding in your sleep.',
            'Only an examination can tell you which one it is — but there are safe ways to calm the pain while you arrange to be seen.',
          ],
        },
        {
          heading: 'Safe steps you can take at home',
          body: [
            'Rinse gently with warm salt water: half a teaspoon of salt in a glass of warm water. Slide floss carefully around the sore tooth — a piece of trapped food can cause surprising pain.',
            'If you take pain medicine from a pharmacy, follow the packet instructions exactly and never exceed the stated dose. A cool cloth held against the cheek can ease swelling. Avoid very hot, very cold, or sugary things on the sore side.',
          ],
        },
        {
          heading: 'What not to do',
          body: [
            'Never place aspirin or any other medicine directly against the tooth or gum — it burns the tissue and makes things worse.',
            'Do not start leftover antibiotics. They do not fix the cause of a toothache, and taking them without need harms you and the wider community. A tooth that hurts usually needs dental treatment, not just medicine.',
          ],
        },
        {
          heading: 'Watch the clock',
          body: [
            'Note when the pain started and what sets it off. Pain that lasts more than two days needs a dentist even if medicine quiets it down, because the cause keeps developing quietly behind the pain.',
          ],
        },
      ],
      seeDentist: [
        'The pain is severe, wakes you at night, or medicine does not touch it',
        'Your cheek, face, or jaw is swollen, or the swelling is spreading',
        'You have a bad taste in your mouth with fever, or you feel generally unwell — possible infection',
        'Swallowing or breathing becomes difficult — go to the nearest hospital immediately',
        'A tooth is broken, or knocked out completely',
      ],
    },
    sw: {
      title: 'Maumivu ya meno: yanayosaidia na hatua zinazofuata',
      summary:
        'Hatua salama unazoweza kuchukua nyumbani leo — na ishara zinazoonyesha ni wakati wa kuonana na daktari sasa.',
      sections: [
        {
          heading: 'Maumivu ya meno yamaanisha nini kwa kawaida',
          body: [
            'Maumivu ya meno ni ishara, si utambuzi. Sababu za kawaida ni kuoza kufikia sehemu ndogo za ndani ya jino, fizi lililovimba au lililoambukizwa, jino lililopasuka, chakula kilichoshtua kati ya meno, au kusaga meno unapolala.',
            'Ni ukaguzi tu unaoweza kuambua ni ipi — ila kuna njia salama za kuutuliza huku ukipanga kuonana na daktari.',
          ],
        },
        {
          heading: 'Hatua salama za nyumbani',
          body: [
            'Oshea mdomo taratibu kwa maji ya uvuguvugu yenye chumvi: nusu kijikopo cha chumvi kwenye glasi ya maji ya uvuguvugu. Pitisha uzi wa meno taratibu karibu na jino linalouma — kipande cha chakula kilichozama kinaweza kusababisha maumivu ya kushangaza.',
            'Ukitumia dawa za maumivu kutoka duka la dawa, fuata maelekezo ya kifurushi kwa ukamilifu na usizidishe dozi iliyoelekezwa. Kitambaa baridi chenye kushikwa juu ya shavu hupunguza uvimbe. Epuka vitu vya joto sana, baridi sana, au vyenye sukari nyingi upande unaouma.',
          ],
        },
        {
          heading: 'Usifanye haya',
          body: [
            'Usiweke aspirini au dawa nyingine yoyote moja kwa moja kwenye jino au fizi — inaunguza tishu na kufanya hali kuwa mbaya.',
            'Usianze antibiotiki zilizobaki kutoka ugonjwa wa awali. Hazitatua sababu ya maumivu ya meno, na kuzitumia bila haja kumadhuru wewe na jamii kwa ujumla. Jino linalouma kwa kawaida linahitaji matibabu ya meno, si dawa peke yake.',
          ],
        },
        {
          heading: 'Fuatilia muda',
          body: [
            'Kumbuka maumivu yalianza lini na nini yanachochea. Maumivu yanayozidi siku mbili yanahitaji daktari wa meno hata kama dawa yameyapoa, kwa sababu chanzo bado kinaendelea kukua kimya kimya nyuma ya maumivu.',
          ],
        },
      ],
      seeDentist: [
        'Maumivu ni makali, yanayamsha usiku, au dawa hayayaathiri kabisa',
        'Shavu, uso, au taya limevimba, au uvimbe unaosambaa',
        'Una ladha mbaya mdomoni pamoja na homa, au unajisikia mgonjwa kwa ujumla — inaweza kuwa maambukizi',
        'Kumeza au kupumua kunakuwa vigumu — nenda hospitali iliyo karibu mara moja',
        'Jino limevunjika, au limepigwa nje kabisa',
      ],
    },
  },
  {
    slug: 'bleeding-gums',
    category: 'gums',
    minutes: 3,
    en: {
      title: 'Bleeding gums: why it happens and what to do',
      summary:
        'Blood when you brush usually means gum disease is starting — and the fix is not to stop brushing.',
      sections: [
        {
          heading: 'The usual cause: plaque at the gumline',
          body: [
            'Healthy gums do not bleed during normal cleaning. The most common reason they do is plaque building up where the tooth meets the gum. The gums react by becoming inflamed: red, puffy, tender, and quick to bleed.',
            'This early stage is called gingivitis, and the encouraging part is that it is reversible — the gums can return to full health with consistent, gentle cleaning.',
          ],
        },
        {
          heading: 'Keep brushing — gently',
          body: [
            'The instinct is to stop brushing the sore spot. Resist it. Stopping lets the plaque stay, and the inflammation keeps growing. Keep brushing twice a day with a soft brush and gentle circles, and clean between your teeth daily.',
            'A little bleeding for the first few days is expected; it usually fades as the gums calm down.',
          ],
        },
        {
          heading: 'What improvement looks like',
          body: [
            'With honest daily cleaning, bleeding should reduce clearly within one to two weeks. Healthy gums are firm, pink, and quiet — they do not bleed when you clean.',
            'If bleeding continues past two weeks of good cleaning, something else is going on and it is time to get it checked.',
          ],
        },
        {
          heading: 'Other things that affect gums',
          body: [
            'Smoking dulls the warning signs: a smoker’s gums bleed less even while damage progresses underneath. Pregnancy hormones can make gums swell and bleed more easily. Uncontrolled diabetes also raises the risk of gum disease.',
            'If any of these apply to you, mention it at your dental visit — it changes the care you need.',
          ],
        },
      ],
      seeDentist: [
        'Bleeding lasts more than two weeks despite gentle daily cleaning',
        'Gums are pulling away from the teeth, or teeth feel loose',
        'A bad taste or persistent bad breath together with sore gums',
        'You see pus around a tooth, or the gum looks like a small boil',
        'Swelling together with fever — treat that as urgent',
      ],
    },
    sw: {
      title: 'Fizi zinazotokwa damu: kwa nini hutokea na ufanye nini',
      summary:
        'Damu wakati unasafisha meno kwa kawaida huonyesha magonjwa ya fizi yameanza — na suluhisho si kuacha kusafisha.',
      sections: [
        {
          heading: 'Chanzo cha kawaida: plaque karibu na fizi',
          body: [
            'Fizi zenye afya hazitoki damu wakati wa usafishaji wa kawaida. Sababu ya kawaida ya kutokwa damu ni plaque inayojikusanya mahali jino linakutana na fizi. Fizi hujibu kwa kuvimba: kuwa nyekundu, kufufuliwa, kuuma, na kutokwa damu kwa urahisi.',
            'Awamu hii ya mwanzo inaitwa gingivitis, na habari njema ni kwamba inatibika — fizi zinaweza kurejea afya kamili kwa usafishaji wa kila siku na wa upole.',
          ],
        },
        {
          heading: 'Endelea kusafisha — kwa upole',
          body: [
            'Mazoea ya kwanza ni kuacha kusafisha sehemu inayouma. Vumilia usifanye hivyo. Kuacha husababisha plaque kubaki, na uvimbe unaendelea kukua. Endelea kusafisha mara mbili kwa siku kwa brashi laini na miduara laini, na safisha kati ya meno kila siku.',
            'Damu kidogo kwa siku chache za mwanzo ni ya kawaida; kwa kawaida hupungua kadiri fizi zinapotulia.',
          ],
        },
        {
          heading: 'Maboresho huonekanaje',
          body: [
            'Kwa usafishaji wa kila siku kwa makini, damu inapaswa kupungua waziwazi ndani ya wiki moja hadi mbili. Fizi zenye afya ni ngumu, za rangi ya waridi, na za tulivu — hazitoki damu zinaposafishwa.',
            'Kama damu inaendelea baada ya wiki mbili za usafishaji mwema, kuna sababu nyingine — ni wakati wa kugulilwa.',
          ],
        },
        {
          heading: 'Mambo mengine yanayoathiri fizi',
          body: [
            'Sigara hupunguza ishara za onyo: fizi za wavutaji zinatokwa damu kidogo hata huku uharibifu ukiendelea chini. Hormoni za ujauzito huweza kufanya fizi zivimbe na kutokwa damu kwa urahisi zaidi. Kisukari isiyodhibitiwa pia huongeza hatari ya magonjwa ya fizi.',
            'Kama yoyote ya haya inakuhusu, ieleze wakati wa kutembelea daktari wa meno — hubadilisha aina ya huduma unayohitaji.',
          ],
        },
      ],
      seeDentist: [
        'Damu inaendelea zaidi ya wiki mbili hata kwa usafishaji wa kila siku kwa upole',
        'Fizi zinarudi nyuma kutoka kwenye meno, au meno yanahisi kupatana',
        'Ladha mbaya au hedi isiyokoma ya mdomo pamoja na fizi zinazouma',
        'Unaona usi karibu na jino, au fizi zinaonekana kama jipu dogo',
        'Uvimbe pamoja na homa — ichukulie kama dharura',
      ],
    },
  },
]