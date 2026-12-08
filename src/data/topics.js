export const TOPICS = [
  {
    id: 'heart',
    iconName: 'HeartPulse',
    accent: 'coral',
    category: { en: 'Cardiovascular System', hi: 'हृदय एवं परिसंचरण तंत्र' },
    difficulty: { en: 'Intermediate', hi: 'मध्यम' },
    readTime: { en: '~5 mins', hi: '~5 मिनट' },
    title: {
      en: 'Heart Cardiac Cycle & Blood Flow',
      hi: 'हृदय चक्र (Cardiac Cycle) और रक्त प्रवाह',
    },
    analogy: {
      en: 'Think of the heart as a dual-stage hydraulic water pump inside a house. The right side pumps low-pressure used water to the rooftop filtration unit (lungs), while the muscular left side blasts purified water through high-pressure pipes (aorta) to every room—where narrow pipes (arterial resistance) force the pump to work harder.',
      hi: 'हृदय को एक दो-चरणीय हाइड्रोलिक पंप की तरह समझें। दायाँ भाग कम दबाव पर अशुद्ध रक्त को फेफड़ों (फ़िल्टर) तक भेजता है, जबकि मज़बूत बायाँ भाग शुद्ध रक्त को उच्च दबाव से महाधमनी (Aorta) द्वारा पूरे शरीर में पंप करता है—यदि पाइप संकरे हों (धमनी प्रतिरोध), तो पंप को अधिक बल लगाना पड़ता है।',
    },
    sliders: [
      {
        key: 'heartRate',
        min: 40,
        max: 180,
        step: 1,
        unit: 'BPM',
        label: { en: 'Heart Rate', hi: 'हृदय गति (Heart Rate)' },
        description: {
          en: 'Controls SA node pacemaker firing speed (systole + diastole cycles per minute).',
          hi: 'SA नोड पेसमेकर की गति नियंत्रित करता है (प्रति मिनट धड़कनें)।',
        },
        formatValue: (v) => `${v} BPM`,
      },
      {
        key: 'resistance',
        min: 0.5,
        max: 2.5,
        step: 0.1,
        unit: 'PRU',
        label: { en: 'Arterial Resistance', hi: 'धमनी प्रतिरोध (Arterial Resistance)' },
        description: {
          en: 'Simulates vasoconstriction/plaque narrowing (Low <0.8, Normal ~1.0, High >1.5 PRU).',
          hi: 'रक्त वाहिकाओं की सिकुड़न या रुकावट (कम <0.8, सामान्य ~1.0, उच्च >1.5 PRU)।',
        },
        formatValue: (v, lang) => {
          const level =
            v < 0.85
              ? lang === 'hi'
                ? 'कम'
                : 'Low'
              : v <= 1.35
              ? lang === 'hi'
                ? 'सामान्य'
                : 'Normal'
              : lang === 'hi'
              ? 'उच्च'
              : 'High';
          return `${Number(v).toFixed(1)} PRU (${level})`;
        },
      },
      {
        key: 'oxygenIntake',
        min: 70,
        max: 100,
        step: 1,
        unit: '%',
        label: { en: 'Blood Oxygen Intake', hi: 'रक्त ऑक्सीजन स्तर' },
        description: {
          en: 'Alveolar oxygen loading efficiency entering the pulmonary veins and left atrium.',
          hi: 'फेफड़ों से बाएँ आलिंद में आने वाले रक्त की ऑक्सीजन संतृप्ति क्षमता।',
        },
        formatValue: (v) => `${v}%`,
      },
    ],
    presets: [
      {
        id: 'resting',
        title: { en: 'Resting State', hi: 'विश्राम अवस्था' },
        badge: { en: 'Baseline', hi: 'सामान्य' },
        description: {
          en: '72 BPM, normal vascular tone, optimal 98% O₂ saturation.',
          hi: '72 BPM, सामान्य रक्त वाहिका प्रतिरोध, 98% O₂ संतृप्ति।',
        },
        values: { heartRate: 72, resistance: 1.0, oxygenIntake: 98 },
      },
      {
        id: 'exercise',
        title: { en: 'Heavy Exercise', hi: 'तीव्र व्यायाम' },
        badge: { en: 'Sympathetic', hi: 'अधिक मांग' },
        description: {
          en: '155 BPM with vasodilation (0.7 PRU) boosting cardiac output to muscles.',
          hi: '155 BPM और वाहिका विस्तार (0.7 PRU) से मांसपेशियों को अधिक रक्त आपूर्ति।',
        },
        values: { heartRate: 155, resistance: 0.7, oxygenIntake: 99 },
      },
      {
        id: 'blockage',
        title: { en: 'Arterial Blockage', hi: 'धमनी अवरोध (Hypertension)' },
        badge: { en: 'High Afterload', hi: 'उच्च दबाव' },
        description: {
          en: 'High resistance (2.2 PRU) spikes BP, lowers stroke volume & reduces O₂.',
          hi: 'उच्च प्रतिरोध (2.2 PRU) से BP बढ़ता है, स्ट्रोक वॉल्यूम व ऑक्सीजन घटती है।',
        },
        values: { heartRate: 110, resistance: 2.2, oxygenIntake: 84 },
      },
    ],
    inBrief: {
      whatHappens: {
        en: 'Each heartbeat follows a coordinated electrical-to-mechanical sequence: atrial systole (P wave) tops off ventricular filling, ventricular systole (QRS complex) snaps AV valves shut ("LUB") and ejects blood through semilunar valves, followed by diastole (T wave) when semilunar valves snap shut ("DUB").',
        hi: 'प्रत्येक धड़कन में विद्युत और यांत्रिक तालमेल होता है: आलिंद संकुचन (P तरंग) निलय को भरता है, निलय संकुचन (QRS कॉम्प्लेक्स) से AV कपाट बंद होते हैं ("LUB") और रक्त बाहर पंप होता है, फिर शिथिलन (T तरंग) में अर्धचंद्राकार कपाट बंद होते हैं ("DUB")।',
      },
      whyItMatters: {
        en: 'Cardiac Output (CO = HR × Stroke Volume) determines whether organs receive enough oxygen. If arterial resistance rises chronically, left ventricular afterload increases, driving hypertension and myocardial hypertrophy.',
        hi: 'कार्डियक आउटपुट (CO = HR × स्ट्रोक वॉल्यूम) तय करता है कि अंगों को पर्याप्त ऑक्सीजन मिले। यदि धमनी प्रतिरोध लगातार अधिक रहे, तो बाएँ निलय पर भार बढ़ता है जिससे उच्च रक्तचाप होता है।',
      },
      homeostasis: {
        en: 'At very high heart rates (>150 BPM), ventricular diastole (filling time) shortens drastically—reducing Stroke Volume even though rate is high. Baroreceptors balance HR and vessel dilation to maintain Mean Arterial Pressure.',
        hi: 'अत्यधिक तेज हृदय गति (>150 BPM) पर निलय भरने का समय (डायस्टोल) घट जाता है, जिससे स्ट्रोक वॉल्यूम कम हो जाता है। बैरोरिसेप्टर्स दबाव संतुलित रखते हैं।',
      },
      examTakeaway: {
        en: 'NEET Classic: "LUB" (S1) = closure of Tricuspid & Bicuspid/Mitral valves at start of ventricular systole; "DUB" (S2) = closure of Aortic & Pulmonary semilunar valves at start of ventricular diastole. Normal CO ≈ 5.0–5.3 L/min.',
        hi: 'NEET मुख्य बिंदु: "LUB" (S1) = निलय संकुचन की शुरुआत में त्रिवलनी/द्विवलनी कपाटों का बंद होना; "DUB" (S2) = निलय शिथिलन पर अर्धचंद्राकार कपाटों का बंद होना। सामान्य CO ≈ 5 L/min।',
      },
    },
    quiz: [
      {
        question: {
          en: 'Which event on an ECG directly precedes ventricular contraction and produces the "LUB" (S1) heart sound?',
          hi: 'ECG की कौन-सी तरंग निलय संकुचन से ठीक पहले आती है और "LUB" (S1) ध्वनि उत्पन्न करती है?',
        },
        options: {
          en: [
            'P wave & closure of semilunar valves',
            'QRS complex & closure of AV (tricuspid/mitral) valves',
            'T wave & opening of AV valves',
            'P-R interval & atrial relaxation',
          ],
          hi: [
            'P तरंग और अर्धचंद्राकार कपाटों का बंद होना',
            'QRS कॉम्प्लेक्स और AV (त्रिवलनी/द्विवलनी) कपाटों का बंद होना',
            'T तरंग और AV कपाटों का खुलना',
            'P-R अंतराल और आलिंद शिथिलन',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'The QRS complex represents ventricular depolarization, triggering ventricular systole which slams the AV (tricuspid & mitral) valves shut to produce S1 ("LUB").',
          hi: 'QRS कॉम्प्लेक्स निलय विध्रुवण (depolarization) को दर्शाता है, जिससे निलय संकुचन शुरू होता है और AV कपाट बंद होकर "LUB" ध्वनि बनाते हैं।',
        },
      },
      {
        question: {
          en: 'If Heart Rate is 80 BPM and Stroke Volume drops to 50 mL due to high arterial resistance, what is the Cardiac Output?',
          hi: 'यदि हृदय गति 80 BPM है और उच्च प्रतिरोध के कारण स्ट्रोक वॉल्यूम 50 mL रह जाए, तो कार्डियक आउटपुट क्या होगा?',
        },
        options: {
          en: ['2.5 L/min', '4.0 L/min', '5.0 L/min', '6.4 L/min'],
          hi: ['2.5 L/min', '4.0 L/min', '5.0 L/min', '6.4 L/min'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Cardiac Output = Heart Rate × Stroke Volume = 80 × 50 mL = 4000 mL/min = 4.0 L/min.',
          hi: 'कार्डियक आउटपुट = हृदय गति × स्ट्रोक वॉल्यूम = 80 × 50 mL = 4000 mL/min = 4.0 L/min।',
        },
      },
      {
        question: {
          en: 'Why does extreme tachycardia (>165 BPM) eventually reduce Stroke Volume?',
          hi: 'अत्यधिक तेज़ हृदय गति (>165 BPM) अंततः स्ट्रोक वॉल्यूम को क्यों कम कर देती है?',
        },
        options: {
          en: [
            'Diastolic filling time of the ventricles becomes too short',
            'SA node stops firing completely',
            'Semilunar valves fuse permanently',
            'Oxygen saturation reaches 100%',
          ],
          hi: [
            'निलय के भरने का समय (डायस्टोल) बहुत कम हो जाता है',
            'SA नोड पूरी तरह रुक जाता है',
            'अर्धचंद्राकार कपाट स्थायी रूप से चिपक जाते हैं',
            'ऑक्सीजन संतृप्ति 100% हो जाती है',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Higher heart rates disproportionately shorten ventricular diastole, leaving insufficient time for venous blood to fill the ventricles before the next beat.',
          hi: 'अधिक हृदय गति से डायस्टोल का समय घट जाता है, जिससे अगली धड़कन से पहले निलय ठीक से भर नहीं पाते।',
        },
      },
    ],
  },
  {
    id: 'neuron',
    iconName: 'Zap',
    accent: 'cyan',
    category: { en: 'Neurobiology', hi: 'तंत्रिका जीव विज्ञान (Neurobiology)' },
    difficulty: { en: 'Intermediate', hi: 'मध्यम' },
    readTime: { en: '~6 mins', hi: '~6 मिनट' },
    title: {
      en: 'Neuron Action Potential & Synapse',
      hi: 'न्यूरॉन एक्शन पोटेंशियल और सिनेप्स',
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
  },
  {
    id: 'osmosis',
    iconName: 'Droplets',
    accent: 'emerald',
    category: { en: 'Cell Biology', hi: 'कोशिका जीव विज्ञान (Cell Biology)' },
    difficulty: { en: 'Foundation', hi: 'बुनियादी' },
    readTime: { en: '~4 mins', hi: '~4 मिनट' },
    title: {
      en: 'Osmosis & Cell Membrane Transport',
      hi: 'परासरण (Osmosis) और कोशिका झिल्ली परिवहन',
    },
    analogy: {
      en: 'Imagine a crowded concert hall separated from an empty lobby by turnstiles that only let guests (water) pass, not VIPs (salt). Water always rushes toward the more crowded VIP side to dilute it—causing a Red Blood Cell to swell like an overfilled water balloon in pure water or shrivel like a raisin in brine.',
      hi: 'कल्पना करें कि एक भीड़-भाड़ वाले हॉल और खाली लॉबी के बीच ऐसे गेट हैं जिनसे केवल पानी निकल सकता है, नमक नहीं। पानी हमेशा अधिक नमक (भीड़) वाली ओर बहता है—जिससे शुद्ध पानी में लाल रक्त कोशिका गुब्बारे की तरह फूलकर फट सकती है और खारे पानी में किशमिश की तरह सिकुड़ जाती है।',
    },
    sliders: [
      {
        key: 'externalSalt',
        min: 0.0,
        max: 2.0,
        step: 0.05,
        unit: '% NaCl',
        label: { en: 'External Salt Conc.', hi: 'बाह्य नमक सांद्रता (% NaCl)' },
        description: {
          en: '0.9% NaCl is Isotonic to RBC cytoplasm. <0.9% = Hypotonic, >0.9% = Hypertonic.',
          hi: '0.9% NaCl समपरासारी (Isotonic) है। <0.9% अल्पपरासारी, >0.9% अतिपरासारी।',
        },
        formatValue: (v, lang) => {
          const tag =
            v < 0.78
              ? lang === 'hi'
                ? 'अल्पपरासारी'
                : 'Hypotonic'
              : v <= 1.02
              ? lang === 'hi'
                ? 'समपरासारी'
                : 'Isotonic'
              : lang === 'hi'
              ? 'अतिपरासारी'
              : 'Hypertonic';
          return `${Number(v).toFixed(2)}% (${tag})`;
        },
      },
      {
        key: 'permeability',
        min: 10,
        max: 100,
        step: 5,
        unit: '%',
        label: { en: 'Membrane Permeability', hi: 'झिल्ली पारगम्यता (Aquaporins)' },
        description: {
          en: 'Density of open Aquaporin water channels accelerating osmotic equilibrium.',
          hi: 'एक्वापोरिन जल चैनलों की संख्या जो परासरण की दर को तेज़ करती है।',
        },
        formatValue: (v) => `${v}%`,
      },
      {
        key: 'temperature',
        min: 5,
        max: 45,
        step: 1,
        unit: '°C',
        label: { en: 'Solution Temperature', hi: 'विलयन तापमान (°C)' },
        description: {
          en: 'Increases kinetic energy of H₂O molecules, speeding diffusion across lipid bilayer.',
          hi: 'जल के अणुओं की गतिज ऊर्जा बढ़ाकर झिल्ली के पार विसरण तेज़ करता है।',
        },
        formatValue: (v) => `${v} °C`,
      },
    ],
    presets: [
      {
        id: 'isotonic',
        title: { en: 'Normal IV Saline (0.9%)', hi: 'सामान्य IV सलाइन (0.9%)' },
        badge: { en: 'Isotonic', hi: 'समपरासारी' },
        description: {
          en: 'Zero net water flow; RBC maintains healthy biconcave shape (100% volume).',
          hi: 'शून्य शुद्ध जल प्रवाह; लाल रक्त कोशिका अपना स्वस्थ द्वि-अवतल आकार रखती है।',
        },
        values: { externalSalt: 0.9, permeability: 65, temperature: 37 },
      },
      {
        id: 'hypotonic',
        title: { en: 'Distilled Water Shock', hi: 'आसुत जल (Lysis जोखिम)' },
        badge: { en: 'Hemolysis Risk', hi: 'फटने का खतरा' },
        description: {
          en: '0.1% NaCl drives rapid water influx, swelling RBC toward membrane rupture.',
          hi: '0.1% NaCl में पानी तेजी से अंदर घुसता है और कोशिका फटने (Hemolysis) लगती है।',
        },
        values: { externalSalt: 0.1, permeability: 95, temperature: 37 },
      },
      {
        id: 'hypertonic',
        title: { en: 'Concentrated Brine (1.9%)', hi: 'गाढ़ा खारा विलयन (1.9%)' },
        badge: { en: 'Crenation', hi: 'सिकुड़न' },
        description: {
          en: 'Water exits the RBC rapidly, causing spiky shrinkage (crenation).',
          hi: 'कोशिका से पानी बाहर निकलने से RBC सिकुड़कर काँटेदार (Crenated) हो जाती है।',
        },
        values: { externalSalt: 1.9, permeability: 80, temperature: 37 },
      },
    ],
    inBrief: {
      whatHappens: {
        en: 'Water moves passively across the semipermeable phospholipid bilayer (mostly via Aquaporin channels) from higher water potential (lower solute) to lower water potential (higher solute) until osmotic pressures equalize.',
        hi: 'जल अर्धपारगम्य फॉस्फोलिपिड झिल्ली (मुख्यतः एक्वापोरिन चैनलों से) द्वारा अधिक जल विभव (कम विलेय) से कम जल विभव (अधिक विलेय) की ओर निष्क्रिय रूप से बहता है।',
      },
      whyItMatters: {
        en: 'IV drips must strictly match blood osmolarity (~0.9% NaCl / 300 mOsm/L). Injecting pure water intravenously causes catastrophic hemolysis, while hypertonic fluid dehydrates cells.',
        hi: 'अस्पताल में IV ड्रिप रक्त की परासरण सांद्रता (0.9% NaCl) के बराबर होनी चाहिए; शुद्ध पानी चढ़ाने से रक्त कोशिकाएँ फट सकती हैं।',
      },
      homeostasis: {
        en: 'Unlike animal RBCs that burst in hypotonic solutions, plant cells possess a rigid cellulose cell wall that builds Turgor Pressure (wall pressure) to halt excess water entry.',
        hi: 'जंतु कोशिकाओं (RBC) के विपरीत, पादप कोशिकाओं में दृढ़ कोशिका भित्ति होती है जो टर्गर दबाव (Turgor Pressure) बनाकर उन्हें फटने से बचाती है।',
      },
      examTakeaway: {
        en: 'NEET Formula: Water Potential Ψw = Ψs + Ψp. Pure water has Ψw = 0 (maximum). In an isotonic solution, RBCs have zero NET water movement (equal influx & efflux).',
        hi: 'NEET सूत्र: जल विभव Ψw = Ψs + Ψp। शुद्ध जल का Ψw = 0 (अधिकतम) होता है। समपरासारी विलयन में अंदर और बाहर जाने वाला जल बराबर (शुद्ध प्रवाह शून्य) होता है।',
      },
    },
    quiz: [
      {
        question: {
          en: 'What happens to a human Red Blood Cell placed in 0.2% NaCl solution?',
          hi: 'मानव लाल रक्त कोशिका (RBC) को 0.2% NaCl विलयन में रखने पर क्या होगा?',
        },
        options: {
          en: [
            'It shrinks and undergoes crenation',
            'It swells and may burst (hemolysis) due to water influx',
            'Nothing happens because 0.2% NaCl is isotonic',
            'Salt ions actively pump water out of the RBC',
          ],
          hi: [
            'यह सिकुड़कर क्रेनेशन दर्शाएगी',
            'पानी अंदर आने से यह फूल जाएगी और फट (Hemolysis) सकती है',
            'कुछ नहीं होगा क्योंकि 0.2% समपरासारी है',
            'नमक आयन पानी को बाहर पंप करेंगे',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'RBC cytoplasm equals ~0.9% NaCl. A 0.2% NaCl bath is strongly hypotonic, so water rushes into the cell down its osmotic gradient, causing swelling and hemolysis.',
          hi: 'RBC का कोशिका द्रव्य ~0.9% NaCl के बराबर है। 0.2% NaCl अल्पपरासारी है, इसलिए पानी अंदर प्रवेश कर कोशिका को फुलाकर फाड़ सकता है।',
        },
      },
      {
        question: {
          en: 'Why does a plant cell NOT burst when placed in pure distilled water, unlike an RBC?',
          hi: 'शुद्ध आसुत जल में रखने पर पादप कोशिका RBC की तरह क्यों नहीं फटती?',
        },
        options: {
          en: [
            'Plant membranes have no aquaporins',
            'The rigid cellulose cell wall exerts counter-balancing Turgor/Wall Pressure',
            'Chloroplasts consume all excess water',
            'Plant cytoplasm has 0% solutes',
          ],
          hi: [
            'पादप झिल्ली में एक्वापोरिन नहीं होते',
            'दृढ़ सेल्यूलोज़ कोशिका भित्ति विपरीत भित्ति दाब (Wall Pressure) लगाती है',
            'हरितलवक सारा पानी सोख लेते हैं',
            'पादप कोशिका में विलेय शून्य होते हैं',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'As water enters the central vacuole, the protoplast presses against the rigid cell wall, creating positive pressure potential (Ψp) until Ψw = 0.',
          hi: 'पानी प्रवेश करने पर कोशिका भित्ति विपरीत दाब (Turgor/Wall Pressure) डालती है जिससे अधिक जल प्रवेश रुक जाता है।',
        },
      },
      {
        question: {
          en: 'At 0.9% NaCl (isotonic), what is true about water molecules across the membrane?',
          hi: '0.9% NaCl (समपरासारी) विलयन में झिल्ली के आर-पार जल के अणुओं के बारे में क्या सत्य है?',
        },
        options: {
          en: [
            'All water molecules stop moving completely',
            'Water moves inward and outward at equal rates (zero net flux)',
            'Only salt crosses through aquaporins',
            'Water moves exclusively outward',
          ],
          hi: [
            'सभी जल अणु पूरी तरह रुक जाते हैं',
            'जल अंदर और बाहर समान दर से जाता है (शुद्ध प्रवाह शून्य)',
            'केवल नमक एक्वापोरिन से गुजरता है',
            'जल केवल बाहर जाता है',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Dynamic equilibrium! Individual H₂O molecules continue crossing in both directions at equal speeds, producing zero net volume change.',
          hi: 'यह गतिशील संतुलन है—जल के अणु दोनों ओर समान गति से जाते हैं, जिससे शुद्ध आयतन में कोई बदलाव नहीं होता।',
        },
      },
    ],
  },
  {
    id: 'alveoli',
    iconName: 'Wind',
    accent: 'emerald',
    category: { en: 'Respiratory System', hi: 'श्वसन तंत्र (Respiratory System)' },
    difficulty: { en: 'Intermediate', hi: 'मध्यम' },
    readTime: { en: '~5 mins', hi: '~5 मिनट' },
    title: {
      en: 'Alveoli Gas Exchange & Breathing Mechanics',
      hi: 'कूपिका (Alveoli) गैस विनिमय एवं श्वसन यांत्रिकी',
    },
    analogy: {
      en: 'Alveoli are like 300 million tiny bubble-wrap air pockets coated in capillary conveyor belts. Oxygen hops onto passing hemoglobin delivery trucks (RBCs) down a pressure slide, while CO₂ hops off into the air pocket to be exhaled—if the bubble walls get scarred or destroyed, trucks leave half-empty.',
      hi: 'कूपिकाएँ (Alveoli) 30 करोड़ सूक्ष्म हवा की थैलियों जैसी हैं जिन पर केशिकाओं की कन्वेयर बेल्ट लिपटी है। ऑक्सीजन दबाव के अंतर से हीमोग्लोबिन ट्रकों (RBC) पर चढ़ती है और CO₂ बाहर निकलती है—यदि थैलियों की सतह क्षतिग्रस्त हो जाए, तो ट्रक आधे खाली लौटते हैं।',
    },
    sliders: [
      {
        key: 'breathingRate',
        min: 6,
        max: 40,
        step: 1,
        unit: 'br/min',
        label: { en: 'Breathing Rate', hi: 'श्वसन दर (Breathing Rate)' },
        description: {
          en: 'Ventilation frequency (normal adult resting: 12–16 breaths/min).',
          hi: 'साँस लेने की दर (सामान्य वयस्क विश्राम अवस्था: 12–16 साँस/मिनट)।',
        },
        formatValue: (v, lang) => `${v} ${lang === 'hi' ? 'साँस/मि' : 'breaths/min'}`,
      },
      {
        key: 'surfaceArea',
        min: 20,
        max: 100,
        step: 5,
        unit: '%',
        label: { en: 'Alveolar Surface Area', hi: 'कूपिका सतह क्षेत्रफल' },
        description: {
          en: 'Functional respiratory membrane area (100% healthy vs <45% emphysema damage).',
          hi: 'कार्यशील श्वसन झिल्ली क्षेत्र (100% स्वस्थ बनाम <45% वातस्फीति/क्षति)।',
        },
        formatValue: (v, lang) =>
          v >= 80
            ? `${v}% (${lang === 'hi' ? 'स्वस्थ' : 'Healthy'})`
            : `${v}% (${lang === 'hi' ? 'क्षतिग्रस्त' : 'Damaged'})`,
      },
      {
        key: 'inspiredO2',
        min: 10,
        max: 100,
        step: 1,
        unit: '%',
        label: { en: 'Inspired O₂ (FiO₂)', hi: 'श्वसित ऑक्सीजन (FiO₂)' },
        description: {
          en: 'Oxygen percentage in inhaled air (21% room air, ~12% high altitude, 60–100% O₂ mask).',
          hi: 'साँस ली गई हवा में ऑक्सीजन प्रतिशत (21% सामान्य हवा, ~12% ऊँचाई, 60–100% O₂ मास्क)।',
        },
        formatValue: (v) => `${v}%`,
      },
    ],
    presets: [
      {
        id: 'normal_breath',
        title: { en: 'Normal Quiet Breathing', hi: 'सामान्य शांत श्वसन' },
        badge: { en: 'Homeostasis', hi: 'संतुलित' },
        description: {
          en: '14 breaths/min, 95% alveolar area, 21% air → PaO₂ ~95 mmHg, PaCO₂ ~40 mmHg.',
          hi: '14 साँस/मिनट, 95% क्षेत्र, 21% हवा → PaO₂ ~95 mmHg, PaCO₂ ~40 mmHg।',
        },
        values: { breathingRate: 14, surfaceArea: 95, inspiredO2: 21 },
      },
      {
        id: 'altitude',
        title: { en: 'High Altitude Hypoxia', hi: 'उच्च ऊँचाई (हाइपोक्सिया)' },
        badge: { en: 'Low FiO₂', hi: 'कम ऑक्सीजन' },
        description: {
          en: 'Thin mountain air (12% O₂ equiv) triggers rapid compensatory hyperventilation (28/min).',
          hi: 'पहाड़ों की पतली हवा (12% O₂) से तेज़ साँस (28/min) चलती है, फिर भी SpO₂ गिरता है।',
        },
        values: { breathingRate: 28, surfaceArea: 95, inspiredO2: 12 },
      },
      {
        id: 'emphysema',
        title: { en: 'Emphysema + O₂ Therapy', hi: 'वातस्फीति + ऑक्सीजन थेरेपी' },
        badge: { en: 'Reduced Area', hi: 'कम सतह' },
        description: {
          en: 'Damaged alveolar walls (35% area) trap CO₂; supplemental 55% O₂ rescues SpO₂.',
          hi: 'क्षतिग्रस्त कूपिकाओं (35% क्षेत्र) में CO₂ फँसती है; 55% O₂ से SpO₂ संभलता है।',
        },
        values: { breathingRate: 22, surfaceArea: 35, inspiredO2: 55 },
      },
    ],
    inBrief: {
      whatHappens: {
        en: 'According to Fick’s Law of Diffusion, gases cross the ultra-thin (~0.5 μm) alveolar-capillary membrane passively down their partial pressure gradients: O₂ diffuses from alveolus (PO₂ ≈ 104 mmHg) into venous blood (PO₂ ≈ 40 mmHg), while CO₂ diffuses out (45 → 40 mmHg).',
        hi: 'फ़िक के विसरण नियम के अनुसार गैसें पतली (~0.5 μm) श्वसन झिल्ली के पार आंशिक दाब प्रवणता से जाती हैं: O₂ कूपिका (104 mmHg) से रक्त (40 mmHg) में और CO₂ रक्त (45 mmHg) से कूपिका (40 mmHg) में जाती है।',
      },
      whyItMatters: {
        en: 'CO₂ is ~20× more soluble in plasma than O₂, yet alveolar destruction (emphysema) or fluid buildup (pneumonia) cuts surface area and thickens the diffusion path, leading to hypoxemia and hypercapnia.',
        hi: 'CO₂ की घुलनशीलता O₂ से 20 गुना अधिक है, फिर भी कूपिका क्षति (Emphysema) से सतह क्षेत्र घटने पर रक्त में ऑक्सीजन कम (Hypoxemia) हो जाती है।',
      },
      homeostasis: {
        en: 'Central chemoreceptors in the medulla are exquisitely sensitive to arterial PaCO₂ (via H⁺ in CSF). Hyperventilating blows off too much CO₂ (respiratory alkalosis), whereas hypoventilating retains CO₂ (respiratory acidosis).',
        hi: 'मेडुला के रसायनग्राही रक्त में PaCO₂ के प्रति अत्यंत संवेदनशील होते हैं। बहुत तेज़ साँस से CO₂ अत्यधिक घटती है (क्षारीयता), और धीमी साँस से CO₂ बढ़ती है (अम्लीयता)।',
      },
      examTakeaway: {
        en: 'NEET Classic: Oxygen-Hemoglobin Dissociation Curve is Sigmoid (S-shaped); Bohr Effect = high CO₂/H⁺/temp shifts curve RIGHT (facilitating O₂ unloading to active tissues). Surfactant secreted by Type II pneumocytes prevents alveolar collapse.',
        hi: 'NEET मुख्य बिंदु: ऑक्सीजन-हीमोग्लोबिन वियोजन वक्र सिग्मॉइड (S-आकार) होता है; बोहर प्रभाव (अधिक CO₂/H⁺/तापमान) वक्र को दाईं ओर खिसकाकर ऊतकों को अधिक O₂ देता है।',
      },
    },
    quiz: [
      {
        question: {
          en: 'According to Fick’s Law of Diffusion, what happens when alveolar surface area drops by 60% in emphysema?',
          hi: 'फ़िक के विसरण नियम के अनुसार, वातस्फीति (Emphysema) में कूपिका सतह क्षेत्र 60% घटने पर क्या होता है?',
        },
        options: {
          en: [
            'Gas diffusion rate increases proportionally',
            'Gas diffusion rate drops sharply, lowering arterial PaO₂',
            'Hemoglobin affinity for CO₂ becomes infinite',
            'Breathing rate automatically drops to zero',
          ],
          hi: [
            'गैस विसरण दर आनुपातिक रूप से बढ़ जाती है',
            'गैस विसरण दर तेजी से घटती है और धमनी PaO₂ कम हो जाता है',
            'CO₂ के लिए हीमोग्लोबिन की बंधुता अनंत हो जाती है',
            'श्वसन दर शून्य हो जाती है',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Diffusion rate is directly proportional to Surface Area × Pressure Gradient / Thickness. Losing alveolar walls shrinks surface area and impairs oxygenation.',
          hi: 'विसरण दर सतह क्षेत्रफल के सीधे समानुपाती होती है। कूपिका दीवारें टूटने से सतह क्षेत्र घटता है और ऑक्सीजन विनिमय कम होता है।',
        },
      },
      {
        question: {
          en: 'What is the primary chemical stimulus that normally drives the brain’s respiratory center to increase breathing rate?',
          hi: 'मस्तिष्क के श्वसन केंद्र को साँस लेने की गति बढ़ाने के लिए मुख्य रासायनिक संकेत क्या होता है?',
        },
        options: {
          en: [
            'Rise in blood N₂ levels',
            'Rise in arterial PaCO₂ and H⁺ ions',
            'Slight drop in PaO₂ from 98 to 92 mmHg',
            'Increase in alveolar surfactant',
          ],
          hi: [
            'रक्त में N₂ स्तर बढ़ना',
            'धमनी PaCO₂ और H⁺ आयनों का बढ़ना',
            'PaO₂ का 98 से 92 mmHg तक हल्का गिरना',
            'कूपिका सर्फेक्टेंट का बढ़ना',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Central chemoreceptors primarily monitor CO₂ (which crosses the blood-brain barrier and forms H⁺), making PaCO₂ the dominant minute-to-minute breathing driver.',
          hi: 'केंद्रीय रसायनग्राही मुख्य रूप से रक्त में CO₂ (जो H⁺ बनाता है) के स्तर पर प्रतिक्रिया करते हैं।',
        },
      },
      {
        question: {
          en: 'Which alveolar cell type secretes pulmonary surfactant to reduce surface tension and prevent alveolar collapse?',
          hi: 'कौन-सी कूपिका कोशिकाएँ पृष्ठ तनाव कम करने और कूपिका को पिचकने से बचाने के लिए सर्फेक्टेंट स्रावित करती हैं?',
        },
        options: {
          en: [
            'Type I squamous pneumocytes',
            'Type II cuboidal pneumocytes',
            'Alveolar macrophages',
            'Goblet cells of the trachea',
          ],
          hi: [
            'टाइप I शल्की न्यूमोसाइट्स',
            'टाइप II घनाकार न्यूमोसाइट्स',
            'कूपिका मैक्रोफेज',
            'श्वासनली की गॉब्लेट कोशिकाएँ',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Type I pneumocytes form the thin gas-exchange wall, while Type II pneumocytes secrete phospholipid surfactant.',
          hi: 'टाइप I कोशिकाएँ गैस विनिमय झिल्ली बनाती हैं, जबकि टाइप II न्यूमोसाइट्स सर्फेक्टेंट स्रावित करते हैं।',
        },
      },
    ],
  },
  {
    id: 'enzyme',
    iconName: 'FlaskConical',
    accent: 'amber',
    category: { en: 'Molecular Biology', hi: 'आणविक जीव विज्ञान (Molecular Biology)' },
    difficulty: { en: 'Advanced', hi: 'उच्च' },
    readTime: { en: '~6 mins', hi: '~6 मिनट' },
    title: {
      en: 'Enzyme Kinetics (Lock & Key + Inhibition)',
      hi: 'एंजाइम बलगतिकी (ताला-चाबी एवं अवरोधन)',
    },
    analogy: {
      en: 'Enzymes are specialized assembly-line robots whose claws (active sites) fit only one substrate part. Adding more parts speeds production until all robots are busy (Vmax). Decoy parts (competitive inhibitors) jam the claws—unless you flood the belt with real parts—while extreme heat melts the robots (denaturation).',
      hi: 'एंजाइम विशेष असेंबली-लाइन रोबोट जैसे हैं जिनके सक्रिय स्थल (Active Site) केवल विशेष सबस्ट्रेट से जुड़ते हैं। अधिक सबस्ट्रेट डालने पर गति बढ़ती है जब तक सभी रोबोट व्यस्त न हो जाएँ (Vmax)। नकली हिस्से (प्रतिस्पर्धी अवरोधक) इन्हें जाम करते हैं, जबकि अत्यधिक गर्मी रोबोट की बनावट पिघला देती है (Denaturation)।',
    },
    sliders: [
      {
        key: 'substrate',
        min: 0,
        max: 100,
        step: 1,
        unit: 'mM',
        label: { en: 'Substrate Conc. [S]', hi: 'सबस्ट्रेट सांद्रता [S]' },
        description: {
          en: 'Concentration of reactant molecules colliding with enzyme active sites.',
          hi: 'एंजाइम के सक्रिय स्थल से टकराने वाले अभिकारक अणुओं की सांद्रता।',
        },
        formatValue: (v) => `${v} mM`,
      },
      {
        key: 'temperature',
        min: 10,
        max: 70,
        step: 1,
        unit: '°C',
        label: { en: 'Temperature', hi: 'तापमान (°C)' },
        description: {
          en: 'Speeds collisions up to ~37–40°C optimum; unfolds 3D protein structure above 45°C.',
          hi: '~37–40°C तक टक्करें बढ़ाता है; 45°C के ऊपर प्रोटीन की 3D संरचना नष्ट (Denature) कर देता है।',
        },
        formatValue: (v, lang) =>
          v > 45
            ? `${v}°C (${lang === 'hi' ? 'विकृतीकरण!' : 'Denaturing!'})`
            : v >= 35 && v <= 41
            ? `${v}°C (${lang === 'hi' ? 'उत्तम' : 'Optimum'})`
            : `${v}°C`,
      },
      {
        key: 'inhibitor',
        min: 0,
        max: 100,
        step: 2,
        unit: 'mM',
        label: { en: 'Competitive Inhibitor [I]', hi: 'प्रतिस्पर्धी अवरोधक [I]' },
        description: {
          en: 'Structurally mimics substrate to block active sites, raising apparent Km.',
          hi: 'सबस्ट्रेट की नकल कर सक्रिय स्थल को रोकता है, जिससे आभासी Km बढ़ता है।',
        },
        formatValue: (v) => `${v} mM`,
      },
    ],
    presets: [
      {
        id: 'optimal',
        title: { en: 'Physiological Optimum', hi: 'शारीरिक उत्तम स्थिति' },
        badge: { en: '37°C Peak', hi: '37°C शिखर' },
        description: {
          en: '37°C, high substrate (60 mM), zero inhibitor → rapid product catalysis.',
          hi: '37°C, उच्च सबस्ट्रेट (60 mM), शून्य अवरोधक → तीव्र उत्पाद निर्माण।',
        },
        values: { substrate: 60, temperature: 37, inhibitor: 0 },
      },
      {
        id: 'competitive',
        title: { en: 'Competitive Inhibition', hi: 'प्रतिस्पर्धी अवरोधन' },
        badge: { en: 'High Km', hi: 'उच्च Km' },
        description: {
          en: '80 mM inhibitor crowds active sites; raise [S] toward 100 mM to outcompete it!',
          hi: '80 mM अवरोधक सक्रिय स्थलों को घेरता है; इसे हराने के लिए [S] को 100 mM तक बढ़ाएँ!',
        },
        values: { substrate: 30, temperature: 37, inhibitor: 80 },
      },
      {
        id: 'denatured',
        title: { en: 'Thermal Denaturation', hi: 'तापीय विकृतीकरण (62°C)' },
        badge: { en: 'Active Site Lost', hi: 'सक्रिय स्थल नष्ट' },
        description: {
          en: '62°C breaks hydrogen bonds, unfolding active sites and collapsing V₀ near zero.',
          hi: '62°C पर हाइड्रोजन बंध टूटने से सक्रिय स्थल बिगड़ जाते हैं और गति लगभग शून्य हो जाती है।',
        },
        values: { substrate: 75, temperature: 62, inhibitor: 0 },
      },
    ],
    inBrief: {
      whatHappens: {
        en: 'Enzymes lower Activation Energy (Ea) by stabilizing the transition state inside a specific 3D active site. Reaction velocity V₀ follows a hyperbolic Michaelis-Menten curve: rising steeply with [S] at first, then plateauing at Vmax as all active sites become saturated.',
        hi: 'एंजाइम अपने 3D सक्रिय स्थल में संक्रमण अवस्था को स्थिर कर सक्रियण ऊर्जा (Ea) घटाते हैं। अभिक्रिया वेग V₀ माइकलिस-मेंटेन अतिपरवलय वक्र का पालन करता है और सभी स्थल भरने पर Vmax पर स्थिर हो जाता है।',
      },
      whyItMatters: {
        en: 'Competitive inhibitors (like statins or malonate on succinate dehydrogenase) compete for the active site—raising apparent Km while Vmax stays reachable at very high [S]. Heat denaturation destroys tertiary structure irreversibly.',
        hi: 'प्रतिस्पर्धी अवरोधक (जैसे स्टैटिन या सक्सिनेट डिहाइड्रोजनेज पर मैलोनेट) सक्रिय स्थल के लिए लड़ते हैं—जिससे आभासी Km बढ़ता है, पर अधिक [S] से Vmax पाया जा सकता है।',
      },
      homeostasis: {
        en: 'Human body fever above 41–42°C is life-threatening specifically because critical metabolic and neural enzymes begin losing tertiary folding, halting ATP synthesis.',
        hi: '41–42°C से ऊपर तेज बुखार जानलेवा होता है क्योंकि मस्तिष्क और कोशिकाओं के आवश्यक एंजाइम अपनी 3D संरचना खोने (Denature) लगते हैं।',
      },
      examTakeaway: {
        en: 'NEET Must-Know: Michaelis-Menten Equation V₀ = Vmax[S] / (Km + [S]). Km = substrate concentration at ½ Vmax (lower Km = HIGHER enzyme affinity). Competitive inhibition: Km INCREASES, Vmax UNCHANGED.',
        hi: 'NEET मुख्य सूत्र: V₀ = Vmax[S] / (Km + [S])। Km = ½ Vmax पर [S] (कम Km = अधिक बंधुता)। प्रतिस्पर्धी अवरोधन में Km बढ़ता है, पर Vmax अपरिवर्तित रहता है।',
      },
    },
    quiz: [
      {
        question: {
          en: 'How does a Competitive Inhibitor affect Michaelis-Menten kinetic parameters Km and Vmax?',
          hi: 'एक प्रतिस्पर्धी अवरोधक (Competitive Inhibitor) Km और Vmax को कैसे प्रभावित करता है?',
        },
        options: {
          en: [
            'Decreases Vmax; Km stays unchanged',
            'Increases apparent Km; Vmax remains unchanged',
            'Decreases both Km and Vmax',
            'Increases Vmax and decreases Km',
          ],
          hi: [
            'Vmax घटता है; Km अपरिवर्तित रहता है',
            'आभासी Km बढ़ता है; Vmax अपरिवर्तित रहता है',
            'Km और Vmax दोनों घटते हैं',
            'Vmax बढ़ता है और Km घटता है',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Competitive inhibitors bind reversibly to the active site. High enough substrate [S] can outcompete the inhibitor to still reach Vmax, so only apparent Km increases.',
          hi: 'अधिक सबस्ट्रेट [S] अवरोधक को हटाकर फिर भी Vmax प्राप्त कर सकता है, इसलिए केवल आभासी Km बढ़ता है और Vmax समान रहता है।',
        },
      },
      {
        question: {
          en: 'Why does human enzyme activity plunge sharply above 45–55°C despite faster molecular collisions?',
          hi: 'अणुओं की तेज टक्करों के बावजूद 45–55°C से ऊपर मानव एंजाइम सक्रियता तेजी से क्यों गिरती है?',
        },
        options: {
          en: [
            'Substrate molecules freeze at 50°C',
            'Thermal energy breaks weak H-bonds/ionic bonds, denaturing the 3D active site',
            'Enzymes convert into competitive inhibitors',
            'Km drops to zero',
          ],
          hi: [
            '50°C पर सबस्ट्रेट जम जाते हैं',
            'ऊष्मीय ऊर्जा कमजोर हाइड्रोजन/आयनिक बंध तोड़कर 3D सक्रिय स्थल को विकृत (Denature) कर देती है',
            'एंजाइम अवरोधक में बदल जाते हैं',
            'Km शून्य हो जाता है',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: 'Excess heat disrupts non-covalent interactions stabilizing the protein’s tertiary structure, unfolding the active site so substrate can no longer bind.',
          hi: 'अत्यधिक गर्मी प्रोटीन की तृतीयक संरचना (tertiary structure) को बनाए रखने वाले बंध तोड़ देती है।',
        },
      },
      {
        question: {
          en: 'What does a LOW Km value indicate about an enzyme-substrate pair?',
          hi: 'किसी एंजाइम-सबस्ट्रेट जोड़े के लिए कम (LOW) Km मान क्या दर्शाता है?',
        },
        options: {
          en: [
            'High affinity of the enzyme for its substrate',
            'Very low affinity; requires massive substrate to react',
            'The enzyme is completely denatured',
            'Zero catalytic efficiency',
          ],
          hi: [
            'सबस्ट्रेट के प्रति एंजाइम की उच्च बंधुता (High Affinity)',
            'बहुत कम बंधुता; अधिक सबस्ट्रेट आवश्यक',
            'एंजाइम पूरी तरह विकृत है',
            'शून्य उत्प्रेरक दक्षता',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Km is the [S] needed to reach ½ Vmax. Reaching half-max speed with very little substrate means the enzyme binds its substrate very tightly (high affinity).',
          hi: 'Km वह सांद्रता है जिस पर गति ½ Vmax होती है। कम सांद्रता पर ही आधी गति मिल जाना उच्च बंधुता दर्शाता है।',
        },
      },
    ],
  },
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
