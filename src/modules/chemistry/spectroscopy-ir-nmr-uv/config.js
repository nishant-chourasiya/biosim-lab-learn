import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'spectroscopy-ir-nmr-uv', tier: 'advance', order: 8, iconName: 'Orbit', accent: 'cyan',
  category: bi('Molecular spectroscopy', 'आणविक स्पेक्ट्रोस्कोपी'), difficulty: bi('Advanced', 'उन्नत'), readTime: bi('~10 mins', '~10 मिनट'),
  title: bi('Spectroscopy (IR, NMR, UV) Simulator', 'स्पेक्ट्रोस्कोपी (IR, NMR, UV) सिम्युलेटर'),
  description: bi('Switch between simplified IR, proton NMR, and UV-visible spectra; explore shifts, intensity, and peak assignments.', 'सरल IR, प्रोटॉन NMR और UV-visible स्पेक्ट्रा बदलें; शिफ्ट, तीव्रता और पीक पहचानें।'),
  learningFocus: bi('Interpret a spectrum from its mode and context: IR functional-group bands, NMR chemical environments, and UV-visible electronic transitions.', 'मोड और संदर्भ से स्पेक्ट्रम समझें: IR क्रियात्मक बैंड, NMR रासायनिक वातावरण और UV-visible इलेक्ट्रॉनिक संक्रमण।'),
  keywords: bi(
    ['spectroscopy', 'IR spectroscopy', 'wavenumber', 'functional group frequency', 'carbonyl', 'NMR', 'chemical shift', 'integration', 'splitting', 'UV-Vis', 'Beer-Lambert law', 'conjugation', 'peak assignment'],
    ['स्पेक्ट्रोस्कोपी', 'IR स्पेक्ट्रोस्कोपी', 'तरंग संख्या', 'क्रियात्मक समूह आवृत्ति', 'कार्बोनिल', 'NMR', 'रासायनिक शिफ्ट', 'इंटीग्रेशन', 'स्प्लिटिंग', 'UV-Vis', 'बीयर-लैम्बर्ट नियम', 'संयुग्मन', 'पीक पहचान']
  ),
  analogy: bi('Each spectroscopy mode asks molecules a different question: bond vibration, nuclear environment, or electronic transition.', 'हर स्पेक्ट्रोस्कोपी मोड अणु से अलग प्रश्न पूछता है: बंध कंपन, नाभिकीय वातावरण या इलेक्ट्रॉनिक संक्रमण।'),
  sliders: [
    { key: 'mode', min: 0, max: 2, step: 1, defaultValue: 0, unit: '', label: bi('Spectroscopy mode', 'स्पेक्ट्रोस्कोपी मोड'), description: bi('Choose IR, ¹H-NMR, or UV-Vis view.', 'IR, ¹H-NMR या UV-Vis दृश्य चुनें।'), formatValue: (v) => ['IR', '¹H-NMR', 'UV-Vis'][Math.round(v)] },
    { key: 'shift', min: 0, max: 100, step: 1, defaultValue: 50, unit: '%', label: bi('Functional group / conjugation shift', 'क्रियात्मक समूह / संयुग्मन शिफ्ट'), description: bi('Shift modeled signal positions to explore structure-dependent changes.', 'संरचना-निर्भर बदलाव देखने के लिए मॉडलित संकेत स्थान बदलें।'), formatValue: (v) => `${v}% shift` },
    { key: 'concentration', min: 1, max: 100, step: 1, defaultValue: 60, unit: '%', label: bi('Sample concentration / resolution', 'नमूना सांद्रता / विभेदन'), description: bi('Adjust simplified signal intensity and visibility.', 'सरल संकेत तीव्रता और दृश्यता बदलें।'), formatValue: (v) => `${v}%` },
  ],
  presets: [
    { id: 'ir-carbonyl', title: bi('IR carbonyl region', 'IR कार्बोनिल क्षेत्र'), badge: bi('IR mode', 'IR मोड'), description: bi('Inspect a strong functional-group region and assign a likely bond family.', 'प्रबल क्रियात्मक क्षेत्र देखें और संभावित बंध परिवार पहचानें।'), values: { mode: 0, shift: 55, concentration: 75 } },
    { id: 'nmr-environments', title: bi('Proton environments', 'प्रोटॉन वातावरण'), badge: bi('¹H-NMR', '¹H-NMR'), description: bi('Compare separated chemical-shift environments.', 'अलग रासायनिक शिफ्ट वातावरणों की तुलना करें।'), values: { mode: 1, shift: 48, concentration: 65 } },
    { id: 'uv-conjugation', title: bi('Conjugation shift', 'संयुग्मन शिफ्ट'), badge: bi('UV-Vis', 'UV-Vis'), description: bi('Increase the shift setting and inspect the simplified electronic-transition pattern.', 'शिफ्ट सेटिंग बढ़ाकर सरल इलेक्ट्रॉनिक संक्रमण पैटर्न देखें।'), values: { mode: 2, shift: 78, concentration: 85 } },
  ],
  inBrief: {
    whatHappens: bi('IR measures vibrational absorption, NMR reports nuclear environments in a magnetic field, and UV-visible spectroscopy probes electronic transitions.', 'IR कंपन अवशोषण, NMR चुंबकीय क्षेत्र में नाभिकीय वातावरण और UV-visible इलेक्ट्रॉनिक संक्रमण दिखाता है।'),
    whyItMatters: bi('Different modes provide complementary evidence about functional groups, molecular environments, and conjugation.', 'अलग मोड क्रियात्मक समूह, आणविक वातावरण और संयुग्मन के पूरक साक्ष्य देते हैं।'),
    homeostasis: bi('Peak position and intensity depend on molecular structure and measurement conditions; use reference tables and context for assignments.', 'पीक स्थान और तीव्रता संरचना तथा मापन स्थितियों पर निर्भर हैं; पहचान के लिए संदर्भ तालिका और संदर्भ उपयोग करें।'),
    examTakeaway: bi('Do not identify a compound from one peak alone. Combine diagnostic regions with the remaining spectrum and molecular context.', 'केवल एक पीक से यौगिक न पहचानें। निदान क्षेत्र को शेष स्पेक्ट्रम और आणविक संदर्भ से जोड़ें।'),
    keyRules: bi('IR bands indicate bond vibrations; ¹H-NMR chemical shift reflects proton environment, integration estimates relative proton count, and splitting reflects neighboring nonequivalent protons. Beer–Lambert: A = εlc.', 'IR बैंड बंध कंपन दर्शाते हैं; ¹H-NMR शिफ्ट प्रोटॉन वातावरण, इंटीग्रेशन सापेक्ष प्रोटॉन संख्या और स्प्लिटिंग पड़ोसी असमान प्रोटॉन बताती है। बीयर–लैम्बर्ट: A = εlc।'),
    commonMistakes: bi('Do not assign a molecule from one peak, treat simplified peak positions as exact reference data, or confuse NMR integration with absolute concentration without calibration.', 'एक पीक से अणु की पहचान न करें, सरल पीक स्थानों को सटीक संदर्भ डेटा न मानें, या अंशांकन के बिना NMR इंटीग्रेशन को पूर्ण सांद्रता न समझें।'),
  },
  quiz: [
    { question: bi('Which mode is most directly associated with bond-vibration absorption?', 'बंध-कंपन अवशोषण से कौन-सा मोड सीधे जुड़ा है?'), options: { en: ['IR', '¹H-NMR only', 'UV-Vis only', 'Mass spectrometry'], hi: ['IR', 'केवल ¹H-NMR', 'केवल UV-Vis', 'मास स्पेक्ट्रोमेट्री'] }, correctIndex: 0, explanation: bi('IR bands arise from vibrational transitions that change dipole moment.', 'IR बैंड द्विध्रुव आघूर्ण बदलने वाले कंपन संक्रमण से आते हैं।') },
    { question: bi('What does proton NMR help distinguish?', 'प्रोटॉन NMR क्या अलग करने में मदद करता है?'), options: { en: ['Different proton chemical environments', 'Only sample volume', 'The exact color of a solid', 'Only boiling point'], hi: ['अलग प्रोटॉन रासायनिक वातावरण', 'केवल नमूना आयतन', 'ठोस का सटीक रंग', 'केवल क्वथनांक'] }, correctIndex: 0, explanation: bi('Chemical shifts reflect different electronic environments around nuclei.', 'रासायनिक शिफ्ट नाभिक के आसपास के अलग इलेक्ट्रॉनिक वातावरण दर्शाते हैं।') },
    { question: bi('Why use more than one spectral clue?', 'एक से अधिक स्पेक्ट्रल संकेत क्यों लें?'), options: { en: ['Assignments need context and complementary evidence', 'Every peak uniquely identifies a full molecule', 'Signal intensity never changes', 'Modes measure the same transition'], hi: ['पहचान के लिए संदर्भ और पूरक साक्ष्य चाहिए', 'हर पीक पूरा अणु विशिष्ट रूप से बताता है', 'संकेत तीव्रता कभी नहीं बदलती', 'सभी मोड एक संक्रमण मापते हैं'] }, correctIndex: 0, explanation: bi('Several regions and modes reduce ambiguity in structural interpretation.', 'कई क्षेत्र और मोड संरचनात्मक व्याख्या की अस्पष्टता कम करते हैं।') },
  ],
  activity: {
    mode: 'experiment',
    steps: { en: ['Select the spectroscopy mode and predict what physical transition it represents.', 'Locate the strongest signal and note its position and intensity.', 'Propose an assignment and state one additional clue needed to confirm it.'], hi: ['स्पेक्ट्रोस्कोपी मोड चुनें और संबंधित भौतिक संक्रमण बताएँ।', 'सबसे प्रबल संकेत खोजकर स्थान और तीव्रता दर्ज करें।', 'एक पहचान प्रस्तावित करें और पुष्टि के लिए अतिरिक्त संकेत बताएँ।'] },
    tutorHint: bi('Start by identifying the measurement mode; peak positions are not interchangeable between IR, NMR, and UV-Vis.', 'पहले मापन मोड पहचानें; IR, NMR और UV-Vis में पीक स्थान एक-दूसरे के बदले नहीं हैं।'),
    challenge: bi('Assign one signal cautiously and list a second observation that would strengthen the assignment.', 'एक संकेत सावधानी से पहचानें और पुष्टि करने वाला दूसरा अवलोकन लिखें।'),
  },
  reportSummary: bi('Spectrum report: record mode, shift and concentration settings, observed peak pattern, tentative assignment, and what further evidence is required.', 'स्पेक्ट्रम रिपोर्ट: मोड, शिफ्ट व सांद्रता, पीक पैटर्न, अस्थायी पहचान और आवश्यक अतिरिक्त साक्ष्य दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
