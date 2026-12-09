export const DEFAULT_PARAMS = {
  heartRate: 72,
  resistance: 1.0,
  oxygenIntake: 98,
};

export const CONFIG = {
  id: 'cardiac-cycle-ecg',
  tier: 'advance',
  order: 14,
  iconName: 'HeartPulse',
  accent: 'coral',
  category: { en: 'Body Fluids & Circulation', hi: 'शरीर द्रव तथा परिसंचरण' },
  difficulty: { en: 'Advance', hi: 'उच्च' },
  readTime: { en: '~5 mins', hi: '~5 मिनट' },
  title: {
    en: 'Cardiac Cycle, ECG & Blood Pressure',
    hi: 'हृदय चक्र, ECG और रक्तचाप (Blood Pressure)',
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
};
