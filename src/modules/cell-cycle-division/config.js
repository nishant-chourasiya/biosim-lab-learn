export const DEFAULT_PARAMS = {
  growthRate: 80,
  checkpointStringency: 75,
  spindleIntegrity: 90,
};

export const CONFIG = {
  id: 'cell-cycle-division',
  tier: 'basic',
  order: 3,
  iconName: 'Orbit',
  accent: 'cyan',
  category: { en: 'Cell Division', hi: 'कोशिका चक्र एवं विभाजन' },
  difficulty: { en: 'Basic', hi: 'बुनियादी' },
  readTime: { en: '~5 mins', hi: '~5 मिनट' },
  title: {
    en: 'Cell Cycle & Division Checkpoints',
    hi: 'कोशिका चक्र और विभाजन जाँच बिंदु (Checkpoints)',
  },
  analogy: {
    en: 'Cell division is like a car factory assembly line with strict quality-control inspectors at three gates (G1, G2, and M-spindle). Before copying blueprints (S phase) or splitting chromosomes (M phase), inspectors pause damaged cars—if inspectors go blind (mutated p53), defective cells multiply unchecked.',
    hi: 'कोशिका विभाजन एक कार फैक्ट्री की असेंबली लाइन जैसा है जहाँ G1, G2 और M गेट पर सख्त गुणवत्ता निरीक्षक (Checkpoints) खड़े हैं। DNA कॉपी करने या गुणसूत्र बाँटने से पहले वे क्षति की जाँच करते हैं—यदि निरीक्षक (जैसे p53) निष्क्रिय हो जाएँ, तो दोषपूर्ण कोशिकाएँ अनियंत्रित बढ़कर कैंसर बना सकती हैं।',
  },
  sliders: [
    {
      key: 'growthRate',
      min: 20,
      max: 150,
      step: 5,
      unit: '%',
      label: { en: 'Cell Growth Rate (CDK/Cyclin)', hi: 'कोशिका वृद्धि दर (CDK/Cyclin)' },
      description: {
        en: 'Mitogenic drive pushing progression through G1 → S → G2 → M phases.',
        hi: 'G1 → S → G2 → M चरणों को आगे बढ़ाने वाला साइक्लिन-CDK संकेत।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'checkpointStringency',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Checkpoint Stringency (p53/MAD)', hi: 'जाँच बिंदु कठोरता (p53/MAD)' },
      description: {
        en: 'Strictness of G1/G2 DNA check and M-phase spindle attachment inspection.',
        hi: 'DNA क्षति और स्पिंडल जुड़ाव की जाँच करने वाले चेकपॉइंट की सख्ती।',
      },
      formatValue: (v, lang) =>
        v < 30
          ? `${v}% (${lang === 'hi' ? 'निष्क्रिय/कमज़ोर' : 'Weak/Mutant'})`
          : `${v}%`,
    },
    {
      key: 'spindleIntegrity',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Spindle Fiber Integrity', hi: 'तर्क तंतु (Spindle) अखंडता' },
      description: {
        en: 'Microtubule kinetochore attachment strength needed for equal chromatid separation.',
        hi: 'मेटाफ़ेज़ में गुणसूत्रों को बराबर बाँटने के लिए सूक्ष्मनलिकाओं की मजबूती।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'healthy',
      title: { en: 'Healthy Mitosis', hi: 'स्वस्थ समसूत्री विभाजन' },
      badge: { en: '2C → 4C → 2C', hi: 'सामान्य' },
      description: {
        en: 'Intact checkpoints (75%) and strong spindle (90%) yield faithful daughter cells.',
        hi: 'मज़बूत जाँच बिंदु (75%) व स्पिंडल (90%) से सटीक पुत्री कोशिकाएँ बनती हैं।',
      },
      values: { growthRate: 80, checkpointStringency: 75, spindleIntegrity: 90 },
    },
    {
      id: 'arrest',
      title: { en: 'M-Checkpoint Arrest (Colchicine)', hi: 'M-चेकपॉइंट अवरोध (रुकना)' },
      badge: { en: 'Cycle Halted', hi: 'विभाजन रुका' },
      description: {
        en: 'Damaged spindle (30%) triggers strict M-checkpoint (90%) arrest at Metaphase.',
        hi: 'क्षतिग्रस्त स्पिंडल (30%) पर सख्त चेकपॉइंट (90%) कोशिका को मेटाफ़ेज़ में रोक देता है।',
      },
      values: { growthRate: 85, checkpointStringency: 90, spindleIntegrity: 30 },
    },
    {
      id: 'cancer',
      title: { en: 'Checkpoint Failure (Aneuploidy)', hi: 'चेकपॉइंट विफलता (कैंसर जोखिम)' },
      badge: { en: 'High Risk', hi: 'असमान विभाजन' },
      description: {
        en: 'Mutant weak checkpoint (10%) + broken spindle (35%) + high drive (140%) → unequal DNA!',
        hi: 'कमज़ोर जाँच (10%) + टूटा स्पिंडल (35%) + तेज़ वृद्धि से असमान गुणसूत्र विभाजन होता है।',
      },
      values: { growthRate: 140, checkpointStringency: 10, spindleIntegrity: 35 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Interphase prepares the cell across G1 (growth, 2C DNA), S (DNA replication, 2C→4C), and G2 (protein synthesis, 4C). M-phase then divides chromosomes via Prophase, Metaphase (equator alignment), Anaphase (sister chromatids separate), and Telophase/Cytokinesis (back to 2C).',
      hi: 'इंटरफ़ेज़ में G1 (वृद्धि, 2C DNA), S (DNA प्रतिकृति, 2C→4C) और G2 (तैयारी, 4C) होते हैं। फिर M-चरण में प्रोफ़ेज़, मेटाफ़ेज़, एनाफ़ेज़ (सिस्टर क्रोमैटिड का अलग होना) और टेलोफ़ेज़ द्वारा पुनः 2C कोशिकाएँ बनती हैं।',
    },
    whyItMatters: {
      en: 'Checkpoints prevent damaged DNA or unattached chromosomes from passing to daughter cells. Loss of p53 (G1/S guardian) or Spindle Assembly Checkpoint proteins causes genomic instability and tumors.',
      hi: 'चेकपॉइंट्स क्षतिग्रस्त DNA को अगली पीढ़ी में जाने से रोकते हैं। p53 जैसे जीन में उत्परिवर्तन से अनियंत्रित कोशिका विभाजन (कैंसर) होता है।',
    },
    homeostasis: {
      en: 'Cells that fail checkpoints pause for repair; if damage is irreparable, p53 triggers Apoptosis (programmed cell death) rather than allowing aneuploid division.',
      hi: 'जाँच में विफल कोशिकाएँ मरम्मत के लिए रुकती हैं; मरम्मत असंभव होने पर p53 एपोप्टोसिस (कोशिका मृत्यु) कराकर शरीर की रक्षा करता है।',
    },
    examTakeaway: {
      en: 'NEET Classic: DNA doubles (2C → 4C) in S-phase, while chromosome number (2n) stays CONSTANT! Centromeres split in Anaphase; Colchicine arrests cells at Metaphase by inhibiting spindle microtubules.',
      hi: 'NEET मुख्य बिंदु: S-चरण में DNA मात्रा दोगुनी (2C → 4C) होती है, पर गुणसूत्र संख्या (2n) समान रहती है! एनाफ़ेज़ में सेंट्रोमीयर टूटते हैं; कोल्चिसिन मेटाफ़ेज़ में रोकता है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'If a diploid cell has 2n = 16 chromosomes and 2C DNA in G1, what are the chromosome number and DNA content at G2?',
        hi: 'यदि G1 चरण में एक द्विगुणित कोशिका में 2n = 16 गुणसूत्र और 2C DNA है, तो G2 चरण में क्या होगा?',
      },
      options: {
        en: [
          '32 chromosomes, 4C DNA',
          '16 chromosomes, 4C DNA',
          '16 chromosomes, 2C DNA',
          '8 chromosomes, 4C DNA',
        ],
        hi: [
          '32 गुणसूत्र, 4C DNA',
          '16 गुणसूत्र, 4C DNA',
          '16 गुणसूत्र, 2C DNA',
          '8 गुणसूत्र, 4C DNA',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'During S-phase, DNA replicates (2C → 4C), creating sister chromatids joined at the same centromere—so chromosome count remains 2n = 16 until Anaphase.',
        hi: 'S-चरण में DNA दोगुना (2C → 4C) होता है, पर सेंट्रोमीयर साझा होने से गुणसूत्रों की संख्या 16 ही रहती है।',
      },
    },
    {
      question: {
        en: 'Which checkpoint specifically verifies that every chromosome kinetochore is attached to spindle fibers before Anaphase?',
        hi: 'एनाफ़ेज़ से पहले कौन-सा जाँच बिंदु सुनिश्चित करता है कि हर गुणसूत्र स्पिंडल तंतुओं से जुड़ा है?',
      },
      options: {
        en: [
          'G1 Restriction Checkpoint',
          'S-phase Helicase Checkpoint',
          'M-phase (Spindle Assembly) Checkpoint',
          'G0 Quiescence Gate',
        ],
        hi: [
          'G1 रेस्ट्रिक्शन चेकपॉइंट',
          'S-चरण हेलिकेज चेकपॉइंट',
          'M-चरण (स्पिंडल असेंबली) चेकपॉइंट',
          'G0 विश्राम गेट',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'The M-phase (Spindle) Checkpoint halts transition from Metaphase to Anaphase if any kinetochore lacks proper bipolar spindle attachment.',
        hi: 'M-चरण चेकपॉइंट मेटाफ़ेज़ से एनाफ़ेज़ में प्रवेश को रोकता है जब तक सभी गुणसूत्र स्पिंडल से सही न जुड़ जाएँ।',
      },
    },
    {
      question: {
        en: 'What happens when checkpoints are mutated/weak AND spindle integrity is low?',
        hi: 'जब जाँच बिंदु कमज़ोर/उत्परिवर्तित हों और स्पिंडल अखंडता भी कम हो, तो क्या परिणाम होता है?',
      },
      options: {
        en: [
          'Perfectly identical 2C daughter cells',
          'Cell enters safe G0 rest forever',
          'Aneuploidy (unequal chromosome segregation) & tumor risk',
          'DNA stays permanently at 1C',
        ],
        hi: [
          'पूरी तरह समान 2C पुत्री कोशिकाएँ बनती हैं',
          'कोशिका सुरक्षित G0 विश्राम में चली जाती है',
          'एन्यूप्लॉइडी (असमान गुणसूत्र बँटवारा) व कैंसर का जोखिम',
          'DNA स्थायी रूप से 1C रह जाता है',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'Without a functional checkpoint to arrest defective mitosis, chromatids segregate unevenly, generating aneuploid daughter cells.',
        hi: 'त्रुटिपूर्ण विभाजन को रोकने वाला चेकपॉइंट न होने पर गुणसूत्र असमान रूप से बँट जाते हैं (Aneuploidy)।',
      },
    },
  ],
};
