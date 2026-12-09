export const DEFAULT_PARAMS = {
  temperature: 100,
  concentrationShift: 0,
  pressureVolume: 0,
  heatDirection: -1,
  gasMoleDelta: 1,
  catalyst: 0,
};

export const CONFIG = {
  id: 'chemical-equilibrium',
  tier: 'basic',
  order: 1,
  iconName: 'Orbit',
  accent: 'cyan',
  category: { en: 'Reversible reactions', hi: 'प्रतिवर्ती अभिक्रियाएँ' },
  difficulty: { en: 'Foundation', hi: 'बुनियादी' },
  readTime: { en: '~7 mins', hi: '~7 मिनट' },
  title: {
    en: "Chemical Equilibrium & Le Chatelier's Principle",
    hi: 'रासायनिक साम्य और ले शातेलिए का सिद्धांत',
  },
  description: {
    en: 'Explore how temperature, concentration, pressure, and catalysts affect a reversible gaseous reaction.',
    hi: 'तापमान, सांद्रता, दबाव और उत्प्रेरक प्रतिवर्ती गैसीय अभिक्रिया को कैसे प्रभावित करते हैं, जानें।',
  },
  learningFocus: {
    en: 'Predict equilibrium shifts while distinguishing rate changes from position changes.',
    hi: 'अभिक्रिया की दर और साम्य स्थिति के बदलाव में अंतर करते हुए साम्य विस्थापन का अनुमान लगाएँ।',
  },
  keyParameters: [
    { en: 'Temperature', hi: 'तापमान' },
    { en: 'Reactant / product shift', hi: 'अभिकारक / उत्पाद बदलाव' },
    { en: 'Pressure / volume', hi: 'दबाव / आयतन' },
  ],
  analogy: {
    en: 'A reversible reaction is a two-way escalator. A disturbance changes traffic until the forward and reverse flows settle into a new balance.',
    hi: 'प्रतिवर्ती अभिक्रिया दो-दिशा वाली सीढ़ी जैसी है। बदलाव के बाद आगे और पीछे का प्रवाह नए संतुलन तक पहुँचता है।',
  },
  sliders: [
    {
      key: 'temperature',
      min: 20,
      max: 300,
      step: 5,
      unit: '°C',
      label: { en: 'Temperature', hi: 'तापमान' },
      description: {
        en: 'Change heat; the preset selects whether the forward reaction is exothermic or endothermic.',
        hi: 'ऊष्मा बदलें; प्रीसेट चुनता है कि अग्र अभिक्रिया ऊष्माक्षेपी है या ऊष्माशोषी।',
      },
      formatValue: (value) => `${value} °C`,
    },
    {
      key: 'concentrationShift',
      min: -100,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Reactant / product concentration shift', hi: 'अभिकारक / उत्पाद सांद्रता बदलाव' },
      description: {
        en: 'Positive values add reactant; negative values add product.',
        hi: 'धनात्मक मान अभिकारक और ऋणात्मक मान उत्पाद जोड़ते हैं।',
      },
      formatValue: (value) => `${value > 0 ? '+' : ''}${value}%`,
    },
    {
      key: 'pressureVolume',
      min: -100,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Pressure / volume change', hi: 'दबाव / आयतन बदलाव' },
      description: {
        en: 'Positive values compress the vessel; negative values expand it.',
        hi: 'धनात्मक मान पात्र को संपीडित और ऋणात्मक मान विस्तारित करते हैं।',
      },
      formatValue: (value) => `${value > 0 ? '+' : ''}${value}%`,
    },
  ],
  presets: [
    {
      id: 'exothermic-cooling',
      title: { en: 'Exothermic: cool the system', hi: 'ऊष्माक्षेपी: तंत्र को ठंडा करें' },
      badge: { en: 'Heat is a product', hi: 'ऊष्मा उत्पाद है' },
      description: {
        en: 'Cooling favors the forward direction when heat is released.',
        hi: 'ऊष्मा निकलने पर ठंडा करना अग्र दिशा को अनुकूल बनाता है।',
      },
      values: { temperature: 40, concentrationShift: 0, pressureVolume: 0, heatDirection: -1, catalyst: 0 },
    },
    {
      id: 'endothermic-heating',
      title: { en: 'Endothermic: add heat', hi: 'ऊष्माशोषी: ऊष्मा दें' },
      badge: { en: 'Heat is a reactant', hi: 'ऊष्मा अभिकारक है' },
      description: {
        en: 'Heating favors the forward direction when heat is absorbed.',
        hi: 'ऊष्मा अवशोषित होने पर गर्म करना अग्र दिशा को अनुकूल बनाता है।',
      },
      values: { temperature: 240, concentrationShift: 0, pressureVolume: 0, heatDirection: 1, catalyst: 0 },
    },
    {
      id: 'pressure-catalyst-trap',
      title: { en: 'Pressure and catalyst trap', hi: 'दबाव और उत्प्रेरक का भ्रम' },
      badge: { en: 'Position vs. rate', hi: 'स्थिति बनाम दर' },
      description: {
        en: 'Compress a gaseous equilibrium and add a catalyst: pressure shifts position, while the catalyst only speeds both directions.',
        hi: 'गैसीय साम्य को संपीडित करें और उत्प्रेरक जोड़ें: दबाव स्थिति बदलता है, उत्प्रेरक केवल दोनों दिशाओं को तेज करता है।',
      },
      values: { temperature: 100, concentrationShift: 0, pressureVolume: 75, heatDirection: -1, catalyst: 1 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'At dynamic equilibrium, forward and reverse rates are equal while concentrations remain constant. A disturbance shifts the system until a new balance is reached.',
      hi: 'गतिशील साम्य पर अग्र और पश्च दरें समान होती हैं, जबकि सांद्रताएँ स्थिर रहती हैं। बदलाव के बाद तंत्र नया संतुलन बनाता है।',
    },
    whyItMatters: {
      en: 'Temperature changes K; concentration and pressure change the reaction quotient and shift composition. A catalyst changes how quickly equilibrium is reached, not its position.',
      hi: 'तापमान K बदलता है; सांद्रता और दबाव अभिक्रिया भागफल तथा संरचना बदलते हैं। उत्प्रेरक साम्य तक पहुँचने की गति बदलता है, स्थिति नहीं।',
    },
    homeostasis: {
      en: 'Biological buffers and oxygen binding rely on reversible equilibria that respond to pH, temperature, and concentration.',
      hi: 'जैविक बफर और ऑक्सीजन बंधन प्रतिवर्ती साम्य पर निर्भर हैं, जो pH, तापमान और सांद्रता के प्रति प्रतिक्रिया करते हैं।',
    },
    examTakeaway: {
      en: 'NEET: increasing pressure favors the side with fewer gas moles; a catalyst does not alter K or equilibrium composition.',
      hi: 'NEET: दबाव बढ़ाने पर कम गैसीय मोल वाली दिशा अनुकूल होती है; उत्प्रेरक K या साम्य संरचना नहीं बदलता।',
    },
  },
  quiz: [
    {
      question: { en: 'What does a catalyst change in a reversible reaction?', hi: 'प्रतिवर्ती अभिक्रिया में उत्प्रेरक क्या बदलता है?' },
      options: {
        en: ['Equilibrium constant', 'Equilibrium composition', 'Time to reach equilibrium, not its position', 'Number of gas moles'],
        hi: ['साम्य स्थिरांक', 'साम्य संरचना', 'साम्य तक पहुँचने का समय, स्थिति नहीं', 'गैसीय मोलों की संख्या'],
      },
      correctIndex: 2,
      explanation: { en: 'A catalyst speeds forward and reverse reactions similarly, so equilibrium is reached faster without changing its position.', hi: 'उत्प्रेरक अग्र और पश्च अभिक्रियाओं को समान रूप से तेज करता है, इसलिए स्थिति बदले बिना साम्य जल्दी आता है।' },
    },
    {
      question: { en: 'For an exothermic forward reaction, which change favors products?', hi: 'अग्र दिशा ऊष्माक्षेपी हो तो कौन-सा बदलाव उत्पादों को अनुकूल करता है?' },
      options: {
        en: ['Increasing temperature', 'Decreasing temperature', 'Adding a catalyst only', 'Removing product'],
        hi: ['तापमान बढ़ाना', 'तापमान घटाना', 'केवल उत्प्रेरक जोड़ना', 'उत्पाद हटाना'],
      },
      correctIndex: 1,
      explanation: { en: 'Cooling removes product-side heat, so the system shifts forward to replace it.', hi: 'ठंडा करने पर उत्पाद-पक्ष की ऊष्मा घटती है, इसलिए तंत्र उसे बनाने हेतु अग्र दिशा में जाता है।' },
    },
    {
      question: { en: 'Increasing pressure favors which side of a gaseous equilibrium?', hi: 'गैसीय साम्य में दबाव बढ़ाने पर कौन-सी दिशा अनुकूल होती है?' },
      options: {
        en: ['The side with more gas moles', 'The side with fewer gas moles', 'Always the product side', 'Neither side, even if gas moles differ'],
        hi: ['अधिक गैसीय मोल वाली दिशा', 'कम गैसीय मोल वाली दिशा', 'हमेशा उत्पाद दिशा', 'मोल अलग हों तब भी कोई दिशा नहीं'],
      },
      correctIndex: 1,
      explanation: { en: 'The system reduces the pressure disturbance by shifting toward fewer gas particles.', hi: 'तंत्र कम गैसीय कणों वाली दिशा में जाकर दबाव के बदलाव का प्रभाव घटाता है।' },
    },
  ],
};
