export const DEFAULT_PARAMS = {
  substrate: 40,
  temperature: 37,
  inhibitor: 10,
};

export const CONFIG = {
  id: 'enzyme-kinetics',
  tier: 'basic',
  order: 2,
  iconName: 'FlaskConical',
  accent: 'amber',
  category: { en: 'Biomolecules', hi: 'जैव अणु (Biomolecules)' },
  difficulty: { en: 'Foundation', hi: 'बुनियादी' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Enzyme Kinetics & Inhibition',
    hi: 'एंजाइम बलगतिकी एवं अवरोधन (Inhibition)',
  },
  analogy: {
    en: 'Enzymes are specialized assembly-line robots whose claws (active sites) fit only one substrate part. Adding more parts speeds production until all robots are busy (Vmax). Decoy parts (competitive inhibitors) jam the claws—unless you flood the belt with real parts—while extreme heat melts the robots (denaturation).',
    hi: 'एंजाइम विशेष असेंबली-लाइन रोबोट जैसे हैं जिनके सक्रिय स्थल (Active Site) केवल विशेष सबस्ट्रेट से जुड़ते हैं। अधिक सबस्ट्रेट डालने पर गति बढ़ती है जब तक सभी रोबोट व्यस्त न हो जाएँ (Vmax)। नकली हिस्से (प्रतिस्पर्धी अवरोधक) इन्हें जाम करते हैं, जबकि अत्यधिक गर्मी रोबोट की बनावट पिघला देती है (Denaturation)।',
  },
  sliders: [
    {
      key: 'substrate',
      min: 0,
      max: 100,
      step: 1,
      unit: 'mM',
      label: { en: 'Substrate Conc. [S]', hi: 'सबस्ट्रेट सांद्रता [S]' },
      description: {
        en: 'Concentration of reactant molecules colliding with enzyme active sites.',
        hi: 'एंजाइम के सक्रिय स्थल से टकराने वाले अभिकारक अणुओं की सांद्रता।',
      },
      formatValue: (v) => `${v} mM`,
    },
    {
      key: 'temperature',
      min: 10,
      max: 70,
      step: 1,
      unit: '°C',
      label: { en: 'Temperature', hi: 'तापमान (°C)' },
      description: {
        en: 'Speeds collisions up to ~37–40°C optimum; unfolds 3D protein structure above 45°C.',
        hi: '~37–40°C तक टक्करें बढ़ाता है; 45°C के ऊपर प्रोटीन की 3D संरचना नष्ट (Denature) कर देता है।',
      },
      formatValue: (v, lang) =>
        v > 45
          ? `${v}°C (${lang === 'hi' ? 'विकृतीकरण!' : 'Denaturing!'})`
          : v >= 35 && v <= 41
          ? `${v}°C (${lang === 'hi' ? 'उत्तम' : 'Optimum'})`
          : `${v}°C`,
    },
    {
      key: 'inhibitor',
      min: 0,
      max: 100,
      step: 2,
      unit: 'mM',
      label: { en: 'Competitive Inhibitor [I]', hi: 'प्रतिस्पर्धी अवरोधक [I]' },
      description: {
        en: 'Structurally mimics substrate to block active sites, raising apparent Km.',
        hi: 'सबस्ट्रेट की नकल कर सक्रिय स्थल को रोकता है, जिससे आभासी Km बढ़ता है।',
      },
      formatValue: (v) => `${v} mM`,
    },
  ],
  presets: [
    {
      id: 'optimal',
      title: { en: 'Physiological Optimum', hi: 'शारीरिक उत्तम स्थिति' },
      badge: { en: '37°C Peak', hi: '37°C शिखर' },
      description: {
        en: '37°C, high substrate (60 mM), zero inhibitor → rapid product catalysis.',
        hi: '37°C, उच्च सबस्ट्रेट (60 mM), शून्य अवरोधक → तीव्र उत्पाद निर्माण।',
      },
      values: { substrate: 60, temperature: 37, inhibitor: 0 },
    },
    {
      id: 'competitive',
      title: { en: 'Competitive Inhibition', hi: 'प्रतिस्पर्धी अवरोधन' },
      badge: { en: 'High Km', hi: 'उच्च Km' },
      description: {
        en: '80 mM inhibitor crowds active sites; raise [S] toward 100 mM to outcompete it!',
        hi: '80 mM अवरोधक सक्रिय स्थलों को घेरता है; इसे हराने के लिए [S] को 100 mM तक बढ़ाएँ!',
      },
      values: { substrate: 30, temperature: 37, inhibitor: 80 },
    },
    {
      id: 'denatured',
      title: { en: 'Thermal Denaturation', hi: 'तापीय विकृतीकरण (62°C)' },
      badge: { en: 'Active Site Lost', hi: 'सक्रिय स्थल नष्ट' },
      description: {
        en: '62°C breaks hydrogen bonds, unfolding active sites and collapsing V₀ near zero.',
        hi: '62°C पर हाइड्रोजन बंध टूटने से सक्रिय स्थल बिगड़ जाते हैं और गति लगभग शून्य हो जाती है।',
      },
      values: { substrate: 75, temperature: 62, inhibitor: 0 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Enzymes lower Activation Energy (Ea) by stabilizing the transition state inside a specific 3D active site. Reaction velocity V₀ follows a hyperbolic Michaelis-Menten curve: rising steeply with [S] at first, then plateauing at Vmax as all active sites become saturated.',
      hi: 'एंजाइम अपने 3D सक्रिय स्थल में संक्रमण अवस्था को स्थिर कर सक्रियण ऊर्जा (Ea) घटाते हैं। अभिक्रिया वेग V₀ माइकलिस-मेंटेन अतिपरवलय वक्र का पालन करता है और सभी स्थल भरने पर Vmax पर स्थिर हो जाता है।',
    },
    whyItMatters: {
      en: 'Competitive inhibitors (like statins or malonate on succinate dehydrogenase) compete for the active site—raising apparent Km while Vmax stays reachable at very high [S]. Heat denaturation destroys tertiary structure irreversibly.',
      hi: 'प्रतिस्पर्धी अवरोधक (जैसे स्टैटिन या सक्सिनेट डिहाइड्रोजनेज पर मैलोनेट) सक्रिय स्थल के लिए लड़ते हैं—जिससे आभासी Km बढ़ता है, पर अधिक [S] से Vmax पाया जा सकता है।',
    },
    homeostasis: {
      en: 'Human body fever above 41–42°C is life-threatening specifically because critical metabolic and neural enzymes begin losing tertiary folding, halting ATP synthesis.',
      hi: '41–42°C से ऊपर तेज बुखार जानलेवा होता है क्योंकि मस्तिष्क और कोशिकाओं के आवश्यक एंजाइम अपनी 3D संरचना खोने (Denature) लगते हैं।',
    },
    examTakeaway: {
      en: 'NEET Must-Know: Michaelis-Menten Equation V₀ = Vmax[S] / (Km + [S]). Km = substrate concentration at ½ Vmax (lower Km = HIGHER enzyme affinity). Competitive inhibition: Km INCREASES, Vmax UNCHANGED.',
      hi: 'NEET मुख्य सूत्र: V₀ = Vmax[S] / (Km + [S])। Km = ½ Vmax पर [S] (कम Km = अधिक बंधुता)। प्रतिस्पर्धी अवरोधन में Km बढ़ता है, पर Vmax अपरिवर्तित रहता है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'How does a Competitive Inhibitor affect Michaelis-Menten kinetic parameters Km and Vmax?',
        hi: 'एक प्रतिस्पर्धी अवरोधक (Competitive Inhibitor) Km और Vmax को कैसे प्रभावित करता है?',
      },
      options: {
        en: [
          'Decreases Vmax; Km stays unchanged',
          'Increases apparent Km; Vmax remains unchanged',
          'Decreases both Km and Vmax',
          'Increases Vmax and decreases Km',
        ],
        hi: [
          'Vmax घटता है; Km अपरिवर्तित रहता है',
          'आभासी Km बढ़ता है; Vmax अपरिवर्तित रहता है',
          'Km और Vmax दोनों घटते हैं',
          'Vmax बढ़ता है और Km घटता है',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Competitive inhibitors bind reversibly to the active site. High enough substrate [S] can outcompete the inhibitor to still reach Vmax, so only apparent Km increases.',
        hi: 'अधिक सबस्ट्रेट [S] अवरोधक को हटाकर फिर भी Vmax प्राप्त कर सकता है, इसलिए केवल आभासी Km बढ़ता है और Vmax समान रहता है।',
      },
    },
    {
      question: {
        en: 'Why does human enzyme activity plunge sharply above 45–55°C despite faster molecular collisions?',
        hi: 'अणुओं की तेज टक्करों के बावजूद 45–55°C से ऊपर मानव एंजाइम सक्रियता तेजी से क्यों गिरती है?',
      },
      options: {
        en: [
          'Substrate molecules freeze at 50°C',
          'Thermal energy breaks weak H-bonds/ionic bonds, denaturing the 3D active site',
          'Enzymes convert into competitive inhibitors',
          'Km drops to zero',
        ],
        hi: [
          '50°C पर सबस्ट्रेट जम जाते हैं',
          'ऊष्मीय ऊर्जा कमजोर हाइड्रोजन/आयनिक बंध तोड़कर 3D सक्रिय स्थल को विकृत (Denature) कर देती है',
          'एंजाइम अवरोधक में बदल जाते हैं',
          'Km शून्य हो जाता है',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Excess heat disrupts non-covalent interactions stabilizing the protein’s tertiary structure, unfolding the active site so substrate can no longer bind.',
        hi: 'अत्यधिक गर्मी प्रोटीन की तृतीयक संरचना (tertiary structure) को बनाए रखने वाले बंध तोड़ देती है।',
      },
    },
    {
      question: {
        en: 'What does a LOW Km value indicate about an enzyme-substrate pair?',
        hi: 'किसी एंजाइम-सबस्ट्रेट जोड़े के लिए कम (LOW) Km मान क्या दर्शाता है?',
      },
      options: {
        en: [
          'High affinity of the enzyme for its substrate',
          'Very low affinity; requires massive substrate to react',
          'The enzyme is completely denatured',
          'Zero catalytic efficiency',
        ],
        hi: [
          'सबस्ट्रेट के प्रति एंजाइम की उच्च बंधुता (High Affinity)',
          'बहुत कम बंधुता; अधिक सबस्ट्रेट आवश्यक',
          'एंजाइम पूरी तरह विकृत है',
          'शून्य उत्प्रेरक दक्षता',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Km is the [S] needed to reach ½ Vmax. Reaching half-max speed with very little substrate means the enzyme binds its substrate very tightly (high affinity).',
        hi: 'Km वह सांद्रता है जिस पर गति ½ Vmax होती है। कम सांद्रता पर ही आधी गति मिल जाना उच्च बंधुता दर्शाता है।',
      },
    },
  ],
};
