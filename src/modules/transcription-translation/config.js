export const DEFAULT_PARAMS = {
  transcriptionRate: 70,
  ribosomeSpeed: 65,
  stopCodonTrigger: 0,
};

export const CONFIG = {
  id: 'transcription-translation',
  tier: 'intermediate',
  order: 8,
  iconName: 'FileCode2',
  accent: 'emerald',
  category: { en: 'Molecular Biology', hi: 'आणविक जीव विज्ञान' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Transcription & Translation (Central Dogma)',
    hi: 'अनुलेखन एवं अनुवाद (Central Dogma)',
  },
  analogy: {
    en: 'Inside a master bakery, the priceless recipe book (DNA) never leaves the vault (Nucleus). A chef makes a working photocopy (mRNA = Transcription) and carries it to the kitchen assembly counter (Ribosome = Translation), where tRNA couriers drop off ingredients three letters at a time (Codons)—unless a typo prints "STOP!" halfway down the page.',
    hi: 'एक बेकरी में मुख्य रेसिपी पुस्तक (DNA) तिजोरी (केंद्रक) से बाहर नहीं जाती। रसोइया उसकी फोटोकॉपी (mRNA = अनुलेखन) बनाकर किचन काउंटर (राइबोसोम = अनुवाद) पर लाता है, जहाँ tRNA तीन अक्षरों (कोडॉन) के अनुसार अमीनो अम्ल लाते हैं—यदि बीच में गलत "STOP" छप जाए, तो प्रोटीन अधूरा रह जाता है।',
  },
  sliders: [
    {
      key: 'transcriptionRate',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'RNA Polymerase Transcription Rate', hi: 'RNA पॉलीमरेज अनुलेखन गति' },
      description: {
        en: 'Speed of synthesizing complementary mRNA (5′ → 3′) from the DNA template.',
        hi: 'DNA टेम्पलेट से पूरक mRNA (5′ → 3′) बनने की गति।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'ribosomeSpeed',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Ribosome Translation Speed', hi: 'राइबोसोम अनुवाद गति' },
      description: {
        en: 'Rate at which 70S/80S ribosomes decode mRNA codons into peptide bonds.',
        hi: 'राइबोसोम द्वारा mRNA कोडॉन पढ़कर पेप्टाइड बंध बनाने की दर।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'stopCodonTrigger',
      min: 0,
      max: 2,
      step: 1,
      unit: '',
      label: { en: 'Mutation / Stop Codon State', hi: 'उत्परिवर्तन / स्टॉप कोडॉन स्थिति' },
      description: {
        en: '0 = Normal full protein, 1 = Early Nonsense Stop (UAG), 2 = Silent Missense.',
        hi: '0 = सामान्य पूर्ण प्रोटीन, 1 = अकाल नॉनसेंस स्टॉप (UAG), 2 = सिनोनिमस/सामान्य।',
      },
      formatValue: (v, lang) => {
        if (v === 1) return lang === 'hi' ? 'UAG अकाल स्टॉप!' : 'Early UAG Stop!';
        if (v === 2) return lang === 'hi' ? 'सिनोनिमस (Wobble)' : 'Silent Wobble';
        return lang === 'hi' ? 'सामान्य (Normal)' : 'Normal';
      },
    },
  ],
  presets: [
    {
      id: 'normal_dogma',
      title: { en: 'Active Protein Synthesis', hi: 'सक्रिय प्रोटीन संश्लेषण' },
      badge: { en: 'Full Length', hi: 'पूर्ण प्रोटीन' },
      description: {
        en: 'Strong transcription (75%) and translation (70%) assemble full 9-aa functional polypeptide.',
        hi: 'उच्च अनुलेखन व अनुवाद से पूर्ण कार्यात्मक पॉलीपेप्टाइड श्रृंखला बनती है।',
      },
      values: { transcriptionRate: 75, ribosomeSpeed: 70, stopCodonTrigger: 0 },
    },
    {
      id: 'nonsense',
      title: { en: 'Nonsense Stop Mutation (UAG)', hi: 'नॉनसेंस स्टॉप उत्परिवर्तन (UAG)' },
      badge: { en: 'Truncated!', hi: 'अधूरा प्रोटीन!' },
      description: {
        en: 'Point mutation creates premature UAG stop codon at position 4 → non-functional fragment.',
        hi: 'चौथे कोडॉन पर UAG स्टॉप आने से प्रोटीन निर्माण बीच में ही रुक जाता है।',
      },
      values: { transcriptionRate: 70, ribosomeSpeed: 65, stopCodonTrigger: 1 },
    },
    {
      id: 'wobble',
      title: { en: 'Degeneracy / Wobble Silent Shift', hi: 'कोडॉन अपभ्रष्टता (Silent Wobble)' },
      badge: { en: '100% Functional', hi: 'सुरक्षित' },
      description: {
        en: '3rd-base wobble change still codes the same amino acid → full functional yield.',
        hi: 'तीसरे क्षार में बदलाव के बावजूद वही अमीनो अम्ल जुड़ता है—प्रोटीन पूरी तरह सुरक्षित।',
      },
      values: { transcriptionRate: 85, ribosomeSpeed: 80, stopCodonTrigger: 2 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'In Transcription, RNA Polymerase reads the DNA 3′→5′ template strand to build a 5′→3′ mRNA transcript (replacing T with U). In Translation, the ribosome starts at AUG (Methionine), pairs tRNA anticodons inside P/A sites, and forms peptide bonds until a Stop Codon (UAA, UAG, UGA) triggers release factor disassembly.',
      hi: 'अनुलेखन में RNA पॉलीमरेज DNA टेम्पलेट से 5′→3′ mRNA बनाता है (T की जगह U)। अनुवाद में राइबोसोम AUG से शुरू होकर tRNA की मदद से पेप्टाइड बंध बनाता है जब तक UAA/UAG/UGA स्टॉप कोडॉन न आ जाए।',
    },
    whyItMatters: {
      en: 'A single base substitution creating a premature Stop Codon (Nonsense mutation) truncates vital enzymes or channels (e.g., β-thalassemia, Duchenne MD), whereas wobble degeneracy buffers silent mutations.',
      hi: 'एक क्षार बदलने से समय से पहले स्टॉप कोडॉन (Nonsense mutation) आ जाए तो गंभीर रोग होते हैं, जबकि आनुवंशिक कूट की अपभ्रष्टता कई उत्परिवर्तनों से बचाती है।',
    },
    homeostasis: {
      en: 'Because multiple ribosomes (Polysomes) translate one mRNA simultaneously and mRNA half-life is tightly regulated, cells rapidly scale protein levels without altering permanent DNA.',
      hi: 'एक ही mRNA पर कई राइबोसोम (पॉलीसोम) एक साथ प्रोटीन बनाते हैं, जिससे कोशिका DNA बदले बिना आवश्यकतानुसार प्रोटीन मात्रा नियंत्रित करती है।',
    },
    examTakeaway: {
      en: 'NEET Must-Know: Start codon = AUG (codes Methionine / fMet in prokaryotes). Stop codons (no tRNA!) = UAA, UAG, UGA. Peptide bond catalysis = 23S rRNA (Ribozyme / Peptidyl transferase).',
      hi: 'NEET मुख्य बिंदु: प्रारंभिक कोडॉन = AUG (मेथियोनीन)। स्टॉप कोडॉन = UAA, UAG, UGA। पेप्टाइड बंध बनाने वाला राइबोज़ाइम = 23S rRNA (पेप्टिडिल ट्रांसफरेज)।',
    },
  },
  quiz: [
    {
      question: {
        en: 'If a DNA template strand reads 3′-TAC GGC ATT-5′, what will be the synthesized mRNA sequence?',
        hi: 'यदि DNA टेम्पलेट रज्जु 3′-TAC GGC ATT-5′ है, तो बनने वाला mRNA अनुक्रम क्या होगा?',
      },
      options: {
        en: [
          '5′-AUG CCG UAA-3′',
          '5′-ATG CCG TAA-3′',
          '3′-AUG CCG UAA-5′',
          '5′-UAC GGC AUU-3′',
        ],
        hi: [
          '5′-AUG CCG UAA-3′',
          '5′-ATG CCG TAA-3′',
          '3′-AUG CCG UAA-5′',
          '5′-UAC GGC AUU-3′',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'RNA Polymerase builds 5′→3′ complementary to 3′→5′ DNA, pairing A→U, T→A, G→C, C→G: 5′-AUG CCG UAA-3′.',
        hi: 'DNA के A के सामने U और T के सामने A आता है तथा संश्लेषण 5′→3′ होता है: 5′-AUG CCG UAA-3′।',
      },
    },
    {
      question: {
        en: 'Which three codons act as Stop (Nonsense) codons with NO complementary tRNA?',
        hi: 'कौन-से तीन कोडॉन स्टॉप कोडॉन के रूप में कार्य करते हैं जिनका कोई tRNA नहीं होता?',
      },
      options: {
        en: [
          'AUG, GUG, UGG',
          'UAA, UAG, UGA',
          'UUU, CCC, GGG',
          'CAU, GAU, AAU',
        ],
        hi: [
          'AUG, GUG, UGG',
          'UAA, UAG, UGA',
          'UUU, CCC, GGG',
          'CAU, GAU, AAU',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'UAA (Ochre), UAG (Amber), and UGA (Opal) are recognized by Release Factors to terminate translation.',
        hi: 'UAA, UAG और UGA समापन कोडॉन हैं जिन्हें रिलीज फैक्टर पहचानकर अनुवाद रोकते हैं।',
      },
    },
    {
      question: {
        en: 'Which catalytic molecule forms the peptide bond between amino acids inside the ribosome?',
        hi: 'राइबोसोम के अंदर अमीनो अम्लों के बीच पेप्टाइड बंध बनाने वाला उत्प्रेरक कौन है?',
      },
      options: {
        en: [
          '23S rRNA (a ribozyme)',
          'DNA Polymerase I',
          'RNA Primase',
          'Helicase',
        ],
        hi: [
          '23S rRNA (एक राइबोज़ाइम)',
          'DNA पॉलीमरेज I',
          'RNA प्राइमेज',
          'हेलिकेज',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Peptidyl transferase activity resides in the 23S rRNA (prokaryotes) / 28S rRNA (eukaryotes) of the large ribosomal subunit—a classic ribozyme!',
        hi: 'बड़ी राइबोसोमल उप-इकाई का 23S rRNA (प्रोकैरियोट्स में) स्वयं पेप्टाइड बंध बनाता है—यह एक राइबोज़ाइम है।',
      },
    },
  ],
};
