export const DEFAULT_PARAMS = {
  stimulus: 40,
  myelination: 80,
  extracellularNa: 145,
};

export const CONFIG = {
  id: 'neuron-action-potential',
  tier: 'advance',
  order: 13,
  iconName: 'Zap',
  accent: 'cyan',
  category: { en: 'Neural Control', hi: 'तंत्रिकीय नियंत्रण एवं समन्वय' },
  difficulty: { en: 'Advance', hi: 'उच्च' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Neuron Action Potential & Synaptic Transmission',
    hi: 'न्यूरॉन एक्शन पोटेंशियल और सिनेप्टिक संचरण',
  },
  analogy: {
    en: 'An action potential is like a row of falling dominoes—push lightly (below threshold) and nothing falls; push past the threshold and the entire wave fires at full height (All-or-None). Myelin sheaths act like expressway overpasses, letting the electrical spark leap between Nodes of Ranvier 50× faster.',
    hi: 'एक्शन पोटेंशियल डोमिनोज़ की कतार जैसा है—हल्का धक्का दें (थ्रेशोल्ड से कम) तो कुछ नहीं होता; थ्रेशोल्ड पार करते ही पूरी तरंग एक ही पूरी ऊँचाई से दौड़ती है (All-or-None)। माइलिन आवरण एक्सप्रेसवे फ्लाईओवर की तरह है, जिससे संकेत रैनवियर के नोड्स पर छलांग लगाकर 50× तेज़ चलते हैं।',
  },
  sliders: [
    {
      key: 'stimulus',
      min: 0,
      max: 100,
      step: 1,
      unit: 'mV',
      label: { en: 'Stimulus Strength', hi: 'उद्दीपन तीव्रता (Stimulus)' },
      description: {
        en: 'Depolarizing input voltage. Must reach ≥15 mV (to -55 mV threshold) to fire.',
        hi: 'विध्रुवण इनपुट। एक्शन पोटेंशियल शुरू करने के लिए ≥15 mV (-55 mV थ्रेशोल्ड) आवश्यक है।',
      },
      formatValue: (v, lang) =>
        v < 15
          ? `${v} mV (${lang === 'hi' ? 'थ्रेशोल्ड से कम' : 'Sub-threshold'})`
          : `${v} mV (${lang === 'hi' ? 'सक्रिय' : 'Fires AP'})`,
    },
    {
      key: 'myelination',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Myelination Level', hi: 'माइलिन आवरण स्तर' },
      description: {
        en: 'Schwann cell/oligodendrocyte insulation enabling saltatory conduction across nodes.',
        hi: 'श्वान कोशिका इन्सुलेशन जो रैनवियर नोड्स के बीच तीव्र सॉल्टेटरी चालन संभव बनाता है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'extracellularNa',
      min: 60,
      max: 200,
      step: 5,
      unit: 'mM',
      label: { en: 'Extracellular Na⁺ Conc.', hi: 'बाह्यकोशिकीय Na⁺ सांद्रता' },
      description: {
        en: 'Controls the Na⁺ electrochemical gradient driving depolarization spike height.',
        hi: 'Na⁺ प्रवेश के लिए रासायनिक प्रवणता, जो एक्शन पोटेंशियल शिखर ऊँचाई तय करती है।',
      },
      formatValue: (v) => `${v} mM`,
    },
  ],
  presets: [
    {
      id: 'subthreshold',
      title: { en: 'Sub-threshold Tap', hi: 'थ्रेशोल्ड से कम उद्दीपन' },
      badge: { en: 'No Spike', hi: 'कोई स्पाइक नहीं' },
      description: {
        en: '10 mV stimulus fails to hit -55 mV threshold—demonstrating All-or-None law.',
        hi: '10 mV उद्दीपन -55 mV थ्रेशोल्ड तक नहीं पहुँचता—All-or-None नियम का प्रदर्शन।',
      },
      values: { stimulus: 10, myelination: 80, extracellularNa: 145 },
    },
    {
      id: 'saltatory',
      title: { en: 'Healthy Motor Neuron', hi: 'स्वस्थ मोटर न्यूरॉन' },
      badge: { en: '120 m/s', hi: 'तीव्र चालन' },
      description: {
        en: '100% myelination + strong stimulus drives ultra-fast saltatory conduction.',
        hi: '100% माइलिन आवरण व प्रबल उद्दीपन से अति-तीव्र सॉल्टेटरी चालन।',
      },
      values: { stimulus: 65, myelination: 100, extracellularNa: 145 },
    },
    {
      id: 'demyelinated',
      title: { en: 'Demyelination + Hyponatremia', hi: 'डिमाइलिनेशन + कम Na⁺' },
      badge: { en: 'MS Model', hi: 'धीमा संकेत' },
      description: {
        en: '10% myelin & low Na⁺ (75 mM) drastically slows velocity & weakens spike peak.',
        hi: '10% माइलिन और कम Na⁺ (75 mM) से संकेत वेग और शिखर विभव तेजी से गिरते हैं।',
      },
      values: { stimulus: 45, myelination: 10, extracellularNa: 75 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'At rest (-70 mV), Na⁺/K⁺ ATPase pumps 3 Na⁺ out and 2 K⁺ in. When stimulus reaches -55 mV, voltage-gated Na⁺ channels fly open, rushing Na⁺ inward to +30 mV (Depolarization). Na⁺ channels then inactivate and K⁺ channels open, letting K⁺ exit to restore -70 mV (Repolarization) with a brief -80 mV dip (Hyperpolarization).',
      hi: 'विश्राम (-70 mV) पर Na⁺/K⁺ पंप 3 Na⁺ बाहर और 2 K⁺ अंदर भेजता है। -55 mV थ्रेशोल्ड पर Na⁺ चैनल खुलते हैं और विभव +30 mV तक जाता है (विध्रुवण)। फिर K⁺ चैनल खुलने से पुनःध्रुवण (-70 mV) व अतिध्रुवण (-80 mV) होता है।',
    },
    whyItMatters: {
      en: 'Action potentials encode stimulus intensity not by taller spikes, but by firing FREQUENCY (Hz). At the axon terminal, Ca²⁺ influx triggers synaptic vesicles to release neurotransmitters across the synaptic cleft.',
      hi: 'न्यूरॉन उद्दीपन की तीव्रता स्पाइक की ऊँचाई से नहीं बल्कि उसकी आवृत्ति (Hz) से दर्शाता है। एक्सॉन टर्मिनल पर Ca²⁺ प्रवेश से न्यूरोट्रांसमीटर मुक्त होते हैं।',
    },
    homeostasis: {
      en: 'The absolute refractory period (when Na⁺ inactivation gates are shut) prevents backward impulse propagation and caps max firing rate, while myelin conserves ATP by restricting ion pumping to Nodes of Ranvier.',
      hi: 'रिफ्रैक्टरी अवधि संकेत को पीछे लौटने से रोकती है, जबकि माइलिन केवल रैनवियर नोड्स पर आयन पंपिंग सीमित कर ऊर्जा (ATP) बचाता है।',
    },
    examTakeaway: {
      en: 'NEET High-Yield: Resting Potential = -70 mV; Threshold = -55 mV; Na⁺/K⁺ pump stoichiometry = 3 Na⁺ out : 2 K⁺ in per ATP; Saltatory conduction occurs ONLY in myelinated axons at Nodes of Ranvier.',
      hi: 'NEET मुख्य बिंदु: विश्राम विभव = -70 mV; थ्रेशोल्ड = -55 mV; Na⁺/K⁺ पंप = प्रति ATP 3 Na⁺ बाहर : 2 K⁺ अंदर; सॉल्टेटरी चालन केवल माइलिन युक्त एक्सॉन में होता है।',
    },
  },
  quiz: [
    {
      question: {
        en: 'During the rapid upward depolarization phase of an action potential, which event occurs?',
        hi: 'एक्शन पोटेंशियल के तीव्र विध्रुवण (Depolarization) चरण के दौरान क्या होता है?',
      },
      options: {
        en: [
          'Voltage-gated K⁺ channels open and K⁺ rushes out',
          'Voltage-gated Na⁺ channels open and Na⁺ rushes into the axon',
          'Na⁺/K⁺ ATPase pumps 3 K⁺ into the cell',
          'Chloride ions rush out of the myelin sheath',
        ],
        hi: [
          'वोल्टेज-गेटेड K⁺ चैनल खुलते हैं और K⁺ बाहर जाता है',
          'वोल्टेज-गेटेड Na⁺ चैनल खुलते हैं और Na⁺ एक्सॉन के अंदर आता है',
          'Na⁺/K⁺ पंप 3 K⁺ को अंदर भेजता है',
          'क्लोराइड आयन माइलिन से बाहर निकलते हैं',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Once threshold (-55 mV) is reached, voltage-gated Na⁺ channels open rapidly, allowing Na⁺ ions to flood into the negatively charged intracellular space.',
        hi: '-55 mV थ्रेशोल्ड पार होते ही वोल्टेज-गेटेड Na⁺ चैनल तेजी से खुलते हैं और Na⁺ कोशिका के अंदर प्रवेश करता है।',
      },
    },
    {
      question: {
        en: 'How does myelination dramatically increase nerve conduction velocity?',
        hi: 'माइलिन आवरण तंत्रिका आवेग की गति को नाटकीय रूप से कैसे बढ़ाता है?',
      },
      options: {
        en: [
          'It doubles the height of the action potential to +120 mV',
          'It eliminates the need for neurotransmitters',
          'It insulates internodes so impulses jump node-to-node (saltatory conduction)',
          'It widens the synaptic cleft',
        ],
        hi: [
          'यह विभव की ऊँचाई +120 mV तक दोगुनी कर देता है',
          'यह न्यूरोट्रांसमीटर की आवश्यकता समाप्त कर देता है',
          'यह बीच के हिस्से को इंसुलेट करता है जिससे आवेग नोड-दर-नोड छलांग लगाते हैं',
          'यह सिनेप्टिक दरार को चौड़ा करता है',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'Myelin prevents ion leakage across the membrane, forcing local currents to jump rapidly from one Node of Ranvier to the next (saltatory conduction).',
        hi: 'माइलिन आयन रिसाव रोकता है, जिससे विद्युत प्रवाह एक रैनवियर नोड से अगले नोड पर छलांग लगाता है (सॉल्टेटरी चालन)।',
      },
    },
    {
      question: {
        en: 'If a neuron receives a 10 mV stimulus from -70 mV (reaching -60 mV, below -55 mV threshold), what happens?',
        hi: 'यदि -70 mV पर किसी न्यूरॉन को 10 mV उद्दीपन मिले (-60 mV तक, जो -55 mV से कम है), तो क्या होगा?',
      },
      options: {
        en: [
          'A smaller, half-height action potential travels down the axon',
          'No action potential fires; membrane returns to -70 mV',
          'Only K⁺ channels open permanently',
          'Conduction velocity becomes 120 m/s',
        ],
        hi: [
          'एक छोटा आधा एक्शन पोटेंशियल आगे बढ़ता है',
          'कोई एक्शन पोटेंशियल नहीं बनता; झिल्ली -70 mV पर लौट आती है',
          'केवल K⁺ चैनल स्थायी रूप से खुल जाते हैं',
          'चालन वेग 120 m/s हो जाता है',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'By the All-or-None Law, any stimulus failing to reach the -55 mV threshold produces only a localized graded potential that decays without firing a spike.',
        hi: 'All-or-None नियम के अनुसार, -55 mV थ्रेशोल्ड तक न पहुँचने पर कोई एक्शन पोटेंशियल उत्पन्न नहीं होता।',
      },
    },
  ],
};
