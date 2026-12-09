export const DEFAULT_PARAMS = {
  temperature: 450,
  activationEnergy: 55,
  concentration: 1,
  deltaH: -40,
};

export const CONFIG = {
  id: 'chemical-kinetics',
  tier: 'intermediate',
  order: 2,
  iconName: 'Zap',
  accent: 'amber',
  category: { en: 'Reaction rates', hi: 'अभिक्रिया दर' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~8 mins', hi: '~8 मिनट' },
  title: {
    en: 'Chemical Kinetics & Activation Energy',
    hi: 'रासायनिक गतिकी और सक्रियण ऊर्जा',
  },
  description: {
    en: 'Connect temperature, activation energy, catalyst action, and concentration to reaction rates.',
    hi: 'तापमान, सक्रियण ऊर्जा, उत्प्रेरक और सांद्रता को अभिक्रिया दर से जोड़ें।',
  },
  learningFocus: {
    en: 'Read the energy distribution and predict how often molecules cross the activation barrier.',
    hi: 'ऊर्जा वितरण पढ़ें और अनुमान लगाएँ कि अणु सक्रियण अवरोध कितनी बार पार करते हैं।',
  },
  keyParameters: [
    { en: 'Temperature', hi: 'तापमान' },
    { en: 'Activation energy', hi: 'सक्रियण ऊर्जा' },
    { en: 'Reactant concentration', hi: 'अभिकारक सांद्रता' },
  ],
  analogy: {
    en: 'Reacting molecules are runners crossing a hill: heat gives them speed, while a catalyst provides a lower pass without changing the height difference between start and finish.',
    hi: 'अभिक्रियाशील अणु पहाड़ी पार करते धावक जैसे हैं: ऊष्मा उन्हें गति देती है, उत्प्रेरक नीचा रास्ता देता है पर आरंभ-अंत का ऊर्जा अंतर नहीं बदलता।',
  },
  sliders: [
    {
      key: 'temperature',
      min: 250,
      max: 650,
      step: 5,
      unit: 'K',
      label: { en: 'Temperature', hi: 'तापमान' },
      description: {
        en: 'The readout also shows °C; higher temperature increases the high-energy molecular fraction.',
        hi: 'रीडआउट में °C भी दिखता है; तापमान बढ़ने से उच्च-ऊर्जा अणुओं का अंश बढ़ता है।',
      },
      formatValue: (value) => `${value} K (${(value - 273.15).toFixed(0)} °C)`,
    },
    {
      key: 'activationEnergy',
      min: 20,
      max: 100,
      step: 1,
      unit: 'kJ/mol',
      label: { en: 'Activation energy / catalyst effect', hi: 'सक्रियण ऊर्जा / उत्प्रेरक प्रभाव' },
      description: {
        en: 'Lower the barrier to model a catalyst; reaction enthalpy (ΔH) is unchanged.',
        hi: 'उत्प्रेरक दिखाने के लिए अवरोध घटाएँ; अभिक्रिया एन्थैल्पी (ΔH) अपरिवर्तित रहती है।',
      },
      formatValue: (value) => `${value} kJ/mol`,
    },
    {
      key: 'concentration',
      min: 0.1,
      max: 2,
      step: 0.1,
      unit: 'mol/L',
      label: { en: 'Reactant concentration', hi: 'अभिकारक सांद्रता' },
      description: {
        en: 'For this first-order illustration, rate is proportional to reactant concentration.',
        hi: 'इस प्रथम-कोटि उदाहरण में दर अभिकारक सांद्रता के समानुपाती है।',
      },
      formatValue: (value) => `${Number(value).toFixed(1)} mol/L`,
    },
  ],
  presets: [
    {
      id: 'temperature-rise',
      title: { en: 'Temperature rise: ~2× rate', hi: 'तापमान वृद्धि: लगभग 2× दर' },
      badge: { en: '+30 K', hi: '+30 K' },
      description: {
        en: 'Raise temperature from 450 K to 480 K to illustrate the approximate 10-degree doubling rule.',
        hi: '450 K से 480 K तक बढ़ाकर लगभग हर 10° पर दर दोगुनी होने का नियम देखें।',
      },
      values: { temperature: 480, activationEnergy: 55, concentration: 1, deltaH: -40 },
    },
    {
      id: 'catalyst-lowers-barrier',
      title: { en: 'Catalyst lowers activation energy', hi: 'उत्प्रेरक सक्रियण ऊर्जा घटाता है' },
      badge: { en: 'ΔH unchanged', hi: 'ΔH अपरिवर्तित' },
      description: {
        en: 'Lower Ea to 35 kJ/mol. The rate rises, but reactant/product energy difference stays fixed.',
        hi: 'Ea को 35 kJ/mol तक घटाएँ। दर बढ़ती है, पर अभिकारक/उत्पाद ऊर्जा अंतर स्थिर रहता है।',
      },
      values: { temperature: 450, activationEnergy: 35, concentration: 1, deltaH: -40 },
    },
    {
      id: 'concentration-order',
      title: { en: 'Concentration and reaction order', hi: 'सांद्रता और अभिक्रिया कोटि' },
      badge: { en: '1st order', hi: 'प्रथम कोटि' },
      description: {
        en: 'Increase concentration: in this first-order model, doubling concentration doubles the rate.',
        hi: 'सांद्रता बढ़ाएँ: इस प्रथम-कोटि मॉडल में सांद्रता दोगुनी होने पर दर दोगुनी होती है।',
      },
      values: { temperature: 450, activationEnergy: 55, concentration: 2, deltaH: -40 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Only molecules with enough energy cross Ea. Raising temperature broadens the Maxwell–Boltzmann distribution and increases the fraction in its high-energy tail.',
      hi: 'केवल पर्याप्त ऊर्जा वाले अणु Ea पार करते हैं। तापमान बढ़ने से मैक्सवेल-बोल्ट्ज़मान वितरण फैलता और उच्च-ऊर्जा अंश बढ़ता है।',
    },
    whyItMatters: {
      en: 'A catalyst offers an alternate pathway with lower activation energy, increasing rate without changing ΔH or the equilibrium constant.',
      hi: 'उत्प्रेरक कम सक्रियण ऊर्जा वाला वैकल्पिक मार्ग देता है, जिससे ΔH या साम्य स्थिरांक बदले बिना दर बढ़ती है।',
    },
    homeostasis: {
      en: 'Cells regulate enzyme-catalyzed reaction rates through temperature, substrate availability, and catalysts.',
      hi: 'कोशिकाएँ तापमान, सब्सट्रेट उपलब्धता और उत्प्रेरकों से एंजाइम-उत्प्रेरित दरों को नियंत्रित करती हैं।',
    },
    examTakeaway: {
      en: 'NEET: rate roughly doubles for each 10°C rise near ordinary temperatures; a catalyst lowers Ea but leaves reaction enthalpy unchanged.',
      hi: 'NEET: सामान्य तापमान पर हर 10°C वृद्धि से दर लगभग दोगुनी होती है; उत्प्रेरक Ea घटाता है, अभिक्रिया एन्थैल्पी नहीं बदलता।',
    },
  },
  quiz: [
    {
      question: { en: 'What does a catalyst change in a reaction energy profile?', hi: 'अभिक्रिया ऊर्जा प्रोफ़ाइल में उत्प्रेरक क्या बदलता है?' },
      options: {
        en: ['It lowers activation energy but does not change ΔH', 'It changes ΔH but not activation energy', 'It raises the energy of products', 'It changes the equilibrium constant'],
        hi: ['यह सक्रियण ऊर्जा घटाता है, ΔH नहीं बदलता', 'यह ΔH बदलता है, सक्रियण ऊर्जा नहीं', 'यह उत्पादों की ऊर्जा बढ़ाता है', 'यह साम्य स्थिरांक बदलता है'],
      },
      correctIndex: 0,
      explanation: { en: 'A catalyst changes the pathway and barrier height; the initial and final state energies, and therefore ΔH, remain the same.', hi: 'उत्प्रेरक मार्ग और अवरोध बदलता है; प्रारंभिक व अंतिम अवस्था की ऊर्जा तथा ΔH समान रहते हैं।' },
    },
    {
      question: { en: 'Why does heating usually increase reaction rate?', hi: 'गर्म करने से सामान्यतः अभिक्रिया दर क्यों बढ़ती है?' },
      options: {
        en: ['It removes the activation barrier', 'A larger fraction of molecules has energy at least Ea', 'It always increases concentration', 'It makes the reaction exothermic'],
        hi: ['यह सक्रियण अवरोध हटा देता है', 'अधिक अणुओं की ऊर्जा Ea जितनी या उससे अधिक होती है', 'यह हमेशा सांद्रता बढ़ाता है', 'यह अभिक्रिया को ऊष्माक्षेपी बनाता है'],
      },
      correctIndex: 1,
      explanation: { en: 'The high-energy tail of the molecular energy distribution grows with temperature, so more collisions can react.', hi: 'तापमान के साथ आणविक ऊर्जा वितरण का उच्च-ऊर्जा भाग बढ़ता है, इसलिए अधिक टक्करें अभिक्रिया करती हैं।' },
    },
    {
      question: { en: 'In this first-order model, what happens when reactant concentration doubles?', hi: 'इस प्रथम-कोटि मॉडल में अभिकारक सांद्रता दोगुनी करने पर क्या होता है?' },
      options: {
        en: ['Rate halves', 'Rate is unchanged', 'Rate doubles', 'Activation energy doubles'],
        hi: ['दर आधी होती है', 'दर अपरिवर्तित रहती है', 'दर दोगुनी होती है', 'सक्रियण ऊर्जा दोगुनी होती है'],
      },
      correctIndex: 2,
      explanation: { en: 'For a first-order reaction, rate is proportional to reactant concentration.', hi: 'प्रथम-कोटि अभिक्रिया में दर अभिकारक सांद्रता के समानुपाती होती है।' },
    },
  ],
};
