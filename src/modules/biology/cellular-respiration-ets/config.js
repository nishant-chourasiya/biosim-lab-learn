export const DEFAULT_PARAMS = {
  glucoseSupply: 75,
  oxygenSupply: 85,
  mitochondrialCapacity: 80,
};

const bi = (en, hi) => ({ en, hi });

export const CONFIG = {
  id: 'cellular-respiration-ets',
  tier: 'intermediate',
  order: 17,
  iconName: 'Activity',
  accent: 'emerald',
  category: bi('Cellular energy', 'कोशिकीय ऊर्जा'),
  difficulty: bi('Intermediate', 'मध्यम'),
  readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Cellular Respiration: Glycolysis, Krebs & ETS', 'कोशिकीय श्वसन: ग्लाइकोलाइसिस, क्रेब्स चक्र और ETS'),
  description: bi(
    'Trace glucose through glycolysis, mitochondrial oxidation, the Krebs cycle, and the electron transport system while comparing substrate and oxygen limits.',
    'ग्लूकोज़ को glycolysis, mitochondrial oxidation, Krebs cycle और electron transport system से गुजरते देखें तथा substrate और oxygen की सीमाएँ तुलना करें।'
  ),
  learningFocus: bi(
    'Connect each stage to its location, carbon products, electron carriers, oxygen dependence, and ATP contribution.',
    'हर चरण को उसके स्थान, carbon products, electron carriers, oxygen निर्भरता और ATP योगदान से जोड़ें।'
  ),
  keywords: {
    en: ['cellular respiration', 'glycolysis', 'pyruvate oxidation', 'link reaction', 'Krebs cycle', 'citric acid cycle', 'TCA cycle', 'ETS', 'electron transport system', 'oxidative phosphorylation', 'ATP synthase', 'NADH', 'FADH2', 'oxygen', 'carbon dioxide', 'substrate-level phosphorylation'],
    hi: ['कोशिकीय श्वसन', 'ग्लाइकोलाइसिस', 'पायरुवेट ऑक्सीकरण', 'लिंक अभिक्रिया', 'क्रेब्स चक्र', 'साइट्रिक अम्ल चक्र', 'TCA चक्र', 'ETS', 'इलेक्ट्रॉन परिवहन तंत्र', 'ऑक्सीडेटिव फॉस्फोराइलेशन', 'ATP synthase', 'NADH', 'FADH2', 'ऑक्सीजन', 'कार्बन डाइऑक्साइड', 'substrate-level phosphorylation'],
  },
  tags: {
    en: ['aerobic respiration', 'mitochondrion', 'inner membrane', 'proton gradient', 'chemiosmosis'],
    hi: ['वायवीय श्वसन', 'माइटोकॉन्ड्रिया', 'आंतरिक झिल्ली', 'प्रोटॉन प्रवणता', 'कीमियोस्मोसिस'],
  },
  keyParameters: [
    bi('Glucose availability', 'ग्लूकोज़ उपलब्धता'),
    bi('Oxygen supply', 'ऑक्सीजन आपूर्ति'),
    bi('Mitochondrial capacity', 'माइटोकॉन्ड्रियल क्षमता'),
  ],
  analogy: bi(
    'Glycolysis is a quick first energy station; mitochondria use oxygen to extract much more energy from the fuel.',
    'Glycolysis पहला तेज़ ऊर्जा-चरण है; mitochondria ऑक्सीजन की मदद से ईंधन से कहीं अधिक ऊर्जा निकालते हैं।'
  ),
  sliders: [
    {
      key: 'glucoseSupply',
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      label: bi('Glucose supply', 'ग्लूकोज़ आपूर्ति'),
      description: bi('Change available fuel entering glycolysis.', 'Glycolysis में आने वाला उपलब्ध ईंधन बदलें।'),
      formatValue: (value) => `${value}%`,
    },
    {
      key: 'oxygenSupply',
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      label: bi('Oxygen supply', 'ऑक्सीजन आपूर्ति'),
      description: bi('Oxygen is the final electron acceptor for the modeled aerobic electron transport chain.', 'मॉडल किए गए वायवीय electron transport chain में ऑक्सीजन अंतिम electron acceptor है।'),
      formatValue: (value) => `${value}%`,
    },
    {
      key: 'mitochondrialCapacity',
      min: 20,
      max: 100,
      step: 1,
      unit: '%',
      label: bi('Mitochondrial enzyme capacity', 'माइटोकॉन्ड्रियल एंज़ाइम क्षमता'),
      description: bi('Represent the available capacity of oxidative enzymes and ATP synthase.', 'ऑक्सीडेटिव एंज़ाइम और ATP synthase की उपलब्ध क्षमता दर्शाएँ।'),
      formatValue: (value) => `${value}%`,
    },
  ],
  presets: [
    {
      id: 'aerobic-cell',
      title: bi('Well-oxygenated cell', 'पर्याप्त ऑक्सीजन वाली कोशिका'),
      badge: bi('Aerobic ATP', 'वायवीय ATP'),
      description: bi('Provide fuel, oxygen, and strong mitochondrial capacity to follow the full pathway.', 'पूरा pathway देखने के लिए ईंधन, ऑक्सीजन और पर्याप्त mitochondrial क्षमता दें।'),
      values: { glucoseSupply: 80, oxygenSupply: 95, mitochondrialCapacity: 90 },
    },
    {
      id: 'oxygen-limited',
      title: bi('Oxygen-limited tissue', 'ऑक्सीजन-सीमित ऊतक'),
      badge: bi('ETS bottleneck', 'ETS की सीमा'),
      description: bi('Reduce oxygen while keeping glucose available; compare glycolysis with mitochondrial ATP output.', 'ग्लूकोज़ उपलब्ध रखते हुए ऑक्सीजन घटाएँ और glycolysis तथा mitochondrial ATP की तुलना करें।'),
      values: { glucoseSupply: 85, oxygenSupply: 20, mitochondrialCapacity: 90 },
    },
    {
      id: 'low-fuel',
      title: bi('Low-glucose exam case', 'कम ग्लूकोज़ वाला परीक्षा उदाहरण'),
      badge: bi('Substrate limited', 'Substrate सीमित'),
      description: bi('Keep oxygen high but reduce glucose to expose the fuel-limited pathway.', 'ऑक्सीजन अधिक रखते हुए ग्लूकोज़ घटाएँ और fuel-limited pathway देखें।'),
      values: { glucoseSupply: 18, oxygenSupply: 92, mitochondrialCapacity: 85 },
    },
  ],
  inBrief: {
    whatHappens: bi(
      'Glycolysis splits glucose in the cytoplasm and yields pyruvate, a small amount of ATP, and NADH. With oxygen, pyruvate is oxidized, acetyl-CoA enters the mitochondrial Krebs cycle, and NADH/FADH₂ feed electrons to the inner-membrane ETS. The proton gradient powers ATP synthase.',
      'Glycolysis cytoplasm में glucose को तोड़कर pyruvate, थोड़ी ATP और NADH बनाती है। ऑक्सीजन होने पर pyruvate oxidize होकर acetyl-CoA बनता है; mitochondrial Krebs cycle और inner-membrane ETS आगे ऊर्जा निकालते हैं। Proton gradient, ATP synthase चलाता है।'
    ),
    whyItMatters: bi(
      'The pathway links food molecules to usable ATP and shows why oxygen shortage sharply limits oxidative phosphorylation even when glycolysis can continue.',
      'यह pathway भोजन के अणुओं को उपयोगी ATP से जोड़ता है और बताता है कि glycolysis चलने पर भी ऑक्सीजन की कमी oxidative phosphorylation को क्यों सीमित करती है।'
    ),
    homeostasis: bi(
      'Oxygen accepts electrons at the end of the chain, allowing NADH and FADH₂ to be reoxidized. Without enough oxygen, electron flow and the proton gradient fall; cells rely more on glycolysis and fermentation to regenerate NAD⁺.',
      'श्रृंखला के अंत में ऑक्सीजन electron स्वीकार कर NADH और FADH₂ को फिर oxidize होने देती है। ऑक्सीजन कम होने पर electron flow और proton gradient घटते हैं; NAD⁺ पुनः बनाने के लिए कोशिकाएँ glycolysis और fermentation पर अधिक निर्भर होती हैं।'
    ),
    examTakeaway: bi(
      'Glycolysis occurs in the cytosol; the Krebs cycle occurs in the mitochondrial matrix; the ETS and ATP synthase are on the inner mitochondrial membrane. Oxygen is the final electron acceptor in aerobic respiration.',
      'Glycolysis cytosol में, Krebs cycle mitochondrial matrix में और ETS तथा ATP synthase inner mitochondrial membrane पर होते हैं। वायवीय श्वसन में ऑक्सीजन अंतिम electron acceptor है।'
    ),
    keyRules: bi(
      'One glucose yields a net 2 ATP in glycolysis and releases CO₂ during pyruvate oxidation/Krebs. Most aerobic ATP is associated with oxidative phosphorylation; exact total yield varies by shuttle and accounting convention.',
      'एक glucose से glycolysis में net 2 ATP मिलती है और pyruvate oxidation/Krebs में CO₂ निकलती है। अधिकांश वायवीय ATP oxidative phosphorylation से जुड़ी है; कुल मान shuttle और गणना पद्धति से बदलता है।'
    ),
    commonMistakes: bi(
      'Do not place glycolysis inside mitochondria, confuse the Krebs cycle with the ETS, or say oxygen directly makes ATP. Oxygen accepts electrons; the proton gradient drives ATP synthase.',
      'Glycolysis को mitochondria के भीतर न रखें, Krebs cycle को ETS न समझें, और यह न कहें कि ऑक्सीजन सीधे ATP बनाती है। ऑक्सीजन electron स्वीकारती है; proton gradient ATP synthase चलाता है।'
    ),
  },
  quiz: [
    {
      question: bi('Where does glycolysis occur?', 'Glycolysis कहाँ होती है?'),
      options: {
        en: ['Cytosol', 'Mitochondrial matrix only', 'Inner mitochondrial membrane only', 'Nucleus'],
        hi: ['Cytosol', 'केवल mitochondrial matrix', 'केवल inner mitochondrial membrane', 'Nucleus'],
      },
      correctIndex: 0,
      explanation: bi('Glycolysis is a cytosolic pathway and does not directly require oxygen.', 'Glycolysis cytosol में होने वाला pathway है और सीधे ऑक्सीजन पर निर्भर नहीं है।'),
    },
    {
      question: bi('What is oxygen’s main role in aerobic respiration?', 'वायवीय श्वसन में ऑक्सीजन की मुख्य भूमिका क्या है?'),
      options: {
        en: ['Final electron acceptor in the ETS', 'The enzyme that splits glucose in glycolysis', 'A carbon source for acetyl-CoA', 'The molecule that directly phosphorylates ADP'],
        hi: ['ETS में अंतिम electron acceptor', 'Glycolysis में glucose तोड़ने वाला enzyme', 'Acetyl-CoA का carbon source', 'ADP को सीधे phosphorylate करने वाला अणु'],
      },
      correctIndex: 0,
      explanation: bi('At the end of the electron transport chain, oxygen accepts electrons and protons to form water.', 'Electron transport chain के अंत में ऑक्सीजन electron और proton स्वीकार कर पानी बनाती है।'),
    },
    {
      question: bi('Where is the Krebs cycle located in eukaryotic cells?', 'Eukaryotic कोशिका में Krebs cycle कहाँ होती है?'),
      options: {
        en: ['Mitochondrial matrix', 'Cytosol only', 'Golgi apparatus', 'Outer mitochondrial membrane'],
        hi: ['Mitochondrial matrix', 'केवल cytosol', 'Golgi apparatus', 'Outer mitochondrial membrane'],
      },
      correctIndex: 0,
      explanation: bi('The Krebs-cycle enzymes are mainly in the mitochondrial matrix; the ETS is on the inner membrane.', 'Krebs cycle के enzymes मुख्यतः mitochondrial matrix में होते हैं; ETS inner membrane पर है।'),
    },
  ],
  activity: {
    mode: 'experiment',
    steps: {
      en: [
        'Trace glucose through glycolysis and identify its cytosolic location and net ATP contribution.',
        'Raise oxygen and mitochondrial capacity; follow electron flow, the proton gradient, and ATP synthesis.',
        'Lower oxygen or glucose separately and explain which stage becomes the limiting factor.',
      ],
      hi: [
        'Glucose को glycolysis से गुजारें और उसका cytosolic स्थान तथा net ATP योगदान पहचानें।',
        'ऑक्सीजन और mitochondrial क्षमता बढ़ाकर electron flow, proton gradient और ATP निर्माण देखें।',
        'ऑक्सीजन या glucose अलग-अलग घटाएँ और सीमित होने वाले चरण की व्याख्या करें।',
      ],
    },
    tutorHint: bi(
      'Separate the cytosolic pathway from mitochondrial stages, then identify whether fuel, oxygen, or enzyme capacity is limiting.',
      'Cytosolic pathway और mitochondrial चरण अलग रखें; फिर पहचानें कि fuel, oxygen या enzyme capacity में से क्या सीमित है।'
    ),
    challenge: bi(
      'Find two different settings with similar glycolysis flux but very different aerobic ATP potential, then explain the oxygen effect.',
      'ऐसी दो स्थितियाँ खोजें जहाँ glycolysis flux लगभग समान लेकिन वायवीय ATP क्षमता अलग हो; oxygen का प्रभाव समझाएँ।'
    ),
    reportSummary: bi(
      'Respiration trace: record glucose supply, oxygen supply, mitochondrial capacity, glycolysis throughput, estimated ATP per glucose, and the limiting stage.',
      'श्वसन trace: glucose और oxygen आपूर्ति, mitochondrial क्षमता, glycolysis throughput, प्रति glucose अनुमानित ATP और सीमित चरण दर्ज करें।'
    ),
  },
  reportSummary: bi(
    'Respiration trace: record glucose supply, oxygen supply, mitochondrial capacity, glycolysis throughput, estimated ATP per glucose, and the limiting stage.',
    'श्वसन trace: glucose और oxygen आपूर्ति, mitochondrial क्षमता, glycolysis throughput, प्रति glucose अनुमानित ATP और सीमित चरण दर्ज करें।'
  ),
};
