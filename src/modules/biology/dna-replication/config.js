export const DEFAULT_PARAMS = {
  helicaseSpeed: 65,
  polymeraseRate: 70,
  ligaseRate: 75,
};

export const CONFIG = {
  id: 'dna-replication',
  tier: 'intermediate',
  order: 7,
  iconName: 'Dna',
  accent: 'cyan',
  category: { en: 'Molecular Biology', hi: 'आणविक जीव विज्ञान' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'DNA Replication & Okazaki Fragments',
    hi: 'DNA प्रतिकृति (Replication) और ओकाज़ाकी खंड',
  },
  analogy: {
    en: 'Unzipping a jacket while paving two one-way roads in opposite directions: Helicase pulls the zipper open, the Leading Strand paver drives smoothly forward in one piece, while the Lagging Strand paver has to lay short backward strips (Okazaki fragments) that DNA Ligase welds together into a seamless highway.',
    hi: 'DNA प्रतिकृति एक ज़िप खोलते हुए विपरीत दिशाओं में दो एक-तरफ़ा सड़कें बनाने जैसी है। हेलिकेज ज़िप खोलता है; लीडिंग रज्जु पर पॉलीमरेज लगातार सड़क बिछाता है, जबकि लैगिंग रज्जु पर उसे पीछे मुड़कर छोटे-छोटे टुकड़े (ओकाज़ाकी खंड) बनाने पड़ते हैं, जिन्हें DNA लाइगेज जोड़कर पूरा करता है।',
  },
  sliders: [
    {
      key: 'helicaseSpeed',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Helicase Unwinding Speed', hi: 'हेलिकेज खुलने की गति' },
      description: {
        en: 'Breaks hydrogen bonds between complementary bases to advance the replication fork.',
        hi: 'पूरक क्षारों के बीच हाइड्रोजन बंध तोड़कर प्रतिकृति द्विशाख (Fork) को आगे बढ़ाता है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'polymeraseRate',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'DNA Polymerase III Rate', hi: 'DNA पॉलीमरेज III गति' },
      description: {
        en: 'Synthesizes new DNA strictly in the 5′ → 3′ direction on both strands.',
        hi: 'दोनों रज्जुओं पर केवल 5′ → 3′ दिशा में नया DNA संश्लेषित करता है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'ligaseRate',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'DNA Ligase Joining Rate', hi: 'DNA लाइगेज जोड़ने की दर' },
      description: {
        en: 'Forms phosphodiester bonds sealing nicks between lagging-strand Okazaki fragments.',
        hi: 'लैगिंग रज्जु के ओकाज़ाकी खंडों के बीच फॉस्फोडाइएस्टर बंध बनाकर उन्हें जोड़ता है।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'balanced_fork',
      title: { en: 'Coordinated Replisome', hi: 'संतुलित प्रतिकृति द्विशाख' },
      badge: { en: 'Zero Nicks', hi: 'त्रुटिहीन' },
      description: {
        en: 'Helicase (65%), Pol III (70%), and Ligase (75%) stay tightly synchronized.',
        hi: 'हेलिकेज, पॉलीमरेज और लाइगेज पूर्ण तालमेल से कार्य करते हैं।',
      },
      values: { helicaseSpeed: 65, polymeraseRate: 70, ligaseRate: 75 },
    },
    {
      id: 'ligase_def',
      title: { en: 'DNA Ligase Deficiency', hi: 'DNA लाइगेज की कमी' },
      badge: { en: 'Unsealed Fragments', hi: 'अधूरे खंड' },
      description: {
        en: 'Low Ligase (15%) leaves lagging-strand Okazaki fragments fragmented with nicks.',
        hi: 'कम लाइगेज (15%) से लैगिंग रज्जु पर ओकाज़ाकी खंड जुड़े बिना टूटे रह जाते हैं।',
      },
      values: { helicaseSpeed: 70, polymeraseRate: 85, ligaseRate: 15 },
    },
    {
      id: 'fork_stress',
      title: { en: 'Helicase-Polymerase Uncoupling', hi: 'हेलिकेज-पॉलीमरेज असंतुलन' },
      badge: { en: 'ssDNA Fragility', hi: 'तनाव जोखिम' },
      description: {
        en: 'Fast Helicase (95%) outpaces slow Pol III (30%), exposing fragile single-stranded DNA.',
        hi: 'तेज़ हेलिकेज (95%) धीमे पॉलीमरेज (30%) से आगे निकलकर एकल-रज्जु DNA को असुरक्षित छोड़ता है।',
      },
      values: { helicaseSpeed: 95, polymeraseRate: 30, ligaseRate: 60 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Helicase unzips the double helix while Topoisomerase relieves supercoiling. Primase lays short RNA primers, and DNA Polymerase III extends new DNA strictly 5′→3′: continuously on the Leading Strand and discontinuously as Okazaki fragments on the Lagging Strand. DNA Pol I replaces RNA primers and DNA Ligase seals the nicks.',
      hi: 'हेलिकेज द्विकुंडलिनी को खोलता है और टोपोआइसोमेरेज तनाव कम करता है। प्राइमेज RNA प्राइमर बनाता है तथा DNA पॉलीमरेज III केवल 5′→3′ दिशा में निर्माण करता है—लीडिंग पर लगातार व लैगिंग पर ओकाज़ाकी खंडों में। अंत में DNA लाइगेज उन्हें जोड़ता है।',
    },
    whyItMatters: {
      en: 'Semiconservative replication (proven by Meselson & Stahl) ensures every daughter cell receives one original parental strand and one newly synthesized strand with ~10⁻⁹ error rate.',
      hi: 'अर्ध-संरक्षी प्रतिकृति (मेसेलसन व स्टाल द्वारा सिद्ध) सुनिश्चित करती है कि प्रत्येक पुत्री कोशिका को एक पैतृक और एक नया रज्जु मिले।',
    },
    homeostasis: {
      en: 'Proofreading 3′→5′ exonuclease activity of DNA Polymerase III plus SSB proteins protecting exposed ssDNA prevent double-strand breaks during replication stress.',
      hi: 'DNA पॉलीमरेज की 3′→5′ प्रूफरीडिंग क्षमता और SSB प्रोटीन प्रतिकृति तनाव के दौरान उत्परिवर्तन व टूट-फूट से बचाते हैं।',
    },
    examTakeaway: {
      en: 'NEET Classic: DNA synthesis is ALWAYS 5′ → 3′. Leading strand uses 3′→5′ template (continuous); Lagging strand uses 5′→3′ template (discontinuous Okazaki fragments). Enzyme that joins Okazaki fragments = DNA Ligase.',
      hi: 'NEET मुख्य बिंदु: DNA संश्लेषण हमेशा 5′ → 3′ होता है। लीडिंग (सतत) और लैगिंग (असतत ओकाज़ाकी खंड)। खंडों को जोड़ने वाला एंजाइम = DNA लाइगेज।',
    },
  },
  quiz: [
    {
      question: {
        en: 'Why must the lagging strand be synthesized discontinuously as Okazaki fragments?',
        hi: 'लैगिंग रज्जु का संश्लेषण ओकाज़ाकी खंडों के रूप में असतत क्यों होता है?',
      },
      options: {
        en: [
          'Helicase only unwinds one strand at a time',
          'DNA Polymerase III can only add nucleotides in the 5′ → 3′ direction',
          'DNA Ligase prevents continuous synthesis',
          'RNA primers cannot bind to the leading strand',
        ],
        hi: [
          'हेलिकेज एक समय में एक ही रज्जु खोलता है',
          'DNA पॉलीमरेज III केवल 5′ → 3′ दिशा में न्यूक्लियोटाइड जोड़ सकता है',
          'DNA लाइगेज सतत संश्लेषण रोकता है',
          'RNA प्राइमर लीडिंग रज्जु से नहीं जुड़ सकते',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Because the two DNA strands are antiparallel and DNA Pol III only synthesizes 5′→3′, the strand opposite the fork direction must be copied in short backward segments.',
        hi: 'दोनों रज्जु प्रति-समानांतर (antiparallel) होते हैं और DNA पॉलीमरेज केवल 5′→3′ दिशा में काम करता है।',
      },
    },
    {
      question: {
        en: 'Which enzyme seals the phosphodiester nick between adjacent Okazaki fragments after RNA primers are replaced?',
        hi: 'RNA प्राइमर हटने के बाद आसन्न ओकाज़ाकी खंडों के बीच के अंतराल को कौन-सा एंजाइम जोड़ता है?',
      },
      options: {
        en: ['DNA Helicase', 'RNA Primase', 'DNA Ligase', 'Topoisomerase'],
        hi: ['DNA हेलिकेज', 'RNA प्राइमेज', 'DNA लाइगेज', 'टोपोआइसोमेरेज'],
      },
      correctIndex: 2,
      explanation: {
        en: 'DNA Ligase catalyzes phosphodiester bond formation between the 3′-OH and 5′-phosphate ends of adjacent Okazaki fragments.',
        hi: 'DNA लाइगेज फॉस्फोडाइएस्टर बंध बनाकर ओकाज़ाकी खंडों को एक अखंड रज्जु में जोड़ता है।',
      },
    },
    {
      question: {
        en: 'Meselson and Stahl used ¹⁵N / ¹⁴N isotopes in E. coli to prove that DNA replication is:',
        hi: 'मेसेलसन और स्टाल ने E. coli में ¹⁵N / ¹⁴N समस्थानिकों से सिद्ध किया कि DNA प्रतिकृति है:',
      },
      options: {
        en: ['Conservative', 'Dispersive', 'Semiconservative', 'Reverse transcribed'],
        hi: ['संरक्षी (Conservative)', 'विकीर्ण (Dispersive)', 'अर्ध-संरक्षी (Semiconservative)', 'रिवर्स ट्रांसक्रिप्शन'],
      },
      correctIndex: 2,
      explanation: {
        en: 'After one generation in ¹⁴N, all DNA had intermediate ¹⁵N-¹⁴N hybrid density, proving each daughter duplex retains one parental strand.',
        hi: 'पहली पीढ़ी में सभी DNA संकर (¹⁵N-¹⁴N) घनत्व के मिले, जिससे अर्ध-संरक्षी प्रकृति सिद्ध हुई।',
      },
    },
  ],
};
