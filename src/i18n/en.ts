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
      'Ask Daraja uses AI to provide general oral-health education. It is not a dentist, cannot diagnose or prescribe, and does not replace an examination.',
    suggestionsLabel: 'Try asking',
    suggestions: [
      'How often should I brush my teeth?',
      'Why do my gums bleed when I floss?',
      'What causes tooth decay?',
      'How can I prevent bad breath?',
      'When should children first visit a dentist?',
      'What happens during a root canal?',
      'Is charcoal safe for whitening teeth?',
      'What is miswak, and what does the evidence say?',
    ],
    welcome:
      'Habari! I’m Daraja, your oral health guide. Ask me about brushing, toothache, children’s teeth, or finding care near you. I share trusted information — I never diagnose, and in an emergency I will always show you the fastest way to get help.',
    inputLabel: 'Type your question',
    inputPlaceholder: 'Type your question…',
    send: 'Send',
    clearConversation: 'Clear conversation',
    generalInfo: 'General educational information',
    sourceLabel: 'Related Learn guide',
    linksTitle: 'More from DARAJA',
    findDentistLink: 'Find a Dentist',
    contactLink: 'Contact',
    thinking: 'Daraja is thinking…',
    emergency: {
      title: 'This sounds urgent',
      body:
        'This may need urgent care now. For trouble breathing or swallowing, or rapidly spreading face or neck swelling, go to the nearest hospital or call 999 or 112. For uncontrolled bleeding, a knocked-out permanent tooth or severe pain, seek urgent dental care now. Do not wait for an online reply.',
    },
    offline: {
      title: 'Ask Daraja could not answer just now',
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
      'Your location is used to find nearby clinics. We round the point to about 1 km before sending it to OpenStreetMap’s Overpass service. It stays in the page only while you use it and is not stored on DARAJA servers or in browser storage.',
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
  infoPages: {
    lastUpdated: 'Last updated',
    legalDraft: 'This document is a working draft and has not yet been reviewed by a legal professional.',
    about: {
      title: 'About DARAJA',
      intro: 'DARAJA is a connected place to learn about oral health, find dental care and get responsible AI-assisted information.',
      sections: [
        { heading: 'A bridge to useful information', paragraphs: ['“Daraja” means “bridge”. DARAJA helps people move from a question or concern to understandable information and, where appropriate, a route to professional dental care. It is not a dentist, a diagnostic service or emergency care.', 'The aim is to make it easier to learn about a concern, recognise signs that need urgent attention, find a provider and understand a next step in one place.'] },
        { heading: 'Who it is for', paragraphs: ['DARAJA is designed first with underserved urban communities in Nairobi in mind, including people who mainly use a phone to get online. The pages use plain language and are designed for small screens. The information may be useful to people across Kenya.'] },
        { heading: 'What you can use today', paragraphs: ['Learn has short oral-health guides in English and Kiswahili. Ask Daraja is an AI-assisted educational chat that can explain oral-health topics but cannot examine or diagnose you. Find a Dentist searches clinic details mapped by OpenStreetMap contributors.'] },
        { heading: 'About clinic listings', paragraphs: ['Find a Dentist uses information added to OpenStreetMap by volunteers. DARAJA does not verify listings, and details may be missing or out of date. DARAJA does not accept payment for listings or their order. Call a clinic to confirm its details before travelling. You can report incorrect information through Contact.'] },
        { heading: 'How the information is prepared', paragraphs: ['The site contains written guides and educational answers. The available project files do not establish that a dentist or other health professional reviewed the content. TODO(owner): confirm and document the content review process before making any review claim.'] },
        { heading: 'How DARAJA is run', paragraphs: ['DARAJA was founded and is run by {founder}. It is not run by a company or organisation.'] },
        { heading: 'Our approach', paragraphs: ['DARAJA aims to use plain language, treat people without judgement, and be careful with personal information. It is not a hospital portal, clinic advertising directory or chatbot pretending to be a dentist. Read the Privacy Policy to see how information is handled.'] },
        { heading: 'Get in touch', paragraphs: ['Clinics and community organisations can use Contact to share feedback or ask about taking part. There is no sign-up flow.'] },
      ],
    },
    aboutLinks: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Contact', to: '/contact' },
      { label: 'Medical Disclaimer', to: '/medical-disclaimer' },
    ],
    faqs: {
      title: 'Frequently asked questions',
      intro: 'Answers about DARAJA and how the site works.',
      questions: [
        { question: 'What is DARAJA?', answer: 'DARAJA brings together oral-health guides, an AI-assisted educational chat and a search for clinics mapped in OpenStreetMap.' },
        { question: 'Who runs DARAJA?', answer: 'DARAJA was founded and is run by Antonio Maxwell.' },
        { question: 'Is DARAJA free to use?', answer: 'The site content and tools are provided without a charge by DARAJA. Your internet provider may charge for data use.' },
        { question: 'Is Ask Daraja a dentist?', answer: 'No. It is AI-assisted educational information. It cannot examine you, diagnose a condition or replace a dentist.' },
        { question: 'What can I ask Ask Daraja?', answer: 'You can ask about oral health, teeth, gums and dental procedures. For a personal concern, use the answer as general information and speak with a dental professional.' },
        { question: 'Can Ask Daraja diagnose me or tell me which medicine to take?', answer: 'No. It cannot diagnose, prescribe or choose medicine for you. Read the Medical Disclaimer and speak with a dentist or pharmacist about personal care.' },
        { question: 'What should I do in an emergency?', answer: 'DARAJA cannot assist with an emergency. Read the Medical Disclaimer for urgent-help information.' },
        { question: 'Does Ask Daraja remember my conversation?', answer: 'The page keeps recent messages in memory while it is open and sends up to six recent messages with a new question to help with follow-ups. The chat is not saved by the DARAJA server or in browser storage.' },
        { question: 'How does Find a Dentist work?', answer: 'It searches clinic details mapped in OpenStreetMap near a county centre or a location you choose to share. OpenStreetMap may have incomplete or outdated information.' },
        { question: 'Does DARAJA verify clinics?', answer: 'No. Listings come from OpenStreetMap contributors and are not checked by DARAJA. Call to confirm details before travelling.' },
        { question: 'Does DARAJA see my location?', answer: 'The browser asks for location only after you press “Use my location”. The search rounds the point to about 1 km before sending it to OpenStreetMap’s Overpass service. It stays in the page only while you use it and is not stored on DARAJA servers or in browser storage.' },
        { question: 'Which languages does DARAJA support?', answer: 'The site and Ask Daraja support English and Kiswahili. A new answer follows the language selected on the site, unless you ask for another language.' },
        { question: 'How can I report a mistake or contact DARAJA?', answer: 'Use the phone or WhatsApp details on Contact to report incorrect clinic information, ask a general question or share feedback.' },
        { question: 'Can my clinic be listed?', answer: 'Listings come from OpenStreetMap. DARAJA does not sell listings. Contact DARAJA if you want to ask about correcting OpenStreetMap information.' },
      ],
      moreInfo: 'For health information, visit Learn. For the limits of this site, read',
      disclaimerLink: 'the Medical Disclaimer',
    },
    contact: {
      title: 'Contact DARAJA',
      intro: 'Call or start a WhatsApp conversation using the buttons below.',
      founder: 'DARAJA is run by its founder,',
      call: 'Call',
      whatsapp: 'Chat on WhatsApp',
      number: 'Phone number',
      whatsappGreetingEn: 'Hello, I have a question about DARAJA.',
      whatsappGreetingSw: 'Habari, nina swali kuhusu DARAJA.',
      contactAboutTitle: 'You can contact DARAJA about',
      contactAbout: ['General questions about the site', 'Reporting incorrect clinic information', 'Clinics or community organisations interested in taking part', 'Feedback about the site'],
      safetyTitle: 'Safety and privacy',
      safetyBody: 'Do not use phone or WhatsApp for medical emergencies or personal medical advice. For urgent help, go to the nearest hospital or call',
      privacyBody: 'Please do not send photos, identity numbers or personal health details. Nobody can diagnose you by phone or WhatsApp. If you contact DARAJA on WhatsApp, your phone number is visible to the recipient and WhatsApp’s own terms and privacy policy apply to that conversation.',
      disclaimerLead: 'Read what DARAJA can and cannot do in',
      disclaimerLink: 'the Medical Disclaimer',
    },
    privacy: {
      title: 'Privacy Policy',
      intro: 'This policy explains how DARAJA handles information when you use the site, Ask Daraja, Find a Dentist, or contact us.',
      sections: [
        { heading: '1. Who we are', paragraphs: ['DARAJA is a website that helps people in Kenya learn about oral health, ask general dental questions and find dental clinics. DARAJA is run by its founder, Antonio Maxwell, as an individual. No company or organisation runs it at this time. In this policy, “we”, “us” and “DARAJA” mean Antonio Maxwell in his role running DARAJA.', 'You can reach us by phone or WhatsApp on +254 725 149 010.'] },
        { heading: '2. The short version', bullets: ['You do not need an account. We do not ask for your name, ID number, home address or payment details.', 'When you use Ask Daraja, the questions you type are sent to our server and to a third-party AI service so that an answer can be written. Please do not type your name, phone number or other personal details.', 'Your location is used only if you press “Use my location”. We round it before searching and do not store it on DARAJA servers.', 'We do not sell your information and we do not show ads.', 'We do not give your questions or contact details to clinics.', 'You can ask what information we hold about you, and ask us to correct or delete it where applicable, by phone or WhatsApp.'] },
        { heading: '3. Information we may handle, and why', paragraphs: [] },
        { heading: '3.1 Ask Daraja', paragraphs: ['What: the questions you type and, so that follow-up questions make sense, your recent messages from the same visit. We also use your chosen language (English or Kiswahili) so the answer comes in that language.', 'Why: to write an answer to your question.', 'How: your messages travel from your browser to DARAJA’s server, and from there to a third-party AI service provider that writes the reply. We do not ask who you are. If you choose to type personal or health details, they will be sent too, so please do not. Ask Daraja is for general information only.', 'Storage: DARAJA does not save your conversations on its own servers and does not link them to you. The AI provider handles the text under its own terms and may keep it for some time. Treat Ask Daraja like any other online service and keep personal details out of your questions. Messages stay in your browser until you clear the conversation or leave the page.'] },
        { heading: '3.2 Find a Dentist', paragraphs: ['If you press “Use my location”, your browser asks for your permission first. If you agree, we round your position to about one kilometre before using it to search for nearby clinics through OpenStreetMap’s Overpass service. Your exact position is used only on your own device to work out distances. DARAJA does not store your location. If you prefer, you can choose a county instead and share nothing.', 'The map is loaded from OpenStreetMap servers. Like any web map, this means OpenStreetMap can see your IP address and device details. If you tap a link for directions, another service such as Google Maps opens, and that service’s own privacy policy applies.'] },
        // TODO(owner): Confirm the stated phone/WhatsApp purposes and contact-message retention/deletion practice before removing this draft banner.
        { heading: '3.3 Contacting us', paragraphs: ['If you call or message us on WhatsApp, we see your phone number and whatever you send. Please do not send photos, ID numbers or personal health details. WhatsApp’s own terms and privacy policy apply to messages sent through WhatsApp, and your phone company handles calls.'] },
        { heading: '3.4 Technical information', paragraphs: ['Our hosting providers may record technical details such as IP address, browser type, pages requested and times. This is for security and to keep the service running. Our server also briefly counts requests from each IP address in memory to limit how many questions can be sent each minute and help prevent abuse. The temporary rate-limit count is not saved in the DARAJA database.'] },
        { heading: '3.5 Your device', paragraphs: ['DARAJA remembers your language choice on your device so the site opens in the language you picked. We do not use advertising or tracking cookies and we do not use analytics tools at this time.'] },
        { heading: '4. What we do not do', bullets: ['We do not sell or rent your information.', 'We do not show ads or build profiles about you.', 'We do not share Ask Daraja conversations or contact details with clinics or anyone else for marketing.', 'We do not collect health records, patient records or identifiable clinical photographs.'] },
        { heading: '5. Who else handles information', paragraphs: ['To run DARAJA we rely on other services, each with its own privacy rules:'], bullets: ['Hosting providers that deliver the website and server.', 'A third-party AI service provider that writes Ask Daraja’s answers.', 'OpenStreetMap, for the map and for finding clinics.', 'WhatsApp, if you message us there, and Google Maps, if you tap for directions.', 'The authorities, if the law requires us to share something.'] },
        { heading: '6. Transfers outside Kenya', paragraphs: ['Some of these services may process information on servers outside Kenya. We aim to send only what is needed to do the job, for example a rounded location rather than an exact one. Kenyan law has rules about sending personal data abroad; the arrangements for each service should be confirmed before launch.'] },
        { heading: '7. How long we keep information', bullets: ['Ask Daraja conversations: not kept by DARAJA. Messages stay in your browser until you clear the conversation or leave the page. The AI provider may retain submitted text under its own terms.', 'Location: not stored by DARAJA.', 'Phone and WhatsApp messages: handled only as needed to respond to or act on your message.', 'Technical logs: kept by hosting providers under their own schedules.', 'Language choice: stays on your device until you clear your browser data.'] },
        { heading: '8. Keeping information safe', paragraphs: ['We take reasonable steps to protect information. These include using secure (HTTPS) connections, keeping secret keys on the server and never in your browser, limiting who can access anything we hold, and limiting how often requests can be sent. No online service is completely secure. If you think something has gone wrong, please tell us.'] },
        { heading: '9. Your choices and rights', paragraphs: ['Kenya’s Data Protection Act, 2019 gives people rights over their personal data. These include being informed about how it is used, accessing it, objecting to its use, and asking for it to be corrected or deleted in the situations the law allows. To ask about these rights, contact us by phone or WhatsApp. If you are not happy with how your information has been handled, you can complain to the Office of the Data Protection Commissioner (ODPC).'], bullets: ['Do not press “Use my location”. Pick a county instead.', 'Use the clear conversation button in Ask Daraja.', 'Do not put personal details in your questions or messages.', 'Use your browser settings to block location access or clear stored data.'] },
        { heading: '10. Children', paragraphs: ['DARAJA is a general education website. We do not ask for names or ages. Young people should use Ask Daraja together with a parent or trusted adult and should not share personal details. If you think a child’s personal information has been sent to us, for example on WhatsApp, please tell us.'] },
        { heading: '11. Links to other sites', paragraphs: ['DARAJA links to other sites and services, such as maps and WhatsApp. We are not responsible for their content or privacy practices.'] },
        { heading: '12. Changes to this policy', paragraphs: ['We may update this policy. The date at the top shows when it last changed. If we make an important change, we will say so on the website.'] },
        { heading: '13. Contact', paragraphs: ['Antonio Maxwell, Founder, DARAJA. Phone or WhatsApp: +254 725 149 010.'] },
      ],
    },
    privacyLinks: [
      { label: 'Contact', to: '/contact' },
      { label: 'Medical Disclaimer', to: '/medical-disclaimer' },
    ],
    terms: {
      title: 'Terms of Use',
      intro: 'These terms apply when you use the DARAJA website, including Learn, Ask Daraja and Find a Dentist. DARAJA is run by its founder, Antonio Maxwell, as an individual.',
      sections: [
        { heading: 'The short version', bullets: ['DARAJA gives general oral-health education. It is not medical or dental advice.', 'Ask Daraja is AI-assisted and can be wrong. It cannot diagnose you or prescribe medicine.', 'In an emergency, go to the nearest hospital or call 999 or 112.', 'Clinic information on Find a Dentist is not checked by us. Please call first.', 'Please use DARAJA fairly.', 'Kenyan law applies.'] },
        { heading: '1. About these terms', paragraphs: ['These terms apply when you use the DARAJA website, including the Learn guides, Ask Daraja and Find a Dentist. By using DARAJA, you agree to them. If you do not agree, please do not use the site. DARAJA is run by its founder, Antonio Maxwell, as an individual. “We”, “us” and “DARAJA” mean him in that role. Please read these terms together with our Privacy Policy.'] },
        { heading: '2. What DARAJA is', paragraphs: ['“Daraja” means a bridge. DARAJA is one connected place to learn about oral health, find dental care and get responsible AI-assisted information. It helps people move from a question or concern to understandable information and, where needed, towards professional care. It does not replace dentists and is not a diagnostic service.'] },
        { heading: '3. Health information and emergencies', bullets: ['Everything on DARAJA is for education only. It is not medical or dental advice, diagnosis or treatment.', 'DARAJA is not a substitute for an examination by a qualified dental or medical professional. Using DARAJA does not create a dentist-patient or doctor-patient relationship.', 'Never ignore or delay getting care because of something you read or were told on DARAJA.', 'Go to the nearest hospital emergency department or call 999 or 112 straight away if you have difficulty breathing or swallowing, swelling of the face or neck that is spreading quickly, or swelling with feeling very unwell.', 'Seek urgent dental or medical care the same day if you have significant facial swelling, fever with tooth pain, pus, an infection that is getting worse, bleeding that will not stop, severe pain, or a permanent tooth that has been knocked out.'] },
        { heading: '4. Ask Daraja', bullets: ['Ask Daraja uses artificial intelligence. It can be wrong, incomplete or out of date, and it can misunderstand your question.', 'It gives general information. It does not diagnose conditions, prescribe medicines or doses, interpret photographs, or give you a personal treatment plan.', 'It may explain procedures, such as a root canal or an extraction, in general terms. A general explanation does not mean you need that treatment or that it will go the same way for you. Only a dentist who examines you can tell you that.', 'It answers in English or Kiswahili, following the language you chose. Translations can contain mistakes.', 'Please do not share personal details, and do not use Ask Daraja in an emergency.', 'Ask Daraja may be unavailable at times, and we may limit how many questions can be sent to keep the service working and prevent abuse.', 'You are responsible for decisions you make after using Ask Daraja. Please check anything important with a dentist.'] },
        { heading: '5. Find a Dentist', bullets: ['Clinic details come from OpenStreetMap contributors and other public sources. DARAJA does not verify them. They may be wrong, incomplete or out of date, and a clinic missing from the list does not mean it does not exist.', 'A listing is not an endorsement, recommendation or ranking. It does not guarantee a clinic’s licence, qualifications, quality, safety, prices, opening hours or availability. Please call first and ask the clinic for its licence details. You can also check with the Kenya Medical Practitioners and Dentists Council.', 'DARAJA does not accept payment for listings or for where a clinic appears.', 'DARAJA does not book appointments. You contact clinics yourself. Any agreement is between you and the clinic. DARAJA is not responsible for the care you receive, its cost or result.', 'If you see wrong information, please tell us by phone or WhatsApp.'] },
        { heading: '6. Learn guides', paragraphs: ['The Learn guides are general educational material written in plain language. We try to keep them accurate, but dental knowledge and guidance change, and the guides cannot cover every situation.'] },
        { heading: '7. Using DARAJA fairly', paragraphs: ['Please do not:'], bullets: ['Break the law or use DARAJA to harm, harass or deceive anyone.', 'Try to hack, overload, scrape or automatically send requests to DARAJA, or get around its limits.', 'Try to make Ask Daraja ignore its safety rules or produce harmful content.', 'Send us personal health information about other people without their permission.', 'Send us spam, abusive messages or false information about clinics.'] },
        { heading: '8. Contacting us', paragraphs: ['You can reach us by phone or WhatsApp on +254 725 149 010. This line is not for emergencies or medical advice, and we cannot diagnose anything over the phone or by message. Please do not send photos, ID numbers or personal health details.'] },
        { heading: '9. Ownership and third-party content', paragraphs: ['Text, design and logos that are DARAJA’s own belong to DARAJA and its founder. You may read the site, share links to it and use it for personal, non-commercial purposes. Please do not copy or republish large parts of it, or use it commercially, without asking us first. Please do not use the DARAJA name or logo in a way that could mislead people.', 'Map data is © OpenStreetMap contributors and is available under the Open Database Licence. Other third-party content belongs to its owners.'] },
        { heading: '10. Other services and links', paragraphs: ['DARAJA links to and relies on other services, such as OpenStreetMap, WhatsApp and Google Maps. We do not control them and are not responsible for their content, availability or privacy practices.'] },
        { heading: '11. Changes and availability', paragraphs: ['We may change, pause or stop any part of DARAJA at any time. We do not promise that it will always be available or free of errors.'] },
        { heading: '12. No warranties', paragraphs: ['DARAJA is provided “as is” and “as available”. To the fullest extent the law allows, we make no promises about how accurate, complete or suitable it is for any particular purpose.'] },
        // The supplied limitation-of-liability clause needs qualified legal review before it is relied on.
        { heading: '13. Limits on our responsibility', paragraphs: ['To the extent the law of Kenya allows, we are not responsible for loss or harm that comes from using DARAJA or relying on it. This includes health outcomes, decisions based on Ask Daraja or the Learn guides, dealings with clinics, and the service being unavailable or wrong. Nothing in these terms limits any responsibility that cannot lawfully be limited.'] },
        { heading: '14. Privacy', paragraphs: ['How we handle information is explained in our Privacy Policy.'] },
        { heading: '15. Changes to these terms', paragraphs: ['We may update these terms. The date at the top shows when they last changed. If you keep using DARAJA after a change, you accept the updated terms.'] },
        { heading: '16. Governing law', paragraphs: ['These terms are governed by the laws of Kenya, and the courts of Kenya can hear any dispute. If you have a concern, please contact us first so we can try to sort it out.'] },
        { heading: '17. Contact', paragraphs: ['Antonio Maxwell, Founder, DARAJA. Phone or WhatsApp: +254 725 149 010.'] },
      ],
    },
    termsLinks: [
      { label: 'Medical Disclaimer', to: '/medical-disclaimer' },
      { label: 'Contact', to: '/contact' },
    ],
    disclaimer: {
      title: 'Medical Disclaimer',
      intro: 'DARAJA provides oral-health education only. It is not a dental or medical service.',
      sections: [
        { heading: 'Not a substitute for an examination', paragraphs: ['DARAJA cannot examine you or diagnose a condition. Ask Daraja cannot diagnose, prescribe or recommend personalised treatment, even when explaining complex dental procedures. No dentist-patient relationship is created by using this site.', 'Never delay care because of something you read on DARAJA. Ask a qualified dental professional about your own symptoms and treatment.'] },
        { heading: 'Get urgent help now', paragraphs: ['Seek urgent care for difficulty breathing or swallowing, rapidly spreading face or neck swelling, fever with dental pain or swelling, uncontrolled bleeding, severe pain or a knocked-out permanent tooth. Go to the nearest hospital or call'], bullets: ['999', '112'] },
      ],
    },
    disclaimerLinks: [
      { label: 'Find a Dentist', to: '/find-a-dentist' },
      { label: 'Contact', to: '/contact' },
    ],
    relatedPagesLabel: 'Related pages',
  },
  placeholder: {
    badge: 'Under construction',
    body: 'This page is part of the DARAJA roadmap and arrives in an upcoming stage. In the meantime, you can visit the design system or head back home.',
    backHome: 'Back to Home',
  },
  notFound: {
    title: 'Page not found',
    body: 'We could not find that page. You can use one of these links to continue.',
    backHome: 'Back to Home',
    linksLabel: 'Helpful pages',
    learn: 'Learn',
    ask: 'Ask Daraja',
    find: 'Find a Dentist',
    contact: 'Contact',
  },
  footer: {
    mission: 'Simple, trusted oral health education for every Kenyan family.',
    explore: 'Explore',
    company: 'About DARAJA',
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
