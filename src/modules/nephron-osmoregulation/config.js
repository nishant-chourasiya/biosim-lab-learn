export const DEFAULT_PARAMS = {
  afferentPressure: 100,
  adhLevel: 60,
  aldosteroneLevel: 50,
};

export const CONFIG = {
  id: 'nephron-osmoregulation',
  tier: 'advance',
  order: 15,
  iconName: 'Filter',
  accent: 'amber',
  category: { en: 'Excretory System', hi: 'उत्सर्जी उत्पाद एवं उनका निष्कासन' },
  difficulty: { en: 'Advance', hi: 'उच्च' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Nephron & Urine Osmoregulation',
    hi: 'नेफ्रॉन एवं मूत्र परासरण नियमन (Counter-Current)',
  },
  analogy: {
    en: 'A nephron works like an extreme recycling plant: first it dumps almost everything into the bin at the Glomerulus (180 L/day filtrate!), then the PCT reclaims the valuables (glucose/amino acids), the Loop of Henle makes the surrounding salt bath super concentrated (1200 mOsm/L), and ADH acts as the water-saving valve at the final Collecting Duct.',
    hi: 'नेफ्रॉन एक स्मार्ट रीसाइक्लिंग प्लांट जैसा है: पहले ग्लोमेरुलस में सारा द्रव छनता है (180 L/दिन), PCT उपयोगी ग्लूकोज़ वापस लेता है, हेनले का लूप बाहर 1200 mOsm/L खारा वातावरण बनाता है, और अंत में ADH हार्मोन संग्रह नलिका में जल बचाकर मूत्र को गाढ़ा या पतला बनाता है।',
  },
  sliders: [
    {
      key: 'afferentPressure',
      min: 50,
      max: 150,
      step: 5,
      unit: '%',
      label: { en: 'Afferent Arteriolar Pressure (GFR Drive)', hi: 'अभिवाही धमनिका दाब (GFR प्रेरणा)' },
      description: {
        en: 'Glomerular hydrostatic pressure driving Glomerular Filtration Rate (~125 mL/min normal).',
        hi: 'ग्लोमेरुलर निस्यंदन दर (सामान्य ~125 mL/min) को चलाने वाला रक्त दाब।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'adhLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'ADH (Vasopressin) Level', hi: 'ADH (वैसोप्रेसिन) स्तर' },
      description: {
        en: 'Inserts Aquaporin-2 channels in DCT/Collecting Duct to reabsorb water into hypertonic medulla.',
        hi: 'संग्रह नलिका में एक्वापोरिन-2 खोलकर जल का पुनःअवशोषण व गाढ़ा मूत्र बनाता है।',
      },
      formatValue: (v, lang) =>
        v < 10 ? `${v}% (${lang === 'hi' ? 'डायबिटीज इन्सिपिडस' : 'Diabetes Insipidus'})` : `${v}%`,
    },
    {
      key: 'aldosteroneLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Aldosterone (RAAS) Level', hi: 'एल्डोस्टेरॉन (RAAS) स्तर' },
      description: {
        en: 'Drives Na⁺ reabsorption (and K⁺ excretion) in the Distal Convoluted Tubule.',
        hi: 'दूरस्थ कुंडलित नलिका (DCT) में Na⁺ पुनःअवशोषण और K⁺ स्राव बढ़ाता है।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'normal_urine',
      title: { en: 'Normal Hydrated State', hi: 'सामान्य जलयोजित अवस्था' },
      badge: { en: 'GFR 125 • ~1.5 L/d', hi: 'सामान्य' },
      description: {
        en: 'Normal afferent pressure (100%), moderate ADH (60%) → ~700 mOsm/L urine.',
        hi: 'सामान्य दाब व मध्यम ADH (60%) → लगभग 1.5 L/दिन सामान्य मूत्र।',
      },
      values: { afferentPressure: 100, adhLevel: 60, aldosteroneLevel: 50 },
    },
    {
      id: 'dehydration',
      title: { en: 'Severe Dehydration (Max ADH)', hi: 'तीव्र निर्जलीकरण (अधिकतम ADH)' },
      badge: { en: '1200 mOsm/L', hi: 'अति-गाढ़ा मूत्र' },
      description: {
        en: 'Max ADH (100%) + high Aldosterone (90%) concentrates urine to 1200 mOsm/L (~0.5 L/d)!',
        hi: '100% ADH व उच्च एल्डोस्टेरॉन से मूत्र अत्यंत गाढ़ा (1200 mOsm/L) व कम (~0.5 L) हो जाता है।',
      },
      values: { afferentPressure: 85, adhLevel: 100, aldosteroneLevel: 90 },
    },
    {
      id: 'diabetes_insipidus',
      title: { en: 'Zero ADH (Diabetes Insipidus)', hi: 'शून्य ADH (डायबिटीज इन्सिपिडस)' },
      badge: { en: 'Polyuria ~14 L/d', hi: 'अत्यधिक तनु मूत्र' },
      description: {
        en: '0% ADH closes Collecting Duct aquaporins → massive dilute urine (~90 mOsm/L)!',
        hi: '0% ADH से संग्रह नलिका जल नहीं सोख पाती—भारी मात्रा में पतला मूत्र निकलता है!',
      },
      values: { afferentPressure: 105, adhLevel: 0, aldosteroneLevel: 40 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Blood pressure in the Glomerulus filters plasma (180 L/day, GFR ~125 mL/min) into Bowman’s capsule. PCT reabsorbs 70–80% of electrolytes and 100% of glucose. The Counter-Current Multiplier (Loop of Henle + Vasa Recta) builds a 300→1200 mOsm/L medullary gradient, allowing ADH in the Collecting Duct to draw water out.',
      hi: 'ग्लोमेरुलस में उच्च दाब से प्रतिदिन ~180 L निस्यंदन (GFR 125 mL/min) होता है। PCT 100% ग्लूकोज़ सोख लेता है। हेनले का लूप और वासा रेक्टा प्रतिधारा तंत्र (Counter-Current) द्वारा 300→1200 mOsm/L प्रवणता बनाते हैं, जिससे ADH की उपस्थिति में संग्रह नलिका जल बचाती है।',
    },
    whyItMatters: {
      en: '99% of filtered water is reclaimed! Failure of ADH causes Diabetes Insipidus (extreme thirst + dilute polyuria), while low blood pressure activates JG cells → Renin-Angiotensin-Aldosterone (RAAS) to restore GFR and Na⁺.',
      hi: 'छने हुए 99% जल का पुनःअवशोषण होता है। ADH की कमी से डायबिटीज इन्सिपिडस (अत्यधिक पतला मूत्र) होता है, जबकि कम रक्तदाब RAAS तंत्र सक्रिय कर GFR बचाता है।',
    },
    homeostasis: {
      en: 'Myogenic autoregulation + Tubuloglomerular Feedback (Macula Densa) keep GFR remarkably steady across BP 80–180 mmHg, while ANF (Atrial Natriuretic Factor) opposes RAAS when blood volume is too high.',
      hi: 'मैकुला डेंसा (JGA) रक्तदाब बदलने पर भी GFR को स्थिर रखती है, और ANF अधिक रक्त आयतन होने पर RAAS के विपरीत काम करता है।',
    },
    examTakeaway: {
      en: 'NEET Classic: Normal GFR = 125 mL/min (180 L/day). Descending limb of Loop of Henle is permeable to WATER (impermeable to electrolytes); Ascending limb is impermeable to WATER (transports NaCl). Max medullary osmolarity = 1200 mOsm/L.',
      hi: 'NEET मुख्य बिंदु: सामान्य GFR = 125 mL/min। हेनले लूप की अवरोही भुजा जल के लिए पारगम्य है; आरोही भुजा जल के लिए अपारगम्य (केवल NaCl बाहर)। अधिकतम परासरण = 1200 mOsm/L।',
    },
  },
  quiz: [
    {
      question: {
        en: 'Which segment of the nephron is permeable to WATER but nearly impermeable to electrolytes?',
        hi: 'नेफ्रॉन का कौन-सा भाग जल के लिए पारगम्य लेकिन विद्युत-अपघट्यों (NaCl) के लिए अपारगम्य होता है?',
      },
      options: {
        en: [
          'Ascending limb of Loop of Henle',
          'Descending limb of Loop of Henle',
          'Glomerular basement membrane only',
          'Distal Convoluted Tubule without ADH',
        ],
        hi: [
          'हेनले लूप की आरोही भुजा',
          'हेनले लूप की अवरोही (Descending) भुजा',
          'केवल ग्लोमेरुलर झिल्ली',
          'ADH रहित DCT',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'The descending limb of Loop of Henle freely lets water exit into the hypertonic medulla, concentrating the filtrate up to 1200 mOsm/L at the hairpin bend.',
        hi: 'अवरोही भुजा जल को बाहर जाने देती है जिससे निस्यंद हेनले लूप के मोड़ तक 1200 mOsm/L तक गाढ़ा हो जाता है।',
      },
    },
    {
      question: {
        en: 'Lack of ADH (Vasopressin) leads to Diabetes Insipidus, characterized by:',
        hi: 'ADH (वैसोप्रेसिन) की कमी से डायबिटीज इन्सिपिडस होता है, जिसकी मुख्य पहचान है:',
      },
      options: {
        en: [
          'Small volume of 1200 mOsm/L dark urine',
          'Large volumes of very dilute urine (~90–150 mOsm/L) without glucose',
          'Massive glucose excretion in urine',
          'Zero Glomerular Filtration Rate',
        ],
        hi: [
          'कम मात्रा में 1200 mOsm/L गाढ़ा मूत्र',
          'बिना ग्लूकोज़ के अत्यधिक मात्रा में तनु (Dilute) मूत्र',
          'मूत्र में भारी मात्रा में ग्लूकोज़ निकलना',
          'शून्य GFR',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Without ADH, Aquaporin-2 channels stay absent in the Collecting Duct, preventing facultative water reabsorption and causing dilute polyuria.',
        hi: 'ADH के बिना संग्रह नलिका में जल का अवशोषण नहीं हो पाता, जिससे बड़ी मात्रा में पतला मूत्र निकलता है।',
      },
    },
    {
      question: {
        en: 'What is the approximate normal Glomerular Filtration Rate (GFR) in a healthy adult human?',
        hi: 'एक स्वस्थ वयस्क मानव में सामान्य ग्लोमेरुलर निस्यंदन दर (GFR) लगभग कितनी होती है?',
      },
      options: {
        en: ['12.5 mL/min', '125 mL/min (~180 L/day)', '1.5 L/min', '500 mL/min'],
        hi: ['12.5 mL/min', '125 mL/min (~180 L/दिन)', '1.5 L/min', '500 mL/min'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Both kidneys filter ~125 mL/min (180 liters/day), of which ~99% is reabsorbed to excrete ~1.5 L/day of urine.',
        hi: 'दोनों वृक्क मिलकर ~125 mL/min (180 लीटर/दिन) छानते हैं, जिसमें से 99% पुनः अवशोषित हो जाता है।',
      },
    },
  ],
};
