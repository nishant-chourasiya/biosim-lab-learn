export const DEFAULT_PARAMS = {
  calciumLevel: 75,
  atpLevel: 80,
  load: 35,
};

export const CONFIG = {
  id: 'muscle-contraction',
  tier: 'intermediate',
  order: 11,
  iconName: 'Dumbbell',
  accent: 'coral',
  category: { en: 'Locomotion & Movement', hi: 'गमन एवं संचलन' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Muscle Contraction & Sarcomere Sliding',
    hi: 'पेशी संकुचन एवं सार्कोमीयर (Sliding Filament)',
  },
  analogy: {
    en: 'Think of a Sarcomere like a tug-of-war team: thick Myosin coaches stand in the center pulling two thin Actin ropes inward toward the M-line. Calcium (Ca²⁺) takes the safety tape off the rope handles, while ATP pays the rowers to let go and grab again—without ATP, their hands freeze locked onto the rope (Rigor Mortis)!',
    hi: 'सार्कोमीयर रस्साकशी जैसा है: केंद्र में मोटे मायोसिन तंतु पतले एक्टिन तंतुओं को अंदर की ओर खींचते हैं। कैल्शियम (Ca²⁺) एक्टिन पर बंधन स्थल खोलता है और ATP मायोसिन को छूटकर दोबारा पकड़ने की ऊर्जा देता है—ATP खत्म होने पर हाथ रस्सी पर जम जाते हैं (Rigor Mortis)!',
  },
  sliders: [
    {
      key: 'calciumLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Ca²⁺ Release (Sarcoplasmic Reticulum)', hi: 'Ca²⁺ स्तर (सार्कोप्लाज्मिक जालिका)' },
      description: {
        en: 'Binds Troponin-C to shift Tropomyosin and uncover Myosin-binding sites on Actin.',
        hi: 'ट्रोपोनिन से जुड़कर ट्रोपोमायोसिन को हटाता है ताकि मायोसिन एक्टिन से जुड़ सके।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'atpLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'ATP Concentration', hi: 'ATP सांद्रता' },
      description: {
        en: 'Required BOTH to cock the myosin head AND to detach cross-bridges after power stroke.',
        hi: 'पावर स्ट्रोक के बाद मायोसिन सिर को अलग करने व पुनः चार्ज करने दोनों के लिए आवश्यक।',
      },
      formatValue: (v, lang) =>
        v < 15 ? `${v}% (${lang === 'hi' ? 'कठोरता/Rigor!' : 'Rigor Risk!'})` : `${v}%`,
    },
    {
      key: 'load',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Mechanical Load', hi: 'यांत्रिक भार (Load)' },
      description: {
        en: 'External weight resisted by the muscle—heavier load slows shortening velocity.',
        hi: 'मांसपेशी पर बाहरी भार—अधिक भार होने पर संकुचन वेग धीमा हो जाता है।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'active_twitch',
      title: { en: 'Strong Isometric/Isotonic Contraction', hi: 'सक्रिय पेशी संकुचन' },
      badge: { en: 'Full Sliding', hi: 'तीव्र संकुचन' },
      description: {
        en: 'High Ca²⁺ (85%) + abundant ATP (85%) drives rapid cross-bridge cycling.',
        hi: 'उच्च Ca²⁺ (85%) व पर्याप्त ATP (85%) से तेज़ क्रॉस-ब्रिज चक्र चलता है।',
      },
      values: { calciumLevel: 85, atpLevel: 85, load: 30 },
    },
    {
      id: 'relaxed',
      title: { en: 'Relaxed Resting Muscle', hi: 'शिथिल पेशी (विश्राम)' },
      badge: { en: '2.2 μm Rest', hi: '2.2 μm लंबाई' },
      description: {
        en: 'Ca²⁺ pumped back into SR (5%) → Tropomyosin covers Actin, I-band & H-zone wide.',
        hi: 'Ca²⁺ (5%) SR में लौट जाता है → एक्टिन ढका रहता है, I-बैंड व H-ज़ोन चौड़े रहते हैं।',
      },
      values: { calciumLevel: 5, atpLevel: 90, load: 20 },
    },
    {
      id: 'rigor_mortis',
      title: { en: 'ATP Depletion (Rigor Mortis)', hi: 'ATP समाप्ति (Rigor Mortis)' },
      badge: { en: 'Locked Bridges', hi: 'मायोसिन जकड़न' },
      description: {
        en: 'Ca²⁺ present (70%) + zero ATP (0%) locks myosin heads onto actin irreversibly.',
        hi: 'Ca²⁺ (70%) होने पर 0% ATP के कारण मायोसिन एक्टिन से अलग नहीं हो पाता।',
      },
      values: { calciumLevel: 70, atpLevel: 0, load: 50 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'An action potential triggers Ca²⁺ release from the Sarcoplasmic Reticulum. Ca²⁺ binds Troponin, pulling Tropomyosin off Actin’s active sites. Energized Myosin heads bind Actin, perform a Power Stroke (ADP + Pi release), and pull Z-lines closer—shortening the I-band and H-zone while the A-band stays constant.',
      hi: 'तंत्रिका संकेत से SR से Ca²⁺ निकलकर ट्रोपोनिन से जुड़ता है। मायोसिन सिर एक्टिन से जुड़कर पावर स्ट्रोक करते हैं, जिससे Z-रेखाएँ पास आती हैं—I-बैंड और H-ज़ोन छोटे होते हैं, पर A-बैंड की लंबाई नहीं बदलती।',
    },
    whyItMatters: {
      en: 'ATP is crucial for muscle RELAXATION as well as contraction: without fresh ATP binding Myosin, cross-bridges cannot detach—causing post-mortem muscle stiffness (Rigor Mortis).',
      hi: 'ATP संकुचन के साथ-साथ पेशी के शिथिल होने के लिए भी ज़रूरी है; इसके बिना क्रॉस-ब्रिज टूट नहीं पाते (Rigor Mortis)।',
    },
    homeostasis: {
      en: 'During relaxation, SERCA (Ca²⁺-ATPase) actively pumps Ca²⁺ back into the Sarcoplasmic Reticulum, restoring Tropomyosin blockade.',
      hi: 'शिथिलन के दौरान SERCA पंप ATP खर्च कर Ca²⁺ को वापस सार्कोप्लाज्मिक जालिका में भेज देता है।',
    },
    examTakeaway: {
      en: 'NEET Classic: During contraction: Sarcomere SHORTENS, I-band SHORTENS, H-zone DISAPPEARS/SHORTENS, A-band (Myosin length) REMAINS UNCHANGED! Ca²⁺ binds Troponin (TpC).',
      hi: 'NEET मुख्य बिंदु: संकुचन में सार्कोमीयर घटता है, I-बैंड घटता है, H-ज़ोन घटता/गायब होता है, पर A-बैंड अपरिवर्तित रहता है! Ca²⁺ ट्रोपोनिन से जुड़ता है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'During maximal skeletal muscle contraction, which sarcomere region remains CONSTANT in length?',
        hi: 'कंकाल पेशी के अधिकतम संकुचन के दौरान सार्कोमीयर का कौन-सा भाग लंबाई में अपरिवर्तित रहता है?',
      },
      options: {
        en: ['I-band (Isotropic)', 'H-zone (Hensen’s zone)', 'A-band (Anisotropic)', 'Distance between Z-lines'],
        hi: ['I-बैंड', 'H-ज़ोन', 'A-बैंड (मायोसिन की लंबाई)', 'दो Z-रेखाओं की दूरी'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Filaments slide past each other without shrinking individually; thus the A-band (length of thick myosin filaments) stays constant while I-band and H-zone shorten.',
        hi: 'तंतु आपस में फिसलते हैं, खुद छोटे नहीं होते; इसलिए मोटे मायोसिन तंतुओं वाला A-बैंड अपरिवर्तित रहता है।',
      },
    },
    {
      question: {
        en: 'Which protein does Calcium (Ca²⁺) directly bind to initiate cross-bridge formation?',
        hi: 'क्रॉस-ब्रिज निर्माण शुरू करने के लिए कैल्शियम (Ca²⁺) सीधे किस प्रोटीन से जुड़ता है?',
      },
      options: {
        en: ['Myosin ATPase', 'Troponin (subunit C) on thin filament', 'Actin G-monomer directly', 'Titin'],
        hi: ['मायोसिन ATPase', 'पतले तंतु पर स्थित ट्रोपोनिन (Troponin)', 'एक्टिन सीधे', 'टाइटिन'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Ca²⁺ binds Troponin-C, inducing a conformational shift in Tropomyosin that exposes myosin-binding sites on Actin.',
        hi: 'Ca²⁺ ट्रोपोनिन से जुड़कर ट्रोपोमायोसिन को खिसकाता है और एक्टिन के सक्रिय स्थल खोलता है।',
      },
    },
    {
      question: {
        en: 'Why does Rigor Mortis (stiffening of muscles) occur when cellular ATP drops to zero?',
        hi: 'कोशिकीय ATP शून्य होने पर पेशियों में जकड़न (Rigor Mortis) क्यों होती है?',
      },
      options: {
        en: [
          'Myosin heads cannot detach from Actin without binding fresh ATP',
          'Actin filaments dissolve completely',
          'Tropomyosin permanently blocks Ca²⁺',
          'Z-lines break apart',
        ],
        hi: [
          'नए ATP के बिना मायोसिन सिर एक्टिन से अलग नहीं हो पाते',
          'एक्टिन तंतु पूरी तरह घुल जाते हैं',
          'ट्रोपोमायोसिन Ca²⁺ को स्थायी रूप से रोकता है',
          'Z-रेखाएँ टूट जाती हैं',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'ATP binding to myosin is strictly required to break the actomyosin cross-bridge; without ATP, myosin remains locked to actin.',
        hi: 'एक्टिन-मायोसिन बंध को तोड़ने के लिए मायोसिन से नया ATP जुड़ना अनिवार्य है।',
      },
    },
  ],
};
