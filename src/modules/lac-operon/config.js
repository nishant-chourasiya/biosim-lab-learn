export const DEFAULT_PARAMS = {
  lactoseLevel: 75,
  glucoseLevel: 15,
  repressorStrength: 80,
};

export const CONFIG = {
  id: 'lac-operon',
  tier: 'intermediate',
  order: 9,
  iconName: 'ToggleRight',
  accent: 'amber',
  category: { en: 'Molecular Biology', hi: 'आणविक जीव विज्ञान' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~5 mins', hi: '~5 मिनट' },
  title: {
    en: 'Lac Operon Gene Regulation',
    hi: 'लैक ओपेरॉन (Lac Operon) जीन नियमन',
  },
  analogy: {
    en: 'E. coli runs a dual-key factory for digesting lactose sugar: the brake (LacI Repressor) stays locked on the assembly line until Lactose arrives to pull the brake off; AND the gas pedal (cAMP-CAP) only floors it when preferred Glucose fuel runs empty!',
    hi: 'E. coli बैक्टीरिया लैक्टोज पचाने के लिए दोहरे नियंत्रण वाली फैक्ट्री चलाता है: जब तक लैक्टोज न आए, LacI रिप्रेसर ब्रेक लगाकर ऑपरेटर को बंद रखता है; और जब पसंदीदा ग्लूकोज खत्म होता है, तभी cAMP-CAP एक्सेलरेटर दबाकर तेज़ उत्पादन कराता है!',
  },
  sliders: [
    {
      key: 'lactoseLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Lactose (Inducer) Level', hi: 'लैक्टोज़ (प्रेरक) स्तर' },
      description: {
        en: 'Allolactose binds & inactivates LacI repressor, freeing the Operator site.',
        hi: 'एलोलैक्टोज़ LacI रिप्रेसर से जुड़कर उसे निष्क्रिय करता है और ऑपरेटर को मुक्त करता है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'glucoseLevel',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Glucose Level (Catabolite Repression)', hi: 'ग्लूकोज़ स्तर' },
      description: {
        en: 'High glucose lowers cAMP, disabling CAP positive activation even if lactose is high.',
        hi: 'अधिक ग्लूकोज़ cAMP घटाता है, जिससे लैक्टोज़ होने पर भी CAP सक्रियण धीमा रहता है।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'repressorStrength',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'LacI Repressor Affinity', hi: 'LacI रिप्रेसर क्षमता' },
      description: {
        en: 'Normal wild-type ~80%; <25% models a constitutive i⁻ repressor mutation.',
        hi: 'सामान्य ~80%; <25% स्थायी (Constitutive i⁻) उत्परिवर्तन दर्शाता है।',
      },
      formatValue: (v, lang) =>
        v < 25 ? `${v}% (${lang === 'hi' ? 'i⁻ उत्परिवर्तन' : 'i⁻ Mutant'})` : `${v}%`,
    },
  ],
  presets: [
    {
      id: 'max_on',
      title: { en: 'Lactose Present, Glucose Absent', hi: 'लैक्टोज़ उपस्थित, ग्लूकोज़ अनुपस्थित' },
      badge: { en: 'Maximal ON (100%)', hi: 'अधिकतम चालू' },
      description: {
        en: 'Repressor detached + high cAMP-CAP → maximal lacZ, lacY, lacA transcription!',
        hi: 'रिप्रेसर हटा + उच्च cAMP-CAP → lacZ, lacY, lacA का अधिकतम निर्माण!',
      },
      values: { lactoseLevel: 90, glucoseLevel: 10, repressorStrength: 80 },
    },
    {
      id: 'both_sugars',
      title: { en: 'Both Lactose & Glucose High', hi: 'लैक्टोज़ व ग्लूकोज़ दोनों उच्च' },
      badge: { en: 'Low Basal (~15%)', hi: 'कम अभिव्यक्ति' },
      description: {
        en: 'Glucose suppresses cAMP-CAP, so E. coli prefers glucose and keeps lacZ very low.',
        hi: 'ग्लूकोज़ के कारण cAMP कम रहता है, अतः बैक्टीरिया ग्लूकोज़ को प्राथमिकता देता है।',
      },
      values: { lactoseLevel: 85, glucoseLevel: 90, repressorStrength: 80 },
    },
    {
      id: 'repressed_off',
      title: { en: 'No Lactose (Operon OFF)', hi: 'लैक्टोज़ अनुपस्थित (ओपेरॉन बंद)' },
      badge: { en: 'Blocked (OFF)', hi: 'बंद (OFF)' },
      description: {
        en: 'Active LacI repressor locks onto Operator, blocking RNA Polymerase.',
        hi: 'सक्रिय LacI रिप्रेसर ऑपरेटर से चिपककर RNA पॉलीमरेज को रोक देता है।',
      },
      values: { lactoseLevel: 0, glucoseLevel: 50, repressorStrength: 85 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'The lacI regulator gene constitutively expresses Repressor protein. Without lactose, Repressor binds the Operator (O), sterically blocking RNA Polymerase from transcribing structural genes lacZ (β-galactosidase), lacY (permease), and lacA (transacetylase). When lactose (allolactose) binds the repressor, it falls off—and low glucose elevates cAMP to activate CAP, boosting transcription 50×.',
      hi: 'lacI जीन लगातार रिप्रेसर बनाता है। लैक्टोज़ के बिना यह ऑपरेटर से जुड़कर RNA पॉलीमरेज को रोकता है। लैक्टोज़ आने पर रिप्रेसर हटता है और कम ग्लूकोज़ में cAMP-CAP कॉम्प्लेक्स lacZ, lacY, lacA के अनुलेखन को 50 गुना बढ़ा देता है।',
    },
    whyItMatters: {
      en: 'Allows bacteria to avoid wasting ATP building lactose-digesting enzymes when lactose is absent or when energy-efficient glucose is abundant.',
      hi: 'यह बैक्टीरिया को लैक्टोज़ की अनुपस्थिति में या ग्लूकोज़ की उपस्थिति में अनावश्यक एंजाइम बनाने में ऊर्जा (ATP) बर्बाद करने से बचाता है।',
    },
    homeostasis: {
      en: 'Positive control (cAMP-CAP) and negative control (LacI repressor) form an AND-like biological logic gate: High Transcription = (Lactose Present) AND (Glucose Absent).',
      hi: 'सकारात्मक (cAMP-CAP) और नकारात्मक (LacI) नियंत्रण मिलकर एक जैविक लॉजिक गेट बनाते हैं: अधिकतम जीन सक्रियण = लैक्टोज़ उपस्थित AND ग्लूकोज़ अनुपस्थित।',
    },
    examTakeaway: {
      en: 'NEET Classic: Jacob & Monod model. lacZ = β-galactosidase (hydrolyzes lactose → glucose + galactose); lacY = permease; lacA = transacetylase. True inducer = Allolactose. Negative inducible operon!',
      hi: 'NEET मुख्य बिंदु: जैकब एवं मोनोड मॉडल। lacZ = β-गैलेक्टोसिडेज; lacY = परमीएज; lacA = ट्रांसएसीटाइलेज। वास्तविक प्रेरक (Inducer) = एलोलैक्टोज़।',
    },
  },
  quiz: [
    {
      question: {
        en: 'Under which cellular condition is transcription of the Lac Operon MAXIMAL?',
        hi: 'किस स्थिति में लैक ओपेरॉन का अनुलेखन अधिकतम (MAXIMAL) होता है?',
      },
      options: {
        en: [
          'High Glucose, High Lactose',
          'Low Glucose, High Lactose',
          'High Glucose, No Lactose',
          'Low Glucose, No Lactose',
        ],
        hi: [
          'उच्च ग्लूकोज़, उच्च लैक्टोज़',
          'कम ग्लूकोज़, उच्च लैक्टोज़',
          'उच्च ग्लूकोज़, लैक्टोज़ अनुपस्थित',
          'कम ग्लूकोज़, लैक्टोज़ अनुपस्थित',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'High lactose removes the LacI repressor, and low glucose raises cAMP to activate CAP-mediated promoter recruitment of RNA Polymerase.',
        hi: 'उच्च लैक्टोज़ रिप्रेसर को हटाता है और कम ग्लूकोज़ cAMP बढ़ाकर CAP सक्रियण द्वारा अधिकतम अनुलेखन कराता है।',
      },
    },
    {
      question: {
        en: 'What enzyme is encoded by the lacY structural gene?',
        hi: 'lacY संरचनात्मक जीन द्वारा कौन-सा एंजाइम/प्रोटीन बनता है?',
      },
      options: {
        en: [
          'β-galactosidase',
          'Permease (increases cell permeability to β-galactosides)',
          'Transacetylase',
          'LacI Repressor protein',
        ],
        hi: [
          'β-गैलेक्टोसिडेज',
          'परमीएज (कोशिका में लैक्टोज़ प्रवेश बढ़ाता है)',
          'ट्रांसएसीटाइलेज',
          'LacI रिप्रेसर प्रोटीन',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'lacZ codes for β-galactosidase, lacY codes for permease, and lacA codes for transacetylase.',
        hi: 'lacZ से β-गैलेक्टोसिडेज, lacY से परमीएज, और lacA से ट्रांसएसीटाइलेज बनता है।',
      },
    },
    {
      question: {
        en: 'In the Lac Operon, which molecule acts as the actual inducer that binds and inactivates the LacI repressor?',
        hi: 'लैक ओपेरॉन में कौन-सा अणु वास्तविक प्रेरक (Inducer) के रूप में LacI रिप्रेसर से जुड़कर उसे निष्क्रिय करता है?',
      },
      options: {
        en: ['Glucose', 'Allolactose', 'cAMP', 'Pyruvate'],
        hi: ['ग्लूकोज़', 'एलोलैक्टोज़ (Allolactose)', 'cAMP', 'पाइरूवेट'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Allolactose (an isomer of lactose) binds the allosteric site on the LacI repressor, changing its shape so it cannot bind the Operator.',
        hi: 'एलोलैक्टोज़ रिप्रेसर के एलोस्टेरिक स्थल से जुड़कर उसकी आकृति बदल देता है जिससे वह ऑपरेटर पर नहीं चिपक पाता।',
      },
    },
  ],
};
