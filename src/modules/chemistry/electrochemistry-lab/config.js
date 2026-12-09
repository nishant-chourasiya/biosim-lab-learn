import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const Q = (question, options, correctIndex, explanation) => ({ question: bi(...question), options, correctIndex, explanation: bi(...explanation) });
const topic = createInteractiveTopic({
  id: 'electrochemistry-lab', tier: 'advance', order: 7, iconName: 'Zap', accent: 'amber',
  category: bi('Electrochemical cells', 'विद्युत-रासायनिक सेल'), difficulty: bi('Advanced', 'उन्नत'), readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Electrochemistry Lab', 'विद्युत-रसायन प्रयोगशाला'),
  description: bi('Explore a virtual galvanic cell, ion migration, external load, and concentration-dependent cell potential.', 'आभासी गैल्वैनिक सेल, आयन प्रवास, बाहरी भार और सांद्रता-निर्भर सेल विभव जानें।'),
  learningFocus: bi('Track oxidation at the anode, reduction at the cathode, electron flow through the wire, and qualitative Nernst shifts.', 'एनोड पर ऑक्सीकरण, कैथोड पर अपचयन, तार में इलेक्ट्रॉन प्रवाह और गुणात्मक नर्न्स्ट बदलाव समझें।'),
  keywords: bi(
    ['electrochemistry', 'galvanic cell', 'redox', 'anode', 'cathode', 'cell potential', 'Ecell', 'Nernst equation', 'reaction quotient', 'salt bridge'],
    ['विद्युत-रसायन', 'गैल्वैनिक सेल', 'रेडॉक्स', 'एनोड', 'कैथोड', 'सेल विभव', 'Ecell', 'नर्न्स्ट समीकरण', 'अभिक्रिया भागफल', 'लवण सेतु']
  ),
  analogy: bi('The salt bridge closes the ionic circuit while the wire provides a path for electrons released by oxidation.', 'लवण सेतु आयनिक परिपथ पूरा करता है, जबकि तार ऑक्सीकरण से मुक्त इलेक्ट्रॉनों का मार्ग देता है।'),
  sliders: [
    { key: 'ionConcentration', min: 0.01, max: 2, step: 0.01, defaultValue: 1, unit: 'M', label: bi('Anode / cathode ion concentration', 'एनोड / कैथोड आयन सांद्रता'), description: bi('Change the modeled reaction quotient for a qualitative Nernst response.', 'गुणात्मक नर्न्स्ट प्रतिक्रिया के लिए मॉडलित अभिक्रिया भागफल बदलें।'), formatValue: (v) => `${Number(v).toFixed(2)} M` },
    { key: 'temperature', min: 273, max: 350, step: 1, defaultValue: 298, unit: 'K', label: bi('Temperature', 'तापमान'), description: bi('Set temperature for the cell-condition readout.', 'सेल स्थिति परिणाम के लिए तापमान चुनें।'), formatValue: (v) => `${v} K` },
    { key: 'resistance', min: 0, max: 100, step: 1, defaultValue: 20, unit: 'Ω', label: bi('External load / salt-bridge resistance', 'बाहरी भार / लवण-सेतु प्रतिरोध'), description: bi('Higher effective resistance reduces current in this simplified circuit model.', 'सरल परिपथ मॉडल में अधिक प्रभावी प्रतिरोध धारा घटाता है।'), formatValue: (v) => `${v} Ω` },
  ],
  presets: [
    { id: 'standard-cell', title: bi('Standard concentration cell', 'मानक सांद्रता सेल'), badge: bi('Reference', 'संदर्भ'), description: bi('Start near standard conditions and trace electron direction.', 'मानक स्थितियों के पास शुरू कर इलेक्ट्रॉन दिशा देखें।'), values: { ionConcentration: 1, temperature: 298, resistance: 10 } },
    { id: 'concentration-shift', title: bi('Concentration shift', 'सांद्रता बदलाव'), badge: bi('Nernst response', 'नर्न्स्ट प्रतिक्रिया'), description: bi('Change ion concentration and compare the potential estimate.', 'आयन सांद्रता बदलकर विभव अनुमान तुलना करें।'), values: { ionConcentration: 0.1, temperature: 298, resistance: 20 } },
    { id: 'high-load', title: bi('High external load', 'अधिक बाहरी भार'), badge: bi('Current falls', 'धारा घटती है'), description: bi('Increase circuit resistance and inspect modeled current.', 'परिपथ प्रतिरोध बढ़ाकर मॉडल धारा देखें।'), values: { ionConcentration: 1, temperature: 310, resistance: 80 } },
  ],
  inBrief: {
    whatHappens: bi('A galvanic cell couples spontaneous oxidation and reduction in separated half-cells. Electrons pass through the external circuit; ions move through the salt bridge.', 'गैल्वैनिक सेल अलग अर्ध-सेलों में स्वतः ऑक्सीकरण और अपचयन जोड़ता है। इलेक्ट्रॉन बाहरी परिपथ से और आयन लवण सेतु से चलते हैं।'),
    whyItMatters: bi('Cell potential depends on electrode chemistry and reaction conditions. The Nernst equation relates potential to temperature and reaction quotient.', 'सेल विभव इलेक्ट्रोड रसायन और स्थितियों पर निर्भर है। नर्न्स्ट समीकरण विभव को तापमान और अभिक्रिया भागफल से जोड़ता है।'),
    homeostasis: bi('Oxidation occurs at the anode and reduction at the cathode; the salt bridge preserves charge balance.', 'एनोड पर ऑक्सीकरण और कैथोड पर अपचयन होता है; लवण सेतु आवेश संतुलन रखता है।'),
    examTakeaway: bi('For a galvanic cell, Ecell = Ecathode − Eanode. Increasing external resistance reduces current; it does not redefine electrode potentials.', 'गैल्वैनिक सेल में Ecell = Ecathode − Eanode। बाहरी प्रतिरोध बढ़ने पर धारा घटती है; इलेक्ट्रोड विभव की परिभाषा नहीं बदलती।'),
    keyRules: bi('Ecell = Ecathode − Eanode; under standard sign convention Ecell = E°cell − (RT/nF) ln Q. Electrons travel through the wire from anode to cathode; ions move through the salt bridge.', 'Ecell = Ecathode − Eanode; मानक संकेत पर Ecell = E°cell − (RT/nF) ln Q। इलेक्ट्रॉन तार में एनोड से कैथोड जाते हैं; आयन लवण सेतु से चलते हैं।'),
    commonMistakes: bi('Do not reverse oxidation and reduction labels: oxidation is always at the anode and reduction at the cathode. The salt bridge carries ions, not electrons; distinguish cell potential from current under load.', 'ऑक्सीकरण और अपचयन के स्थान न उलटें: ऑक्सीकरण हमेशा एनोड पर और अपचयन कैथोड पर होता है। लवण सेतु आयन ले जाता है, इलेक्ट्रॉन नहीं; लोड के तहत सेल विभव और धारा अलग रखें।'),
  },
  quiz: [
    Q(['Where does oxidation occur?', 'ऑक्सीकरण कहाँ होता है?'], { en: ['Anode', 'Cathode', 'Salt bridge only', 'Voltmeter'], hi: ['एनोड', 'कैथोड', 'केवल लवण सेतु', 'वोल्टमीटर'] }, 0, ['Oxidation occurs at the anode.', 'ऑक्सीकरण एनोड पर होता है।']),
    Q(['What is the salt bridge’s key role?', 'लवण सेतु की मुख्य भूमिका क्या है?'], { en: ['Maintain ionic charge balance', 'Supply electrons to the wire', 'Stop all ion movement', 'Set the electrode identity'], hi: ['आयनिक आवेश संतुलन बनाए रखना', 'तार को इलेक्ट्रॉन देना', 'आयन गति रोकना', 'इलेक्ट्रोड पहचान तय करना'] }, 0, ['Ion migration through the bridge maintains electrical neutrality.', 'सेतु में आयन प्रवास विद्युत उदासीनता बनाए रखता है।']),
    Q(['How is standard cell potential calculated?', 'मानक सेल विभव कैसे निकालते हैं?'], { en: ['Cathode reduction potential minus anode reduction potential', 'Add both electrode potentials without sign', 'Use only solution volume', 'Subtract temperature from concentration'], hi: ['कैथोड अपचयन विभव में से एनोड अपचयन विभव घटाएँ', 'दोनों इलेक्ट्रोड विभव बिना चिह्न जोड़ें', 'केवल विलयन आयतन लें', 'तापमान में से सांद्रता घटाएँ'] }, 0, ['Use Ecell = Ecathode − Eanode with consistent reduction-potential convention.', 'एक समान अपचयन-विभव परंपरा में Ecell = Ecathode − Eanode लगाएँ।']),
  ],
  activity: {
    mode: 'experiment',
    steps: { en: ['Label anode oxidation and cathode reduction.', 'Change ion concentration and predict the potential shift.', 'Increase the load and compare electron-flow/current readouts.'], hi: ['एनोड ऑक्सीकरण और कैथोड अपचयन चिन्हित करें।', 'आयन सांद्रता बदलकर विभव बदलाव बताएँ।', 'भार बढ़ाकर इलेक्ट्रॉन प्रवाह/धारा परिणाम तुलना करें।'] },
    tutorHint: bi('Keep electron flow in the wire distinct from ion migration in the salt bridge.', 'तार में इलेक्ट्रॉन प्रवाह को लवण सेतु में आयन प्रवास से अलग रखें।'),
    challenge: bi('Explain how a concentration change and a resistance change affect different cell readouts.', 'समझाएँ कि सांद्रता और प्रतिरोध बदलाव अलग-अलग सेल परिणाम कैसे बदलते हैं।'),
  },
  reportSummary: bi('Cell report: record half-cell roles, ion concentration, temperature, external resistance, estimated potential/current, and electron-flow direction.', 'सेल रिपोर्ट: अर्ध-सेल भूमिका, आयन सांद्रता, तापमान, बाहरी प्रतिरोध, अनुमानित विभव/धारा और इलेक्ट्रॉन दिशा दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
