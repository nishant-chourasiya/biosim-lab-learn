export const DEFAULT_PARAMS = {
  pituitaryDrive: 55,
  glandResponsiveness: 80,
  feedbackSensitivity: 75,
};

export const CONFIG = {
  id: 'hormonal-feedback',
  tier: 'intermediate',
  order: 10,
  iconName: 'RefreshCw',
  accent: 'amber',
  category: { en: 'Chemical Coordination', hi: 'रासायनिक समन्वय तथा एकीकरण' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~5 mins', hi: '~5 मिनट' },
  title: {
    en: 'Hormonal Feedback Loops (HPT Axis)',
    hi: 'हार्मोनल फीडबैक लूप (अंतःस्रावी होमियोस्टैसिस)',
  },
  analogy: {
    en: 'Endocrine feedback works just like a room thermostat connected to a heater. When room temperature (Thyroxine T₄) drops, the thermostat (Pituitary TSH) blasts the heater; once the room warms to target, the heat itself signals the thermostat to dial back—keeping body metabolism steady unless the sensor breaks.',
    hi: 'हार्मोनल नकारात्मक फीडबैक कमरे के थर्मोस्टेट और हीटर जैसा है। जब हार्मोन (T₄) घटता है, पिट्यूटरी ग्रंथि (TSH) हीटर तेज़ करती है; जैसे ही स्तर सामान्य होता है, बढ़ा हुआ T₄ स्वयं पिट्यूटरी को धीमा होने का संकेत देता है—जब तक कि सेंसर या ग्रंथि खराब न हो जाए।',
  },
  sliders: [
    {
      key: 'pituitaryDrive',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Hypothalamus / Pituitary Drive', hi: 'हाइपोथैलेमस / पिट्यूटरी प्रेरणा' },
      description: {
        en: 'Baseline TRH → TSH stimulation from the Hypothalamic-Pituitary axis.',
        hi: 'हाइपोथैलेमस-पिट्यूटरी अक्ष से आने वाला प्रारंभिक TRH → TSH उद्दीपन।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'glandResponsiveness',
      min: 10,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Target Gland Capacity (Thyroid)', hi: 'लक्ष्य ग्रंथि क्षमता (थायरॉइड)' },
      description: {
        en: 'Efficiency of thyroid follicles producing T₃/T₄ in response to TSH.',
        hi: 'TSH के प्रति प्रतिक्रिया में थायरॉइड द्वारा T₃/T₄ बनाने की क्षमता।',
      },
      formatValue: (v) => `${v}%`,
    },
    {
      key: 'feedbackSensitivity',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      label: { en: 'Negative Feedback Sensitivity', hi: 'नकारात्मक फीडबैक संवेदनशीलता' },
      description: {
        en: 'How strongly target hormone T₄ suppresses Pituitary TSH release.',
        hi: 'लक्ष्य हार्मोन T₄ द्वारा पिट्यूटरी TSH स्राव को रोकने की संवेदनशीलता।',
      },
      formatValue: (v) => `${v}%`,
    },
  ],
  presets: [
    {
      id: 'euthyroid',
      title: { en: 'Balanced Homeostasis (Euthyroid)', hi: 'संतुलित होमियोस्टैसिस (सामान्य)' },
      badge: { en: 'Stable Loop', hi: 'संतुलित' },
      description: {
        en: 'Strong feedback (75%) stabilizes T₄ & TSH right inside the healthy setpoint.',
        hi: 'उच्च फीडबैक (75%) से T₄ और TSH दोनों स्वस्थ सीमा में स्थिर रहते हैं।',
      },
      values: { pituitaryDrive: 55, glandResponsiveness: 80, feedbackSensitivity: 75 },
    },
    {
      id: 'hypothyroid',
      title: { en: 'Primary Hypothyroidism (Goiter)', hi: 'प्राथमिक हाइपोथायरॉइडिज़्म (घेंघा)' },
      badge: { en: 'Low T₄, High TSH', hi: 'कम T₄, उच्च TSH' },
      description: {
        en: 'Failing thyroid (20% capacity) drops T₄ → lost negative feedback spikes TSH!',
        hi: 'कमज़ोर थायरॉइड (20%) से T₄ गिरता है और नकारात्मक फीडबैक न मिलने से TSH बहुत बढ़ जाता है!',
      },
      values: { pituitaryDrive: 70, glandResponsiveness: 20, feedbackSensitivity: 80 },
    },
    {
      id: 'hyperthyroid',
      title: { en: 'Lost Feedback (Hyperthyroid)', hi: 'फीडबैक विफलता (हाइपरथायरॉइड)' },
      badge: { en: 'Excess T₄', hi: 'अत्यधिक T₄' },
      description: {
        en: 'Zero feedback sensitivity (5%) + high drive (90%) causes runaway hormone excess.',
        hi: 'फीडबैक टूटने (5%) से पिट्यूटरी व थायरॉइड दोनों अनियंत्रित रूप से सक्रिय रहते हैं।',
      },
      values: { pituitaryDrive: 90, glandResponsiveness: 95, feedbackSensitivity: 5 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'The Hypothalamus secretes releasing hormones (TRH), stimulating the Anterior Pituitary to secrete tropic hormone (TSH), which drives the Target Gland (Thyroid) to release T₃/T₄. Rising T₃/T₄ inhibits both Hypothalamus and Pituitary (Negative Feedback), locking levels near setpoint.',
      hi: 'हाइपोथैलेमस TRH स्रावित करता है जो अग्र पिट्यूटरी से TSH निकलवाता है। TSH थायरॉइड से T₃/T₄ बनवाता है। बढ़ा हुआ T₃/T₄ वापस हाइपोथैलेमस व पिट्यूटरी को रोकता है (नकारात्मक फीडबैक)।',
    },
    whyItMatters: {
      en: 'Doctors distinguish Primary vs Secondary endocrine disorders using feedback logic: low T₄ + HIGH TSH indicates thyroid failure (e.g., iodine deficiency goiter), whereas low T₄ + LOW TSH indicates pituitary failure.',
      hi: 'चिकित्सक इसी नियम से रोग पहचानते हैं: कम T₄ + उच्च TSH = थायरॉइड विफलता (घेंघा), जबकि कम T₄ + कम TSH = पिट्यूटरी विफलता।',
    },
    homeostasis: {
      en: 'While 99% of endocrine loops use Negative Feedback for stability, rare Positive Feedback loops (like Oxytocin during childbirth or LH surge before ovulation) amplify signals to completion.',
      hi: 'अधिकांश हार्मोन नकारात्मक फीडबैक से चलते हैं, पर प्रसव में ऑक्सीटोसिन और अंडोत्सर्ग से पहले LH सर्ज सकारात्मक फीडबैक के उदाहरण हैं।',
    },
    examTakeaway: {
      en: 'NEET Classic: Iodine deficiency → low Thyroxine → loss of negative feedback → elevated TSH → thyroid gland hypertrophy (Simple Goiter). LH surge (positive feedback by peak estrogen) triggers ovulation on Day 14.',
      hi: 'NEET मुख्य बिंदु: आयोडीन कमी → कम थायरॉक्सिन → नकारात्मक फीडबैक समाप्त → उच्च TSH → थायरॉइड का बढ़ना (सरल घेंघा)।',
    },
  },
  quiz: [
    {
      question: {
        en: 'In iodine-deficiency goiter, why does the thyroid gland enlarge?',
        hi: 'आयोडीन की कमी से होने वाले घेंघा (Goiter) में थायरॉइड ग्रंथि का आकार क्यों बढ़ जाता है?',
      },
      options: {
        en: [
          'Low T₃/T₄ removes negative feedback, causing chronically high Pituitary TSH stimulation',
          'Excess T₄ stimulates thyroid cell division directly',
          'Pituitary stops secreting TSH completely',
          'Aldosterone enlarges neck muscles',
        ],
        hi: [
          'कम T₃/T₄ से नकारात्मक फीडबैक हट जाता है और अत्यधिक TSH ग्रंथि को उत्तेजित करता रहता है',
          'अधिक T₄ सीधे कोशिका विभाजन करता है',
          'पिट्यूटरी TSH बनाना बंद कर देती है',
          'एल्डोस्टेरॉन गर्दन की मांसपेशी बढ़ाता है',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Without iodine, T₃/T₄ synthesis drops. Low blood T₄ fails to inhibit the pituitary, so TSH stays persistently elevated and induces thyroid hyperplasia.',
        hi: 'आयोडीन बिना T₄ कम बनता है, जिससे पिट्यूटरी पर ब्रेक नहीं लगता और लगातार उच्च TSH थायरॉइड को फुला देता है।',
      },
    },
    {
      question: {
        en: 'Which of the following is an example of a POSITIVE endocrine feedback loop?',
        hi: 'निम्नलिखित में से कौन-सा सकारात्मक (Positive) हार्मोनल फीडबैक का उदाहरण है?',
      },
      options: {
        en: [
          'Thyroxine suppressing TSH',
          'Insulin lowering blood glucose',
          'Oxytocin intensifying uterine contractions during parturition',
          'Cortisol inhibiting ACTH',
        ],
        hi: [
          'थायरॉक्सिन द्वारा TSH को रोकना',
          'इंसुलिन द्वारा रक्त शर्करा कम करना',
          'प्रसव के दौरान ऑक्सीटोसिन द्वारा गर्भाशय संकुचन को और तेज़ करना',
          'कॉर्टिसोल द्वारा ACTH को रोकना',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'Cervical stretch triggers oxytocin release, causing stronger contractions and even more oxytocin until delivery completes.',
        hi: 'प्रसव के समय ऑक्सीटोसिन संकुचन बढ़ाता है और संकुचन और अधिक ऑक्सीटोसिन स्रावित कराते हैं।',
      },
    },
    {
      question: {
        en: 'Lab results show VERY HIGH T₄ and VERY LOW (suppressed) TSH. Where is the defect most likely located?',
        hi: 'जाँच में T₄ बहुत अधिक और TSH बहुत कम (दबा हुआ) है। समस्या कहाँ होने की संभावना है?',
      },
      options: {
        en: [
          'Overactive Thyroid Gland (Primary Hyperthyroidism, e.g., Graves’ disease)',
          'Hypothalamic failure',
          'Severe iodine deficiency',
          'Zero kidney filtration',
        ],
        hi: [
          'अतिसक्रिय थायरॉइड ग्रंथि (प्राथमिक हाइपरथायरॉइडिज़्म)',
          'हाइपोथैलेमस विफलता',
          'गंभीर आयोडीन की कमी',
          'शून्य वृक्क निस्यंदन',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Autonomous thyroid hormone overproduction suppresses pituitary TSH via intact negative feedback—classic primary hyperthyroidism.',
        hi: 'थायरॉइड से अत्यधिक T₄ बनने पर सक्रिय नकारात्मक फीडबैक के कारण पिट्यूटरी TSH को दबा देती है।',
      },
    },
  ],
};
