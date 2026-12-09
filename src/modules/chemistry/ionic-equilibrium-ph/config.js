export const DEFAULT_PARAMS = {
  pKa: 4.76,
  concentration: 0.5,
  bufferLoad: 0,
};

export const CONFIG = {
  id: 'ionic-equilibrium-ph',
  aliases: ['ph-analysis-lab'],
  tier: 'advance',
  order: 3,
  iconName: 'Droplets',
  accent: 'emerald',
  category: { en: 'Acids, bases & buffers', hi: 'अम्ल, क्षार और बफर' },
  difficulty: { en: 'Advanced', hi: 'उन्नत' },
  readTime: { en: '~8 mins', hi: '~8 मिनट' },
  title: {
    en: 'Ionic Equilibrium, pH & Buffer Action',
    hi: 'आयनिक साम्य, pH और बफर क्रिया',
  },
  description: {
    en: 'Investigate acid dissociation, dilution, pH, and how buffers resist added strong acid or base.',
    hi: 'अम्ल आयनीकरण, तनुकरण, pH और प्रबल अम्ल या क्षार मिलाने पर बफर के प्रतिरोध को समझें।',
  },
  learningFocus: {
    en: 'Relate pKa and concentration to ionization, then test buffer capacity with an acid/base load.',
    hi: 'pKa और सांद्रता को आयनीकरण से जोड़ें और अम्ल/क्षार भार से बफर क्षमता जाँचें।',
  },
  keywords: {
    en: ['pH Analysis Lab', 'pH analysis', 'pH', 'pKa', 'pOH', 'Ka', 'Kb', 'acid dissociation', 'Henderson-Hasselbalch equation', 'Ostwald dilution law', 'buffer capacity', 'common-ion effect'],
    hi: ['pH विश्लेषण प्रयोगशाला', 'pH विश्लेषण', 'pH', 'pKa', 'pOH', 'Ka', 'Kb', 'अम्ल आयनीकरण', 'हेंडरसन-हैसेलबाल्ख समीकरण', 'ऑस्टवाल्ड तनुकरण नियम', 'बफर क्षमता', 'समान आयन प्रभाव'],
  },
  tags: {
    en: ['weak acid', 'conjugate pair', 'Henderson-Hasselbalch', 'pH calculation'],
    hi: ['कमजोर अम्ल', 'संयुग्मी युग्म', 'हेंडरसन-हैसेलबाल्ख', 'pH गणना'],
  },
  keyParameters: [
    { en: 'Acid strength (pKa)', hi: 'अम्ल शक्ति (pKa)' },
    { en: 'Concentration / dilution', hi: 'सांद्रता / तनुकरण' },
    { en: 'Strong acid / base load', hi: 'प्रबल अम्ल / क्षार भार' },
  ],
  analogy: {
    en: 'A buffer is a chemical shock absorber: its conjugate pair takes up added acid or base before the pH changes sharply.',
    hi: 'बफर रासायनिक शॉक-अब्जॉर्बर है: उसका संयुग्मी युग्म pH तेजी से बदलने से पहले मिलाए अम्ल या क्षार को ग्रहण करता है।',
  },
  sliders: [
    {
      key: 'pKa',
      min: 0,
      max: 14,
      step: 0.1,
      unit: '',
      label: { en: 'Acid strength (pKa)', hi: 'अम्ल शक्ति (pKa)' },
      description: {
        en: 'Lower pKa means a stronger acid and a larger dissociation constant.',
        hi: 'कम pKa का अर्थ अधिक प्रबल अम्ल और बड़ा आयनीकरण स्थिरांक है।',
      },
      formatValue: (value) => Number(value).toFixed(1),
    },
    {
      key: 'concentration',
      min: 0.05,
      max: 1,
      step: 0.05,
      unit: 'M',
      label: { en: 'Concentration / dilution', hi: 'सांद्रता / तनुकरण' },
      description: {
        en: 'Diluting a weak acid increases its fractional ionization (Ostwald dilution law).',
        hi: 'कमजोर अम्ल को तनु करने से उसका आयनीकरण अंश बढ़ता है (ऑस्टवाल्ड तनुकरण नियम)।',
      },
      formatValue: (value) => `${Number(value).toFixed(2)} M`,
    },
    {
      key: 'bufferLoad',
      min: -50,
      max: 50,
      step: 1,
      unit: 'mL eq.',
      label: { en: 'Added strong acid / base', hi: 'मिलाया प्रबल अम्ल / क्षार' },
      description: {
        en: 'Negative values add acid; positive values add base to the buffer.',
        hi: 'ऋणात्मक मान बफर में अम्ल और धनात्मक मान क्षार जोड़ते हैं।',
      },
      formatValue: (value) => `${value > 0 ? '+' : ''}${value} mL eq.`,
    },
  ],
  presets: [
    {
      id: 'strong-vs-weak',
      title: { en: 'Strong acid vs. weak acid', hi: 'प्रबल अम्ल बनाम कमजोर अम्ल' },
      badge: { en: 'Dissociation', hi: 'आयनीकरण' },
      description: {
        en: 'Set pKa near zero for near-complete dissociation; raise it to compare a weak acid.',
        hi: 'लगभग पूर्ण आयनीकरण के लिए pKa शून्य के पास रखें; कमजोर अम्ल से तुलना हेतु इसे बढ़ाएँ।',
      },
      values: { pKa: 0, concentration: 0.1, bufferLoad: 0 },
    },
    {
      id: 'ostwald-dilution',
      title: { en: 'Ostwald dilution effect', hi: 'ऑस्टवाल्ड तनुकरण प्रभाव' },
      badge: { en: 'Weak acid', hi: 'कमजोर अम्ल' },
      description: {
        en: 'Dilute the weak acid: its degree of ionization rises even as [H⁺] and pH respond to concentration.',
        hi: 'कमजोर अम्ल को तनु करें: [H⁺] और pH बदलने पर भी आयनीकरण की मात्रा बढ़ती है।',
      },
      values: { pKa: 4.76, concentration: 0.05, bufferLoad: 0 },
    },
    {
      id: 'buffer-resistance',
      title: { en: 'Buffer resists added acid / base', hi: 'बफर अम्ल / क्षार का प्रतिरोध करता है' },
      badge: { en: 'Buffer action', hi: 'बफर क्रिया' },
      description: {
        en: 'Use a concentrated conjugate pair, then add a small strong-acid load and compare the pH shift.',
        hi: 'सांद्र संयुग्मी युग्म में थोड़ा प्रबल अम्ल मिलाकर pH बदलाव की तुलना करें।',
      },
      values: { pKa: 4.76, concentration: 0.8, bufferLoad: -8 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Weak acids establish an ionization equilibrium. The pH reports hydrogen-ion activity, while the degree of ionization depends on both Ka and concentration.',
      hi: 'कमजोर अम्ल आयनीकरण साम्य बनाते हैं। pH हाइड्रोजन आयन सक्रियता बताता है, जबकि आयनीकरण अंश Ka और सांद्रता दोनों पर निर्भर है।',
    },
    whyItMatters: {
      en: 'A buffer contains a weak acid and its conjugate base. They consume added H⁺ or OH⁻, limiting pH change until buffer capacity is exceeded.',
      hi: 'बफर में कमजोर अम्ल और उसका संयुग्मी क्षार होता है। वे मिलाए H⁺ या OH⁻ को ग्रहण कर क्षमता समाप्त होने तक pH बदलाव सीमित करते हैं।',
    },
    homeostasis: {
      en: 'Bicarbonate and phosphate buffers help keep blood and cellular fluids within narrow pH ranges.',
      hi: 'बाइकार्बोनेट और फॉस्फेट बफर रक्त तथा कोशिकीय द्रवों का pH सीमित दायरे में बनाए रखने में मदद करते हैं।',
    },
    examTakeaway: {
      en: 'NEET: pH = pKa + log([A⁻]/[HA]); for a weak acid, dilution increases fractional ionization (Ostwald dilution law).',
      hi: 'NEET: pH = pKa + log([A⁻]/[HA]); कमजोर अम्ल के तनुकरण से आयनीकरण अंश बढ़ता है (ऑस्टवाल्ड तनुकरण नियम)।',
    },
    keyRules: {
      en: 'For a conjugate buffer, pH = pKa + log10([A⁻]/[HA]); Ka × Kb = Kw for a conjugate pair at the same temperature. Lower pKa means a stronger acid.',
      hi: 'संयुग्मी बफर के लिए pH = pKa + log10([A⁻]/[HA]); समान तापमान पर संयुग्मी युग्म के लिए Ka × Kb = Kw। कम pKa का अर्थ अधिक प्रबल अम्ल है।',
    },
    commonMistakes: {
      en: 'Do not confuse pKa with pH, or fractional ionization with [H⁺] concentration. A buffer needs a weak acid/base and its conjugate partner; it has finite capacity.',
      hi: 'pKa को pH न समझें और आयनीकरण अंश को [H⁺] सांद्रता न मानें। बफर में कमजोर अम्ल/क्षार और उसका संयुग्मी साथी चाहिए; इसकी क्षमता सीमित है।',
    },
  },
  quiz: [
    {
      question: { en: 'What happens to the degree of ionization of a weak acid on dilution?', hi: 'तनुकरण पर कमजोर अम्ल के आयनीकरण की मात्रा का क्या होता है?' },
      options: {
        en: ['It increases', 'It decreases to zero', 'It is always unchanged', 'It becomes equal to pKa'],
        hi: ['यह बढ़ती है', 'यह शून्य हो जाती है', 'यह हमेशा अपरिवर्तित रहती है', 'यह pKa के बराबर हो जाती है'],
      },
      correctIndex: 0,
      explanation: { en: 'Ostwald dilution law predicts a larger fractional ionization for a weak electrolyte at lower concentration.', hi: 'ऑस्टवाल्ड तनुकरण नियम के अनुसार कम सांद्रता पर कमजोर विद्युत अपघट्य का आयनीकरण अंश बढ़ता है।' },
    },
    {
      question: { en: 'Which pair is needed for an effective acidic buffer?', hi: 'प्रभावी अम्लीय बफर के लिए कौन-सा युग्म चाहिए?' },
      options: {
        en: ['Strong acid and strong base', 'Weak acid and its conjugate base', 'Only distilled water', 'Two strong acids'],
        hi: ['प्रबल अम्ल और प्रबल क्षार', 'कमजोर अम्ल और उसका संयुग्मी क्षार', 'केवल आसुत जल', 'दो प्रबल अम्ल'],
      },
      correctIndex: 1,
      explanation: { en: 'The weak acid consumes added base; its conjugate base consumes added acid.', hi: 'कमजोर अम्ल मिलाए क्षार को और उसका संयुग्मी क्षार मिलाए अम्ल को ग्रहण करता है।' },
    },
    {
      question: { en: 'What does a lower pKa generally indicate?', hi: 'सामान्यतः कम pKa क्या दर्शाता है?' },
      options: {
        en: ['A stronger acid', 'A weaker acid', 'A neutral salt only', 'A higher pH in every solution'],
        hi: ['अधिक प्रबल अम्ल', 'कमजोर अम्ल', 'केवल उदासीन लवण', 'हर विलयन में अधिक pH'],
      },
      correctIndex: 0,
      explanation: { en: 'Lower pKa corresponds to a larger Ka and a greater tendency to donate a proton.', hi: 'कम pKa का संबंध बड़े Ka और प्रोटॉन देने की अधिक प्रवृत्ति से है।' },
    },
  ],
  activity: {
    mode: 'experiment',
    steps: {
      en: [
        'Set acid strength and predict whether dissociation is extensive or partial.',
        'Dilute the solution and compare pH with degree of ionization.',
        'Add a buffer load and explain how the conjugate pair limits the pH shift.',
      ],
      hi: [
        'अम्ल शक्ति चुनें और पूर्ण या आंशिक आयनीकरण का अनुमान लगाएँ।',
        'विलयन तनु करें और pH की तुलना आयनीकरण अंश से करें।',
        'बफर भार जोड़ें और pH बदलाव सीमित करने में संयुग्मी युग्म की भूमिका बताएँ।',
      ],
    },
    tutorHint: {
      en: 'Dilution can increase fractional ionization while the absolute hydrogen-ion concentration and pH also respond to concentration.',
      hi: 'तनुकरण आयनीकरण अंश बढ़ा सकता है, जबकि वास्तविक हाइड्रोजन आयन सांद्रता और pH भी बदलते हैं।',
    },
    challenge: {
      en: 'Use the controls to find a condition where the buffer limits a small acid/base load, then explain the limitation.',
      hi: 'नियंत्रण से ऐसी स्थिति खोजें जहाँ बफर छोटा अम्ल/क्षार भार सीमित करे और सीमा समझाएँ।',
    },
    reportSummary: {
      en: 'pH analysis report: record pKa, concentration, buffer load, pH, degree of ionization, and the observed buffer response.',
      hi: 'pH विश्लेषण रिपोर्ट: pKa, सांद्रता, बफर भार, pH, आयनीकरण अंश और बफर प्रतिक्रिया दर्ज करें।',
    },
  },
};
