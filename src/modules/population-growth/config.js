export const DEFAULT_PARAMS = {
  birthRate: 0.45,
  deathRate: 0.15,
  carryingCapacity: 250,
};

export const CONFIG = {
  id: 'population-growth',
  tier: 'basic',
  order: 4,
  iconName: 'TrendingUp',
  accent: 'emerald',
  category: { en: 'Ecology', hi: 'पारिस्थितिकी (Ecology)' },
  difficulty: { en: 'Basic', hi: 'बुनियादी' },
  readTime: { en: '~5 mins', hi: '~5 मिनट' },
  title: {
    en: 'Population Growth & Logistic Curve',
    hi: 'जनसंख्या वृद्धि एवं लॉजिस्टिक वक्र (Logistic Curve)',
  },
  analogy: {
    en: 'Exponential growth is like bacteria doubling in an endless buffet—the curve shoots straight up (J-shape). Logistic growth is the real world: as the dining hall fills up, food and space run short, slowing the party until population levels off gracefully at the room’s max capacity (K, S-shape).',
    hi: 'चरघातांकी वृद्धि (J-वक्र) असीमित भोजन वाले बुफ़े में बैक्टीरिया के बढ़ने जैसी है। पर वास्तविक प्रकृति में संसाधन सीमित होते हैं—जैसे-जैसे जनसंख्या पर्यावरण की वहन क्षमता (K) के करीब आती है, वृद्धि धीमी होकर S-आकार में स्थिर हो जाती है।',
  },
  sliders: [
    {
      key: 'birthRate',
      min: 0.05,
      max: 0.85,
      step: 0.05,
      unit: '/yr',
      label: { en: 'Per-Capita Birth Rate (b)', hi: 'प्रति व्यक्ति जन्म दर (b)' },
      description: {
        en: 'Average offspring added per individual per unit time.',
        hi: 'प्रति इकाई समय में प्रति जीव जुड़ने वाली औसत संतानों की दर।',
      },
      formatValue: (v) => `${Number(v).toFixed(2)} /yr`,
    },
    {
      key: 'deathRate',
      min: 0.02,
      max: 0.65,
      step: 0.03,
      unit: '/yr',
      label: { en: 'Per-Capita Death Rate (d)', hi: 'प्रति व्यक्ति मृत्यु दर (d)' },
      description: {
        en: 'Natural mortality rate. Intrinsic growth r = (b - d).',
        hi: 'प्राकृतिक मृत्यु दर। आंतरिक वृद्धि दर r = (b - d) होती है।',
      },
      formatValue: (v) => `${Number(v).toFixed(2)} /yr`,
    },
    {
      key: 'carryingCapacity',
      min: 50,
      max: 500,
      step: 10,
      unit: 'ind.',
      label: { en: 'Carrying Capacity (K)', hi: 'वहन क्षमता (K)' },
      description: {
        en: 'Maximum sustainable population the habitat resources can support.',
        hi: 'पर्यावास के संसाधनों द्वारा धारण की जा सकने वाली अधिकतम जनसंख्या।',
      },
      formatValue: (v) => `${v}`,
    },
  ],
  presets: [
    {
      id: 'logistic_healthy',
      title: { en: 'Balanced Logistic S-Curve', hi: 'संतुलित लॉजिस्टिक S-वक्र' },
      badge: { en: 'r = +0.30', hi: 'संतुलित' },
      description: {
        en: 'b=0.45, d=0.15, K=250 → rapid growth peaking at K/2 (125) then plateauing.',
        hi: 'b=0.45, d=0.15, K=250 → K/2 (125) पर अधिकतम वृद्धि, फिर स्थिरता।',
      },
      values: { birthRate: 0.45, deathRate: 0.15, carryingCapacity: 250 },
    },
    {
      id: 'boom',
      title: { en: 'Resource Boom (High K)', hi: 'प्रचुर संसाधन (उच्च K)' },
      badge: { en: 'Rapid Bloom', hi: 'तीव्र उछाल' },
      description: {
        en: 'b=0.75, d=0.10, K=460 simulates algal bloom or invasive species explosion.',
        hi: 'b=0.75, d=0.10, K=460 शैवाल प्रस्फुटन या आक्रामक प्रजाति वृद्धि दर्शाता है।',
      },
      values: { birthRate: 0.75, deathRate: 0.10, carryingCapacity: 460 },
    },
    {
      id: 'decline',
      title: { en: 'Extinction Trajectory (d > b)', hi: 'विलुप्ति की ओर (d > b)' },
      badge: { en: 'r < 0', hi: 'गिरावट' },
      description: {
        en: 'Death rate (0.50) exceeds birth rate (0.20), causing negative r and collapse.',
        hi: 'मृत्यु दर (0.50) जन्म दर (0.20) से अधिक होने से जनसंख्या घटकर शून्य की ओर जाती है।',
      },
      values: { birthRate: 0.20, deathRate: 0.50, carryingCapacity: 200 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Population starts with a lag phase (few reproducers), enters an exponential log phase as N grows, reaches its fastest absolute growth rate (dN/dt max) at N = K/2, and decelerates into a stationary asymptote as environmental resistance (1 − N/K) approaches zero.',
      hi: 'जनसंख्या पहले धीमी (Lag), फिर तेज़ (Log चरण) होती है, N = K/2 पर अधिकतम वृद्धि दर (dN/dt) पाती है, और पर्यावरण प्रतिरोध (1 - N/K) बढ़ने से K पर स्थिर हो जाती है।',
    },
    whyItMatters: {
      en: 'Wildlife conservationists harvest fish/forests at N = K/2 (Maximum Sustainable Yield) where growth rate dN/dt is highest, while avoiding overharvesting below the recovery threshold.',
      hi: 'संरक्षण वैज्ञानिक अधिकतम टिकाऊ उपज (MSY) के लिए N = K/2 बिंदु का उपयोग करते हैं क्योंकि यहाँ नई वृद्धि दर सबसे तेज़ होती है।',
    },
    homeostasis: {
      en: 'Carrying capacity K acts as a density-dependent negative feedback brake: crowding increases competition, waste, and disease, pulling N back toward K.',
      hi: 'वहन क्षमता K घनत्व-निर्भर नकारात्मक फीडबैक की तरह कार्य करती है—भीड़ बढ़ने पर प्रतिस्पर्धा और रोग बढ़कर संख्या को K पर रोकते हैं।',
    },
    examTakeaway: {
      en: 'NEET Formula: Exponential dN/dt = rN (J-curve); Verhulst-Pearl Logistic dN/dt = rN[(K − N)/K] (Sigmoid S-curve). Maximum dN/dt occurs at N = K/2. Here r = b − d.',
      hi: 'NEET मुख्य सूत्र: चरघातांकी dN/dt = rN (J-वक्र); लॉजिस्टिक dN/dt = rN[(K - N)/K] (सिग्मॉइड S-वक्र)। अधिकतम वृद्धि N = K/2 पर होती है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'In the Verhulst-Pearl Logistic growth equation dN/dt = rN[(K - N)/K], at what population size N is dN/dt MAXIMUM?',
        hi: 'वर्हुल्स्ट-पर्ल लॉजिस्टिक समीकरण dN/dt = rN[(K - N)/K] में किस जनसंख्या N पर वृद्धि दर dN/dt अधिकतम होती है?',
      },
      options: {
        en: ['N = 0', 'N = K / 2', 'N = K', 'N = 2K'],
        hi: ['N = 0', 'N = K / 2', 'N = K', 'N = 2K'],
      },
      correctIndex: 1,
      explanation: {
        en: 'The parabola N(K - N) peaks exactly halfway at N = K/2 (the inflection point of the sigmoid curve), yielding dN/dt(max) = rK/4.',
        hi: 'लॉजिस्टिक वक्र के मोड़ बिंदु N = K/2 पर ही dN/dt सर्वाधिक (rK/4) होता है।',
      },
    },
    {
      question: {
        en: 'What happens to a population when N equals Carrying Capacity (N = K)?',
        hi: 'जब जनसंख्या वहन क्षमता (N = K) के बराबर हो जाती है, तो क्या होता है?',
      },
      options: {
        en: [
          'dN/dt becomes zero and population stabilizes',
          'Growth turns exponential',
          'Birth rate instantly becomes infinite',
          'Carrying capacity doubles automatically',
        ],
        hi: [
          'dN/dt शून्य हो जाता है और जनसंख्या स्थिर हो जाती है',
          'वृद्धि चरघातांकी हो जाती है',
          'जन्म दर अनंत हो जाती है',
          'वहन क्षमता अपने आप दोगुनी हो जाती है',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'When N = K, the term (K - N)/K = 0, so net growth rate dN/dt = 0 (asymptote reached).',
        hi: 'जब N = K होता है, तो (K - N)/K = 0 हो जाता है, जिससे शुद्ध वृद्धि दर dN/dt = 0 हो जाती है।',
      },
    },
    {
      question: {
        en: 'If per-capita birth rate b = 0.25 and death rate d = 0.40, what is intrinsic rate r and long-term trend?',
        hi: 'यदि जन्म दर b = 0.25 और मृत्यु दर d = 0.40 है, तो r और दीर्घकालिक परिणाम क्या होगा?',
      },
      options: {
        en: [
          'r = +0.65; logistic expansion to K',
          'r = -0.15; population declines toward extinction',
          'r = +0.15; population doubles slowly',
          'r = 0; immediate plateau at N0',
        ],
        hi: [
          'r = +0.65; K तक वृद्धि',
          'r = -0.15; जनसंख्या घटकर विलुप्ति की ओर जाएगी',
          'r = +0.15; धीरे-धीरे दोगुनी होगी',
          'r = 0; तुरंत स्थिर',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Intrinsic rate r = b - d = 0.25 - 0.40 = -0.15/yr. Negative r drives exponential decay toward zero.',
        hi: 'r = b - d = 0.25 - 0.40 = -0.15/वर्ष। ऋणात्मक r होने पर जनसंख्या लगातार घटती जाती है।',
      },
    },
  ],
};
