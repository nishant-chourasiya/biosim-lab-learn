export const DEFAULT_PARAMS = {
  recombinationFreq: 18,
  dominanceClarity: 100,
  sampleSize: 400,
};

export const CONFIG = {
  id: 'mendelian-inheritance',
  tier: 'intermediate',
  order: 6,
  iconName: 'GitFork',
  accent: 'cyan',
  category: { en: 'Genetics', hi: 'आनुवंशिकी (Genetics)' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Mendelian Inheritance & Crossing Over',
    hi: 'मेंडल की वंशागति एवं जीन विनिमय (Crossing Over)',
  },
  analogy: {
    en: 'Think of two genes on the same chromosome as two friends riding in the same train car. Unless they switch trains during a station transfer (Crossing Over in Pachytene), they always arrive together (Linkage). The farther apart they sit, the higher the chance they swap cars—approaching Mendel’s 1:1:1:1 independent assortment at 50%!',
    hi: 'एक ही गुणसूत्र पर स्थित दो जीन एक ही ट्रेन डिब्बे में बैठे दो दोस्तों जैसे हैं। जब तक वे क्रॉसिंग ओवर (Pachytene) में डिब्बा न बदलें, वे साथ ही अगली पीढ़ी में जाते हैं (सहलग्नता/Linkage)। उनके बीच दूरी बढ़ने पर 50% तक स्वतंत्र अपव्यूहन (1:1:1:1) मिलने लगता है!',
  },
  sliders: [
    {
      key: 'recombinationFreq',
      min: 0,
      max: 50,
      step: 1,
      unit: '%',
      label: { en: 'Crossing-Over Frequency (RF)', hi: 'जीन विनिमय आवृत्ति (RF %)' },
      description: {
        en: '0% = Complete Linkage; 50% = Independent Assortment (Mendel’s Dihybrid Testcross).',
        hi: '0% = पूर्ण सहलग्नता; 50% = स्वतंत्र अपव्यूहन (मेंडल का द्विसंकर परीक्षण क्रॉस)।',
      },
      formatValue: (v) => `${v}% (${v} cM)`,
    },
    {
      key: 'dominanceClarity',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Dominance Expressivity', hi: 'प्रभाविता स्पष्टता (Dominance)' },
      description: {
        en: '100% = Complete Dominance (Purple/White); <50% = Incomplete Dominance blend.',
        hi: '100% = पूर्ण प्रभाविता; <50% = अपूर्ण प्रभाविता (मिश्रित लक्षण)।',
      },
      formatValue: (v, lang) =>
        v >= 75
          ? `${v}% (${lang === 'hi' ? 'पूर्ण' : 'Complete'})`
          : `${v}% (${lang === 'hi' ? 'अपूर्ण' : 'Incomplete'})`,
    },
    {
      key: 'sampleSize',
      min: 40,
      max: 1000,
      step: 20,
      unit: 'F₂',
      label: { en: 'Progeny Sample Size (N)', hi: 'संतति नमूना आकार (N)' },
      description: {
        en: 'Number of testcross offspring observed—larger N reduces statistical noise.',
        hi: 'परीक्षण क्रॉस में संतानों की संख्या—बड़ा N सटीक अनुपात दिखाता है।',
      },
      formatValue: (v) => `N = ${v}`,
    },
  ],
  presets: [
    {
      id: 'mendel_independent',
      title: { en: 'Independent Assortment (50% RF)', hi: 'स्वतंत्र अपव्यूहन (50% RF)' },
      badge: { en: '1 : 1 : 1 : 1', hi: 'मेंडेलियन' },
      description: {
        en: 'Genes on separate chromosomes yield 50% parental & 50% recombinant progeny.',
        hi: 'अलग गुणसूत्रों पर जीन होने से 50% पैतृक व 50% पुनर्योजी संतानें मिलती हैं।',
      },
      values: { recombinationFreq: 50, dominanceClarity: 100, sampleSize: 400 },
    },
    {
      id: 'tight_linkage',
      title: { en: 'Morgan’s Tight Linkage (6% RF)', hi: 'मॉर्गन की सघन सहलग्नता (6% RF)' },
      badge: { en: '94% Parental', hi: '94% पैतृक' },
      description: {
        en: 'Genes sit just 6 cM apart on same chromosome → rare recombinants.',
        hi: 'जीन एक ही गुणसूत्र पर 6 cM दूर हैं → बहुत कम पुनर्योजी संतानें।',
      },
      values: { recombinationFreq: 6, dominanceClarity: 100, sampleSize: 600 },
    },
    {
      id: 'incomplete_dom',
      title: { en: 'Incomplete Dominance Blend', hi: 'अपूर्ण प्रभाविता (Snapdragon)' },
      badge: { en: 'Intermediate', hi: 'मिश्रित लक्षण' },
      description: {
        en: 'Heterozygotes show blended intermediate phenotype (25% Dominance clarity).',
        hi: 'विषमयुग्मजी संतानें मध्यवर्ती मिश्रित लक्षण (जैसे गुलाबी फूल) दर्शाती हैं।',
      },
      values: { recombinationFreq: 25, dominanceClarity: 25, sampleSize: 400 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'In a dihybrid testcross (AaBb × aabb), linked genes on the same chromosome mostly travel together as Parental combinations (AB, ab). Only when Chiasmata form during Pachytene of Prophase I do non-sister chromatids exchange segments to produce Recombinants (Ab, aB).',
      hi: 'द्विसंकर परीक्षण क्रॉस (AaBb × aabb) में सहलग्न जीन पैतृक संयोजन (AB, ab) के रूप में साथ चलते हैं। केवल प्रोफ़ेज़-I के पैकीटीन में क्रॉसिंग ओवर होने पर पुनर्योजी (Ab, aB) बनते हैं।',
    },
    whyItMatters: {
      en: 'Recombination Frequency (%) directly measures physical distance between genes on a chromosome (1% RF = 1 centiMorgan / map unit), enabling Alfred Sturtevant’s genetic linkage maps.',
      hi: 'पुनर्योजन आवृत्ति (%) गुणसूत्र पर दो जीनों के बीच की दूरी (1% RF = 1 सेंटीमॉर्गन) बताती है, जिससे जीन मानचित्रण संभव हुआ।',
    },
    homeostasis: {
      en: 'Even if two genes are very far apart on the same chromosome, multiple crossovers cap observed Recombination Frequency at 50%—matching Mendel’s Law of Independent Assortment.',
      hi: 'दो जीन बहुत दूर होने पर भी कई क्रॉसिंग ओवर के कारण अधिकतम प्रेक्षित पुनर्योजन आवृत्ति 50% से अधिक नहीं हो सकती।',
    },
    examTakeaway: {
      en: 'NEET Classic: Crossing over occurs between NON-SISTER chromatids of homologous chromosomes in PACHYTENE (Prophase I) catalyzed by Recombinase. Max RF = 50%. Incomplete dominance F2 ratio = 1:2:1 (both phenotype & genotype).',
      hi: 'NEET मुख्य बिंदु: क्रॉसिंग ओवर पैकीटीन में समजात गुणसूत्रों के नॉन-सिस्टर क्रोमैटिड के बीच होता है। अधिकतम RF = 50%। अपूर्ण प्रभाविता F2 अनुपात = 1:2:1।',
    },
  },
  quiz: [
    {
      question: {
        en: 'During which stage of Meiosis I does crossing over occur between non-sister chromatids?',
        hi: 'अर्धसूत्री विभाजन-I के किस चरण में नॉन-सिस्टर क्रोमैटिड के बीच जीन विनिमय (Crossing Over) होता है?',
      },
      options: {
        en: ['Zygotene', 'Pachytene', 'Metaphase I', 'Anaphase II'],
        hi: ['ज़ाइगोटीन', 'पैकीटीन (Pachytene)', 'मेटाफ़ेज़ I', 'एनाफ़ेज़ II'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Recombinase-mediated crossing over takes place during Pachytene of Prophase I after synapsis in Zygotene.',
        hi: 'रिकॉम्बिनेज एंजाइम की मदद से जीन विनिमय प्रोफ़ेज़-I की पैकीटीन अवस्था में होता है।',
      },
    },
    {
      question: {
        en: 'A dihybrid testcross produces 420 Parental and 80 Recombinant offspring (Total = 500). What is the map distance?',
        hi: 'एक द्विसंकर परीक्षण क्रॉस में 420 पैतृक व 80 पुनर्योजी संतानें (कुल 500) मिलीं। जीन दूरी क्या है?',
      },
      options: {
        en: ['8 cM', '16 cM', '42 cM', '50 cM'],
        hi: ['8 cM', '16 cM', '42 cM', '50 cM'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Recombination Frequency = (80 / 500) × 100 = 16%, which equals 16 centiMorgans (map units).',
        hi: 'पुनर्योजन आवृत्ति = (80 / 500) × 100 = 16% = 16 सेंटीमॉर्गन (cM)।',
      },
    },
    {
      question: {
        en: 'Why can observed recombination frequency between two genes NEVER exceed 50%?',
        hi: 'दो जीनों के बीच प्रेक्षित पुनर्योजन आवृत्ति कभी भी 50% से अधिक क्यों नहीं हो सकती?',
      },
      options: {
        en: [
          'Double crossovers restore parental combinations, capping recombinants at 50%',
          'DNA polymerase blocks recombination above 50%',
          'Homozygous parents always die',
          'Mitosis eliminates all chiasmata',
        ],
        hi: [
          'दोहरे क्रॉसिंग ओवर पैतृक संयोजन लौटा देते हैं, जिससे सीमा 50% रहती है',
          'DNA पॉलीमरेज इसे रोकता है',
          'समयग्मजी जनक मर जाते हैं',
          'समसूत्री विभाजन कायज़्मा नष्ट करता है',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Even-numbered crossovers between two loci restore the parental allele linkage, so the maximum recombinant fraction is 50% (independent assortment).',
        hi: 'दो बार क्रॉसिंग ओवर होने पर मूल पैतृक संयोजन वापस बन जाता है, अतः पुनर्योजी प्रतिशत अधिकतम 50% रहता है।',
      },
    },
  ],
};
