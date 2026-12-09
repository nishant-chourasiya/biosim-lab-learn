const bi = (en, hi) => ({ en, hi });

export const DEFAULT_PARAMS = {
  substrateClass: 1,
  reagentRole: 1,
  temperature: 300,
};

export const CONFIG = {
  id: 'organic-sn1-sn2-e1-e2',
  tier: 'advance',
  order: 11,
  iconName: 'GitBranch',
  accent: 'amber',
  category: bi('Organic reaction mechanisms', 'कार्बनिक अभिक्रिया तंत्र'),
  difficulty: bi('Advanced', 'उन्नत'),
  readTime: bi('~10 mins', '~10 मिनट'),
  title: bi('Organic Reaction Mechanisms: SN1/SN2 & E1/E2', 'कार्बनिक अभिक्रिया तंत्र: SN1/SN2 और E1/E2'),
  description: bi(
    'Compare nucleophilic substitution and elimination pathways by substrate structure, reagent behavior, and temperature.',
    'Substrate संरचना, reagent व्यवहार और तापमान के आधार पर nucleophilic substitution तथा elimination pathways की तुलना करें।'
  ),
  learningFocus: bi(
    'Use substrate class, nucleophile/base character, and temperature to reason about SN1, SN2, E1, and E2 competition.',
    'SN1, SN2, E1 और E2 की प्रतिस्पर्धा समझने के लिए substrate class, nucleophile/base प्रकृति और तापमान का उपयोग करें।'
  ),
  keywords: {
    en: ['organic reaction mechanisms', 'SN1', 'SN2', 'E1', 'E2', 'nucleophilic substitution', 'beta elimination', 'carbocation', 'leaving group', 'nucleophile', 'strong base', 'substrate class', 'primary substrate', 'secondary substrate', 'tertiary substrate', 'stereochemistry', 'inversion', 'racemization', 'Zaitsev rule'],
    hi: ['कार्बनिक अभिक्रिया तंत्र', 'SN1', 'SN2', 'E1', 'E2', 'न्यूक्लियोफिलिक प्रतिस्थापन', 'बीटा उन्मूलन', 'कार्बोकैटायन', 'leaving group', 'न्यूक्लियोफाइल', 'प्रबल base', 'substrate श्रेणी', 'primary substrate', 'secondary substrate', 'tertiary substrate', 'stereochemistry', 'inversion', 'racemization', 'Zaitsev नियम'],
  },
  tags: {
    en: ['kinetic competition', 'concerted reaction', 'two-step reaction', 'alkene product'],
    hi: ['गतिक प्रतिस्पर्धा', 'एक-चरणीय अभिक्रिया', 'दो-चरणीय अभिक्रिया', 'alkene उत्पाद'],
  },
  keyParameters: [
    bi('Substrate substitution', 'Substrate प्रतिस्थापन'),
    bi('Nucleophile / base character', 'Nucleophile / base प्रकृति'),
    bi('Reaction temperature', 'अभिक्रिया तापमान'),
  ],
  analogy: bi(
    'A direct replacement is like stepping through an open doorway, while a carbocation pathway waits for a stable space to form; a base can instead remove a neighboring hydrogen.',
    'सीधा प्रतिस्थापन खुले द्वार से प्रवेश जैसा है, जबकि carbocation pathway स्थिर जगह बनने की प्रतीक्षा करता है; base पास का hydrogen हटाकर elimination भी करा सकता है।'
  ),
  sliders: [
    {
      key: 'substrateClass',
      min: 0,
      max: 2,
      step: 1,
      unit: '',
      label: bi('Substrate class', 'Substrate श्रेणी'),
      description: bi('Compare primary, secondary, and tertiary carbon centers.', 'Primary, secondary और tertiary carbon केंद्रों की तुलना करें।'),
      formatValue: (value, language) => (language === 'hi'
        ? ['प्राथमिक (1°)', 'द्वितीयक (2°)', 'तृतीयक (3°)'][Math.round(value)]
        : ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'][Math.round(value)]),
    },
    {
      key: 'reagentRole',
      min: 0,
      max: 2,
      step: 1,
      unit: '',
      label: bi('Reagent character', 'Reagent की प्रकृति'),
      description: bi('Switch between weak reagent, strong nucleophile, and strong base conditions.', 'Weak reagent, strong nucleophile और strong base स्थितियों में बदलें।'),
      formatValue: (value, language) => (language === 'hi'
        ? ['कमज़ोर nuc./base', 'प्रबल nucleophile', 'प्रबल base'][Math.round(value)]
        : ['Weak nuc./base', 'Strong nucleophile', 'Strong base'][Math.round(value)]),
    },
    {
      key: 'temperature',
      min: 250,
      max: 400,
      step: 5,
      unit: 'K',
      label: bi('Reaction temperature', 'अभिक्रिया तापमान'),
      description: bi('Higher temperature increases the modeled competition from elimination pathways.', 'अधिक तापमान मॉडल में elimination pathways की प्रतिस्पर्धा बढ़ाता है।'),
      formatValue: (value) => `${value} K`,
    },
  ],
  presets: [
    {
      id: 'primary-sn2',
      title: bi('Primary substrate + strong nucleophile', 'Primary substrate + प्रबल nucleophile'),
      badge: bi('SN2 favored', 'SN2 अनुकूल'),
      description: bi('A less hindered carbon and strong nucleophile favor a concerted backside attack.', 'कम अवरोध वाला carbon और प्रबल nucleophile concerted backside attack को अनुकूल बनाते हैं।'),
      values: { substrateClass: 0, reagentRole: 1, temperature: 290 },
    },
    {
      id: 'tertiary-elimination',
      title: bi('Tertiary substrate + strong base', 'Tertiary substrate + प्रबल base'),
      badge: bi('E2 favored', 'E2 अनुकूल'),
      description: bi('A hindered substrate and strong base at higher temperature favor beta elimination.', 'अधिक अवरोध वाला substrate और ऊँचे तापमान पर प्रबल base beta elimination को अनुकूल बनाते हैं।'),
      values: { substrateClass: 2, reagentRole: 2, temperature: 370 },
    },
    {
      id: 'secondary-trap',
      title: bi('Secondary substrate exam trap', 'Secondary substrate परीक्षा जाल'),
      badge: bi('Compare conditions', 'स्थितियाँ तुलना करें'),
      description: bi('A secondary center can show competing pathways; justify the prediction using all three controls.', 'Secondary केंद्र पर competing pathways हो सकते हैं; तीनों controls से अनुमान उचित ठहराएँ।'),
      values: { substrateClass: 1, reagentRole: 0, temperature: 340 },
    },
  ],
  inBrief: {
    whatHappens: bi(
      'SN2 is a concerted backside substitution; SN1 proceeds through a carbocation intermediate. E2 removes a beta hydrogen as the leaving group departs in one step; E1 forms a carbocation before elimination.',
      'SN2 में backside substitution एक ही चरण में होता है; SN1 में carbocation intermediate बनता है। E2 में leaving group के जाने के साथ beta hydrogen निकलता है; E1 में elimination से पहले carbocation बनता है।'
    ),
    whyItMatters: bi(
      'Mechanism predicts rate dependence, products, and stereochemistry. Substrate structure and reagent conditions help distinguish competing pathways.',
      'Mechanism से rate dependence, products और stereochemistry का अनुमान मिलता है। Substrate संरचना और reagent conditions competing pathways अलग करने में मदद करते हैं।'
    ),
    homeostasis: bi(
      'Primary substrates usually favor SN2 with a strong nucleophile; tertiary substrates favor carbocation pathways or E2 with a strong base. Higher temperature often increases elimination competition.',
      'Strong nucleophile के साथ primary substrate सामान्यतः SN2 को अनुकूल करता है; tertiary substrate carbocation pathways या strong base के साथ E2 को। अधिक तापमान अक्सर elimination प्रतिस्पर्धा बढ़ाता है।'
    ),
    examTakeaway: bi(
      'SN2: one step, backside attack, inversion. SN1: carbocation, two steps, often racemization. E2: strong base, one step, anti-periplanar geometry. E1: carbocation intermediate and competing rearrangement risk.',
      'SN2: एक चरण, backside attack, inversion। SN1: carbocation, दो चरण, अक्सर racemization। E2: strong base, एक चरण, anti-periplanar geometry। E1: carbocation intermediate और rearrangement की संभावना।'
    ),
    keyRules: bi(
      'SN2 rate depends on substrate and nucleophile; SN1 rate depends mainly on carbocation-forming substrate. E2 needs a beta hydrogen and concerted base removal; E1 shares carbocation stability trends with SN1.',
      'SN2 rate substrate और nucleophile पर निर्भर है; SN1 rate मुख्यतः carbocation बनाने वाले substrate पर। E2 को beta hydrogen और एक-साथ base removal चाहिए; E1 में SN1 जैसे carbocation stability trends होते हैं।'
    ),
    commonMistakes: bi(
      'Do not decide from substrate class alone: reagent strength and temperature matter. SN1 does not guarantee perfectly equal racemization, and E2 requires a suitable beta hydrogen and geometry.',
      'केवल substrate class देखकर निर्णय न लें: reagent strength और तापमान भी महत्त्वपूर्ण हैं। SN1 हमेशा पूर्णतः समान racemization नहीं देता, और E2 के लिए उपयुक्त beta hydrogen तथा geometry चाहिए।'
    ),
  },
  quiz: [
    {
      question: bi('Which mechanism is a concerted backside substitution?', 'कौन-सा mechanism concerted backside substitution है?'),
      options: {
        en: ['SN2', 'SN1', 'E1', 'Free-radical substitution'],
        hi: ['SN2', 'SN1', 'E1', 'Free-radical substitution'],
      },
      correctIndex: 0,
      explanation: bi('SN2 forms the new bond as the leaving group departs in the same step, producing inversion at a stereogenic center.', 'SN2 में leaving group जाते समय उसी चरण में नया bond बनता है; stereogenic center पर inversion हो सकता है।'),
    },
    {
      question: bi('What intermediate is characteristic of SN1 and E1?', 'SN1 और E1 में कौन-सा intermediate विशिष्ट है?'),
      options: {
        en: ['Carbocation', 'Carbanion only', 'Free electron pair in solution', 'Metal hydride'],
        hi: ['Carbocation', 'केवल carbanion', 'विलयन में मुक्त electron pair', 'Metal hydride'],
      },
      correctIndex: 0,
      explanation: bi('Both pathways can form a carbocation after the leaving group departs; nucleophile capture or deprotonation then follows.', 'Leaving group के जाने के बाद दोनों pathways में carbocation बन सकता है; फिर nucleophile capture या deprotonation होता है।'),
    },
    {
      question: bi('Which condition most directly favors E2 over SN2?', 'कौन-सी स्थिति SN2 के बजाय E2 को अधिक अनुकूल करती है?'),
      options: {
        en: ['A strong base with an accessible beta hydrogen', 'A weak nucleophile at a primary center only', 'No beta hydrogen on the substrate', 'A leaving group that cannot depart'],
        hi: ['सुलभ beta hydrogen के साथ प्रबल base', 'केवल primary केंद्र पर कमजोर nucleophile', 'Substrate पर beta hydrogen न होना', 'ऐसा leaving group जो जा न सके'],
      },
      correctIndex: 0,
      explanation: bi('A strong base can remove a beta hydrogen as the leaving group departs in the concerted E2 step.', 'Concerted E2 चरण में leaving group के जाते समय प्रबल base beta hydrogen निकाल सकता है।'),
    },
  ],
  activity: {
    mode: 'practice',
    steps: {
      en: [
        'Classify the substrate as primary, secondary, or tertiary and predict steric access or carbocation stability.',
        'Choose weak reagent, strong nucleophile, or strong base; predict substitution versus elimination.',
        'Change temperature and compare the favored pathway, rate dependence, and stereochemical outcome.',
      ],
      hi: [
        'Substrate को primary, secondary या tertiary वर्गीकृत कर steric access या carbocation stability का अनुमान लगाएँ।',
        'Weak reagent, strong nucleophile या strong base चुनें; substitution और elimination का अनुमान करें।',
        'तापमान बदलकर favored pathway, rate dependence और stereochemical परिणाम तुलना करें।',
      ],
    },
    tutorHint: bi(
      'Use a consistent order: substrate structure, reagent character, temperature, then pathway and stereochemical prediction.',
      'एक क्रम अपनाएँ: substrate संरचना, reagent प्रकृति, तापमान, फिर pathway और stereochemical अनुमान।'
    ),
    challenge: bi(
      'Find one setting favoring substitution and another favoring elimination; explain why changing only the substrate may not determine the outcome.',
      'एक substitution-अनुकूल और एक elimination-अनुकूल स्थिति खोजें; समझाएँ कि केवल substrate बदलना परिणाम तय करने के लिए क्यों पर्याप्त नहीं।'
    ),
    reportSummary: bi(
      'Mechanism report: record substrate class, reagent character, temperature, modeled SN1/SN2/E1/E2 competition, favored product family, and stereochemical prediction.',
      'Mechanism रिपोर्ट: substrate class, reagent प्रकृति, तापमान, SN1/SN2/E1/E2 प्रतिस्पर्धा, favored product family और stereochemical अनुमान दर्ज करें।'
    ),
  },
  reportSummary: bi(
    'Mechanism report: record substrate class, reagent character, temperature, modeled SN1/SN2/E1/E2 competition, favored product family, and stereochemical prediction.',
    'Mechanism रिपोर्ट: substrate class, reagent प्रकृति, तापमान, SN1/SN2/E1/E2 प्रतिस्पर्धा, favored product family और stereochemical अनुमान दर्ज करें।'
  ),
};
