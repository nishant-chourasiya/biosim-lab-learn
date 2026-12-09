export const DEFAULT_PARAMS = {
  lightIntensity: 75,
  co2Conc: 420,
  rubiscoActivity: 85,
};

export const CONFIG = {
  id: 'photosynthesis-calvin',
  tier: 'intermediate',
  order: 5,
  iconName: 'Sun',
  accent: 'emerald',
  category: { en: 'Plant Physiology', hi: 'पादप कार्यिकी (Plant Physiology)' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Photosynthesis: Light Reaction & Calvin Cycle',
    hi: 'प्रकाश संश्लेषण: प्रकाश अभिक्रिया एवं कैल्विन चक्र',
  },
  analogy: {
    en: 'A chloroplast works like a solar-powered bakery. Solar panels on the thylakoid roof (Light Reaction) charge rechargeable batteries (ATP & NADPH) and vent O₂; downstairs in the stroma kitchen (Calvin Cycle), RuBisCO enzymes use those batteries to bake CO₂ air into glucose bread—if CO₂ runs low, RuBisCO wastes energy burning oxygen (Photorespiration).',
    hi: 'हरितलवक सौर ऊर्जा से चलने वाली बेकरी जैसा है। थाइलाकोइड की छत पर सोलर पैनल (प्रकाश अभिक्रिया) ATP और NADPH बैटरियाँ चार्ज करते हैं व O₂ छोड़ते हैं; स्ट्रोमा रसोई (कैल्विन चक्र) में RuBisCO उन बैटरियों से CO₂ को ग्लूकोज में बदलता है—CO₂ कम होने पर वह ऊर्जा बर्बाद (प्रकाश-श्वसन) करने लगता है।',
  },
  sliders: [
    {
      key: 'lightIntensity',
      min: 0,
      max: 100,
      step: 2,
      unit: '%',
      label: { en: 'Light Intensity (PAR)', hi: 'प्रकाश तीव्रता (Light Intensity)' },
      description: {
        en: 'Photon flux driving PSII/PSI electron transport, water photolysis, and ATP/NADPH.',
        hi: 'PSII/PSI में जल प्रकाश-अपघटन व ATP/NADPH निर्माण को चलाने वाला फोटॉन प्रवाह।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'co2Conc',
      min: 50,
      max: 800,
      step: 10,
      unit: 'ppm',
      label: { en: 'CO₂ Concentration', hi: 'CO₂ सांद्रता (ppm)' },
      description: {
        en: 'Substrate for RuBisCO carboxylation in C3 Calvin cycle (~420 ppm ambient).',
        hi: 'C3 कैल्विन चक्र में RuBisCO द्वारा स्थिरीकरण के लिए CO₂ (~420 ppm सामान्य)।',
      },
      formatValue: (v, lang) =>
        v < 180 ? `${v} ppm (${lang === 'hi' ? 'कम CO₂!' : 'Low CO₂!'})` : `${v} ppm`,
    },
    {
      key: 'rubiscoActivity',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'RuBisCO / Chlorophyll Activity', hi: 'RuBisCO / क्लोरोफिल सक्रियता' },
      description: {
        en: 'Enzymatic & pigment capacity; drops with chlorophyll deficiency or heat stress.',
        hi: 'एंजाइम व वर्णक क्षमता; क्लोरोफिल कमी या अत्यधिक ताप पर घटती है।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'optimal_c3',
      title: { en: 'Optimal Sunny Leaf', hi: 'उत्तम धूप वाली पत्ती' },
      badge: { en: 'Peak Glucose', hi: 'अधिकतम शर्करा' },
      description: {
        en: '85% light, 550 ppm CO₂, 90% RuBisCO → balanced ATP/NADPH & high sugar yield.',
        hi: '85% प्रकाश, 550 ppm CO₂, 90% RuBisCO → तीव्र ग्लूकोज संश्लेषण।',
      },
      values: { lightIntensity: 85, co2Conc: 550, rubiscoActivity: 90 },
    },
    {
      id: 'photorespiration',
      title: { en: 'Closed Stomata (Photorespiration)', hi: 'बंद रंध्र (प्रकाश-श्वसन)' },
      badge: { en: 'RuBisCO Wastes ATP', hi: 'ऊर्जा हानि' },
      description: {
        en: 'Hot dry midday: high light (95%) + starved CO₂ (80 ppm) triggers RuBisCO oxygenase!',
        hi: 'गर्म दोपहर: तेज धूप (95%) + कम CO₂ (80 ppm) में RuBisCO O₂ से जुड़कर ऊर्जा नष्ट करता है!',
      },
      values: { lightIntensity: 95, co2Conc: 80, rubiscoActivity: 85 },
    },
    {
      id: 'shade_limit',
      title: { en: 'Deep Shade Limiting Factor', hi: 'घनी छाया (सीमाकारी कारक)' },
      badge: { en: 'Light Limited', hi: 'प्रकाश सीमित' },
      description: {
        en: 'Even with high CO₂ (700 ppm), 12% light starves Calvin cycle of ATP/NADPH.',
        hi: 'उच्च CO₂ (700 ppm) के बावजूद 12% प्रकाश से ATP/NADPH की कमी रहती है।',
      },
      values: { lightIntensity: 12, co2Conc: 700, rubiscoActivity: 85 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'In thylakoid membranes, Photosystems II & I split H₂O (evolving O₂) and pump H⁺ to generate ATP and NADPH. In the stroma, the Calvin Cycle fixes CO₂ onto 5C RuBP via RuBisCO into 3-PGA, consuming ATP/NADPH to export G3P (sugar).',
      hi: 'थाइलाकोइड झिल्ली में PS-II और PS-I जल को तोड़कर (O₂ मुक्त कर) ATP व NADPH बनाते हैं। स्ट्रोमा में कैल्विन चक्र RuBisCO द्वारा CO₂ को RuBP से जोड़कर G3P (शर्करा) बनाता है।',
    },
    whyItMatters: {
      en: 'By Blackman’s Law of Limiting Factors, whichever input is scarcest (light or CO₂) caps the entire photosynthetic rate. In C3 plants, low CO₂ induces wasteful Photorespiration (C2 cycle).',
      hi: 'ब्लैकमैन के सीमाकारी कारक नियम के अनुसार जो कारक सबसे कम होता है (प्रकाश या CO₂), वही पूरी दर को सीमित करता है। कम CO₂ से C3 पौधों में प्रकाश-श्वसन होता है।',
    },
    homeostasis: {
      en: 'C4 plants (maize, sugarcane) solve photorespiration by spatially concentrating CO₂ around RuBisCO inside bundle-sheath cells using PEPcase, trading extra ATP for zero photorespiration.',
      hi: 'C4 पौधे (मक्का, गन्ना) PEPcase एंजाइम से बंडल-शीथ कोशिकाओं में CO₂ सांद्रित कर प्रकाश-श्वसन से बचते हैं।',
    },
    examTakeaway: {
      en: 'NEET Classic: To synthesize 1 Glucose (6C) in Calvin cycle = 6 CO₂ + 18 ATP + 12 NADPH. O₂ comes from photolysis of H₂O (not CO₂). First stable product in C3 = 3-PGA (3C); in C4 = OAA (4C).',
      hi: 'NEET मुख्य बिंदु: 1 ग्लूकोज (6C) बनाने हेतु 6 CO₂ + 18 ATP + 12 NADPH लगते हैं। मुक्त O₂ जल (H₂O) से आती है। C3 का प्रथम उत्पाद = 3-PGA; C4 = OAA।',
    },
  },
  quiz: [
    {
      question: {
        en: 'How many ATP and NADPH molecules are required by the Calvin cycle to synthesize ONE molecule of Glucose (C₆H₁₂O₆)?',
        hi: 'कैल्विन चक्र में ग्लूकोज का एक अणु (C₆H₁₂O₆) बनाने के लिए कितने ATP और NADPH लगते हैं?',
      },
      options: {
        en: [
          '6 ATP and 6 NADPH',
          '12 ATP and 18 NADPH',
          '18 ATP and 12 NADPH',
          '3 ATP and 2 NADPH',
        ],
        hi: [
          '6 ATP और 6 NADPH',
          '12 ATP और 18 NADPH',
          '18 ATP और 12 NADPH',
          '3 ATP और 2 NADPH',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'Fixing 1 CO₂ takes 3 ATP + 2 NADPH. For 6 CO₂ (1 glucose), total cost is 18 ATP and 12 NADPH.',
        hi: '1 CO₂ के स्थिरीकरण में 3 ATP + 2 NADPH लगते हैं। अतः 6 CO₂ (1 ग्लूकोज) के लिए 18 ATP और 12 NADPH आवश्यक हैं।',
      },
    },
    {
      question: {
        en: 'When stomata close on a hot sunny day, CO₂ drops while O₂ accumulates inside C3 leaves. What does RuBisCO do?',
        hi: 'गर्म धूप वाले दिन रंध्र बंद होने पर C3 पत्तियों में CO₂ घटने व O₂ बढ़ने से RuBisCO क्या करता है?',
      },
      options: {
        en: [
          'Doubles glucose synthesis',
          'Binds O₂ instead of CO₂, initiating wasteful Photorespiration',
          'Converts into Chlorophyll a',
          'Stops splitting water completely',
        ],
        hi: [
          'ग्लूकोज निर्माण दोगुना करता है',
          'CO₂ के बजाय O₂ से जुड़कर व्यर्थ प्रकाश-श्वसन (Photorespiration) शुरू करता है',
          'क्लोरोफिल a में बदल जाता है',
          'जल का अपघटन पूरी तरह रोक देता है',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'RuBisCO has both carboxylase and oxygenase affinity; low CO₂/O₂ ratio triggers photorespiration, releasing CO₂ and wasting ATP without making sugar.',
        hi: 'कम CO₂ और उच्च O₂ अनुपात होने पर RuBisCO की ऑक्सीजनेज सक्रियता बढ़ जाती है, जिससे बिना शर्करा बने ATP खर्च होता है।',
      },
    },
    {
      question: {
        en: 'During the light reaction, the oxygen (O₂) released into the atmosphere originates directly from:',
        hi: 'प्रकाश अभिक्रिया के दौरान वायुमंडल में मुक्त होने वाली ऑक्सीजन (O₂) सीधे किससे आती है?',
      },
      options: {
        en: ['CO₂ fixed in stroma', 'Photolysis of H₂O at PS-II', 'Breakdown of Glucose', 'ATP hydrolysis'],
        hi: ['स्ट्रोमा में स्थिर CO₂ से', 'PS-II पर जल (H₂O) के प्रकाश-अपघटन से', 'ग्लूकोज के टूटने से', 'ATP के जल-अपघटन से'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Van Niel & Ruben/Kamen isotope experiments proved O₂ is evolved by water splitting (2H₂O → 4H⁺ + 4e⁻ + O₂) at Photosystem II.',
        hi: 'समस्थानिक प्रयोगों ने सिद्ध किया कि O₂ PS-II पर जल (H₂O) के प्रकाश-अपघटन से निकलती है।',
      },
    },
  ],
};
