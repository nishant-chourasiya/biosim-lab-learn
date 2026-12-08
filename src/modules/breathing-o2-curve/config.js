export const DEFAULT_PARAMS = {
  thoracicExpansion: 100,
  surfaceArea: 95,
  pCO2: 40,
};

export const CONFIG = {
  id: 'breathing-o2-curve',
  tier: 'intermediate',
  order: 12,
  iconName: 'Wind',
  accent: 'emerald',
  category: { en: 'Breathing & Exchange', hi: 'श्वसन और गैसों का विनिमय' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~6 mins', hi: '~6 मिनट' },
  title: {
    en: 'Breathing Mechanics & O₂ Dissociation Curve',
    hi: 'श्वसन यांत्रिकी एवं O₂ वियोजन वक्र (Bohr Shift)',
  },
  analogy: {
    en: 'Breathing works like a bicycle syringe: pulling the Diaphragm piston down expands chest volume so pressure drops below atmospheric air (Boyle’s Law), sucking air into 300 million alveoli. Inside blood, Hemoglobin acts like a smart taxi—in acidic, CO₂-rich working muscles (Bohr Shift Right), taxis unlock their doors to dump O₂ faster!',
    hi: 'श्वसन एक सिरिंज जैसा है: डायाफ्राम के नीचे जाने से वक्ष आयतन बढ़ता है और दबाव घटता है (बॉयल का नियम), जिससे हवा अंदर खिंचती है। रक्त में हीमोग्लोबिन स्मार्ट टैक्सी जैसा है—सक्रिय मांसपेशियों में अधिक CO₂/अम्लता (Bohr दायाँ विस्थापन) होने पर यह तेजी से ऑक्सीजन उतारती है!',
  },
  sliders: [
    {
      key: 'thoracicExpansion',
      min: 50,
      max: 150,
      step: 5,
      unit: '%',
      label: { en: 'Diaphragm / Thoracic Expansion', hi: 'डायाफ्राम / वक्षीय विस्तार' },
      description: {
        en: 'Controls tidal volume & intrapulmonary negative pressure swing (Boyle’s Law).',
        hi: 'ज्वारीय आयतन व अंतःफुफ्फुसीय ऋणात्मक दाब को नियंत्रित करता है (बॉयल का नियम)।',
      },
      formatValue: (v) => `${v}% (${Math.round((v / 100) * 500)} mL)`,
    },
    {
      key: 'surfaceArea',
      min: 20,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Alveolar Surface Area', hi: 'कूपिका सतह क्षेत्रफल' },
      description: {
        en: 'Respiratory membrane integrity (100% healthy vs <45% emphysema damage).',
        hi: 'श्वसन झिल्ली क्षेत्र (100% स्वस्थ बनाम <45% वातस्फीति/Emphysema क्षति)।',
      },
      formatValue: (v, lang) =>
        v >= 80
          ? `${v}% (${lang === 'hi' ? 'स्वस्थ' : 'Healthy'})`
          : `${v}% (${lang === 'hi' ? 'क्षतिग्रस्त' : 'Damaged'})`,
    },
    {
      key: 'pCO2',
      min: 20,
      max: 80,
      step: 2,
      unit: 'mmHg',
      label: { en: 'Blood pCO₂ / H⁺ (Bohr Shift)', hi: 'रक्त pCO₂ / H⁺ (बोहर विस्थापन)' },
      description: {
        en: 'High pCO₂ (>45 mmHg) shifts O₂-Hb curve RIGHT (higher P₅₀, easier O₂ unloading).',
        hi: 'उच्च pCO₂ (>45 mmHg) वक्र को दाईं ओर खिसकाता है (अधिक P₅₀, ऊतकों को आसान O₂ मुक्ति)।',
      },
      formatValue: (v, lang) =>
        v > 46
          ? `${v} mmHg (${lang === 'hi' ? 'दायाँ शिफ्ट' : 'Right Shift'})`
          : v < 34
          ? `${v} mmHg (${lang === 'hi' ? 'बायाँ शिफ्ट' : 'Left Shift'})`
          : `${v} mmHg`,
    },
  ],
  presets: [
    {
      id: 'normal_quiet',
      title: { en: 'Normal Quiet Breathing', hi: 'सामान्य शांत श्वसन' },
      badge: { en: 'P₅₀ = 26.8', hi: 'संतुलित' },
      description: {
        en: '100% thoracic expansion (500 mL), 95% area, pCO₂ 40 mmHg → 97% Hb saturation.',
        hi: '500 mL टाइडल वॉल्यूम, 95% सतह, 40 mmHg pCO₂ → 97% हीमोग्लोबिन संतृप्ति।',
      },
      values: { thoracicExpansion: 100, surfaceArea: 95, pCO2: 40 },
    },
    {
      id: 'exercise_bohr',
      title: { en: 'Metabolically Active Muscle (Bohr)', hi: 'व्यायाम / सक्रिय ऊतक (Bohr प्रभाव)' },
      badge: { en: 'Right Shift', hi: 'दायाँ विस्थापन' },
      description: {
        en: 'Deep breathing (140%) + high tissue pCO₂ (68 mmHg) shifts curve right to unload O₂!',
        hi: 'गहरी साँस (140%) + उच्च pCO₂ (68 mmHg) से वक्र दाईं ओर खिसककर ऊतकों को अधिक O₂ देता है।',
      },
      values: { thoracicExpansion: 140, surfaceArea: 95, pCO2: 68 },
    },
    {
      id: 'emphysema_hypoxia',
      title: { en: 'Emphysema + Hypercapnia', hi: 'वातस्फीति + CO₂ संचय' },
      badge: { en: 'Low PaO₂', hi: 'कम PaO₂' },
      description: {
        en: 'Damaged alveoli (35%) + weak expansion (65%) + retained CO₂ (64 mmHg).',
        hi: 'क्षतिग्रस्त कूपिका (35%) व कम विस्तार से रक्त में ऑक्सीजन गिरती है और CO₂ बढ़ती है।',
      },
      values: { thoracicExpansion: 65, surfaceArea: 35, pCO2: 64 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Diaphragm contraction increases thoracic volume, dropping intrapulmonary pressure below atmospheric pressure (758 vs 760 mmHg) to pull air in. Across alveoli, O₂ diffuses down its gradient onto Hemoglobin, producing the classic Sigmoid (S-shaped) O₂-Hb Dissociation Curve.',
      hi: 'डायाफ्राम संकुचन से वक्ष आयतन बढ़ता है और फेफड़ों का दाब वायुमंडलीय दाब से कम होकर हवा अंदर खींचता है। हीमोग्लोबिन से O₂ का जुड़ना सिग्मॉइड (S-आकार) वियोजन वक्र बनाता है।',
    },
    whyItMatters: {
      en: 'The Bohr Effect shifts the sigmoid curve RIGHT when pCO₂, H⁺ (low pH), 2,3-BPG, or temperature rise—raising P₅₀ so active muscles strip oxygen off hemoglobin much more easily.',
      hi: 'बोहर प्रभाव के कारण pCO₂, H⁺ या तापमान बढ़ने पर वक्र दाईं ओर खिसकता है, जिससे सक्रिय मांसपेशियों को अधिक O₂ मिलती है।',
    },
    homeostasis: {
      en: 'Meanwhile, high fetal hemoglobin (HbF) affinity and low tissue pCO₂/temp shift the curve LEFT—helping blood load O₂ in the lungs or placenta.',
      hi: 'कम pCO₂ या भ्रूणीय हीमोग्लोबिन (HbF) वक्र को बाईं ओर रखते हैं, जिससे फेफड़ों व प्लेसेंटा में O₂ तेजी से जुड़ती है।',
    },
    examTakeaway: {
      en: 'NEET Classic: Normal Oxygen-Hb curve is Sigmoid; 100 mL oxygenated blood delivers ~5 mL O₂ to tissues at rest (15 mL in strenuous exercise). High pCO₂ / Low pH / High Temp = RIGHT shift (Bohr effect); Fetal HbF = LEFT shift.',
      hi: 'NEET मुख्य बिंदु: वक्र सिग्मॉइड (S-आकार) होता है। 100 mL रक्त विश्राम में ~5 mL O₂ ऊतकों को देता है। उच्च pCO₂ / कम pH / उच्च ताप = दायाँ विस्थापन (Bohr प्रभाव)।',
    },
  },
  quiz: [
    {
      question: {
        en: 'Which condition shifts the Oxygen-Hemoglobin Dissociation Curve to the RIGHT (Bohr Effect)?',
        hi: 'निम्न में से कौन-सी स्थिति ऑक्सीजन-हीमोग्लोबिन वियोजन वक्र को दाईं ओर (Bohr Effect) खिसकाती है?',
      },
      options: {
        en: [
          'Low pCO₂, High pH, Low temperature',
          'High pCO₂, High H⁺ (Low pH), High temperature',
          'Presence of Fetal Hemoglobin (HbF)',
          'Carbon monoxide binding',
        ],
        hi: [
          'कम pCO₂, उच्च pH, कम तापमान',
          'उच्च pCO₂, उच्च H⁺ (कम pH), उच्च तापमान',
          'भ्रूणीय हीमोग्लोबिन (HbF)',
          'कार्बन मोनोऑक्साइड जुड़ना',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Metabolically active tissues produce CO₂, H⁺, and heat—decreasing Hb affinity for O₂ (Right shift, higher P₅₀) so more O₂ is unloaded.',
        hi: 'सक्रिय ऊतकों में उच्च pCO₂, H⁺ और ताप के कारण Hb की O₂ बंधुता घटती है (दायाँ विस्थापन) और अधिक O₂ मुक्त होती है।',
      },
    },
    {
      question: {
        en: 'Inspiration (breathing in) occurs when diaphragm contraction causes intrapulmonary pressure to become:',
        hi: 'अंतःश्वसन (साँस अंदर लेना) तब होता है जब डायाफ्राम के संकुचन से फेफड़ों का दाब हो जाता है:',
      },
      options: {
        en: [
          'Higher than atmospheric pressure',
          'Equal to atmospheric pressure',
          'Negative (lower) relative to atmospheric pressure',
          'Zero mmHg absolute',
        ],
        hi: [
          'वायुमंडलीय दाब से अधिक',
          'वायुमंडलीय दाब के बराबर',
          'वायुमंडलीय दाब से कम (ऋणात्मक)',
          'शून्य mmHg',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'By Boyle’s Law (P₁V₁ = P₂V₂), increasing thoracic volume lowers intrapulmonary pressure below 760 mmHg, drawing air inward.',
        hi: 'बॉयल के नियम से आयतन बढ़ने पर दाब वायुमंडलीय दाब से कम हो जाता है और हवा अंदर खिंचती है।',
      },
    },
    {
      question: {
        en: 'Why is the normal Oxygen-Hemoglobin Dissociation Curve Sigmoid (S-shaped)?',
        hi: 'सामान्य ऑक्सीजन-हीमोग्लोबिन वियोजन वक्र S-आकार (Sigmoid) का क्यों होता है?',
      },
      options: {
        en: [
          'Cooperative binding of O₂ to the 4 heme subunits of Hemoglobin',
          'Non-specific dissolution of O₂ in plasma',
          'Surfactant digestion in alveoli',
          'Complete lack of iron in Hb',
        ],
        hi: [
          'हीमोग्लोबिन की 4 उप-इकाइयों में O₂ का सहकारी बंधन (Cooperative Binding)',
          'प्लाज्मा में O₂ का साधारण घुलना',
          'कूपिकाओं में सर्फेक्टेंट का टूटना',
          'Hb में लोहे की कमी',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Binding of the first O₂ molecule induces a conformational change (T→R state) that increases affinity for subsequent O₂ molecules.',
        hi: 'पहला O₂ अणु जुड़ने पर हीमोग्लोबिन की संरचना बदलती है जिससे अगले O₂ अणु और आसानी से जुड़ते हैं।',
      },
    },
  ],
};
