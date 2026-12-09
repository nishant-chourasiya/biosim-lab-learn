import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const makeQuiz = (items) => items.map(([
  questionEn, questionHi, answerEn, answerHi, wrong1En, wrong1Hi, wrong2En, wrong2Hi, explanationEn, explanationHi,
]) => ({
  question: bi(questionEn, questionHi),
  options: {
    en: [answerEn, wrong1En, wrong2En, 'The indicator permanently changes the acid'],
    hi: [answerHi, wrong1Hi, wrong2Hi, 'सूचक अम्ल को स्थायी रूप से बदल देता है'],
  },
  correctIndex: 0,
  explanation: bi(explanationEn, explanationHi),
}));
const topic = createInteractiveTopic({
  id: 'acid-base-titration', tier: 'basic', order: 4, iconName: 'FlaskConical', accent: 'rose',
  category: bi('Volumetric analysis', 'आयतनमितीय विश्लेषण'), difficulty: bi('Foundation', 'बुनियादी'), readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Acid-Base Titration Simulator', 'अम्ल-क्षार अनुमापन सिम्युलेटर'),
  description: bi('Model titrant addition, the equivalence point, and indicator color changes in a virtual titration.', 'आभासी अनुमापन में अनुमापक, तुल्यांक बिंदु और सूचक के रंग परिवर्तन का मॉडल बनाएँ।'),
  learningFocus: bi('Use stoichiometry and the titration curve to identify the endpoint; choose an indicator whose transition range fits the curve.', 'तुल्यांक बिंदु पहचानने के लिए स्टॉइकियोमेट्री और अनुमापन वक्र का उपयोग करें; उपयुक्त संक्रमण परास वाला सूचक चुनें।'),
  keywords: bi(
    ['titration', 'equivalence point', 'endpoint', 'indicator', 'molarity', 'burette', 'stoichiometry', 'pH curve', 'pKa'],
    ['अनुमापन', 'तुल्यांक बिंदु', 'अंत बिंदु', 'सूचक', 'मोलरता', 'ब्यूरेट', 'स्टॉइकियोमेट्री', 'pH वक्र', 'pKa']
  ),
  analogy: bi('Each measured drop is a small step toward the stoichiometric endpoint; the indicator makes the near-invisible change observable.', 'हर मापी गई बूँद स्टॉइकियोमेट्रिक अंत बिंदु की ओर कदम है; सूचक लगभग अदृश्य बदलाव को दिखाता है।'),
  sliders: [
    { key: 'titrantVolume', min: 0, max: 50, step: 0.5, defaultValue: 25, unit: 'mL', label: bi('Titrant volume added', 'मिलाया अनुमापक आयतन'), description: bi('Add titrant to the analyte and watch the pH curve approach its endpoint.', 'विश्लेष्य में अनुमापक मिलाएँ और pH वक्र को अंत बिंदु की ओर बढ़ते देखें।'), formatValue: (v) => `${Number(v).toFixed(1)} mL` },
    { key: 'concentration', min: 0.01, max: 1, step: 0.01, defaultValue: 0.1, unit: 'M', label: bi('Acid / base concentration', 'अम्ल / क्षार सांद्रता'), description: bi('Change titrant concentration to shift the stoichiometric volume.', 'स्टॉइकियोमेट्रिक आयतन बदलने के लिए अनुमापक सांद्रता बदलें।'), formatValue: (v) => `${Number(v).toFixed(2)} M` },
    { key: 'indicator', min: 0, max: 3, step: 1, defaultValue: 1, unit: '', label: bi('Indicator / pKa selection', 'सूचक / pKa चयन'), description: bi('Select an indicator family; the readout compares its transition window with the endpoint.', 'सूचक परिवार चुनें; परिणाम उसकी संक्रमण सीमा को अंत बिंदु से तुलना करता है।'), formatValue: (v) => ['Methyl orange', 'Bromothymol blue', 'Phenolphthalein', 'Universal'][Math.round(v)] },
  ],
  presets: [
    { id: 'strong-acid-base', title: bi('Strong acid–strong base', 'प्रबल अम्ल–प्रबल क्षार'), badge: bi('Sharp endpoint', 'तीक्ष्ण अंत बिंदु'), description: bi('Advance through the steep region and note the indicator transition.', 'तीव्र परिवर्तन क्षेत्र में आगे बढ़ें और सूचक संक्रमण देखें।'), values: { titrantVolume: 25, concentration: 0.1, indicator: 1 } },
    { id: 'weak-acid-base', title: bi('Weak acid titration', 'कमजोर अम्ल अनुमापन'), badge: bi('Buffer region', 'बफर क्षेत्र'), description: bi('Explore gradual pH change before the equivalence region.', 'तुल्यांक क्षेत्र से पहले क्रमिक pH बदलाव देखें।'), values: { titrantVolume: 18, concentration: 0.08, indicator: 2 } },
    { id: 'overshoot', title: bi('Endpoint overshoot', 'अंत बिंदु से आगे'), badge: bi('Excess titrant', 'अधिक अनुमापक'), description: bi('Add excess titrant and observe the basic-side readout.', 'अधिक अनुमापक जोड़कर क्षारीय परिणाम देखें।'), values: { titrantVolume: 38, concentration: 0.1, indicator: 2 } },
  ],
  inBrief: {
    whatHappens: bi('Titrant reacts with a measured analyte. At equivalence, stoichiometric amounts have reacted; the endpoint is observed using an indicator or instrument.', 'अनुमापक मापे गए विश्लेष्य से अभिक्रिया करता है। तुल्यांक पर स्टॉइकियोमेट्रिक मात्रा अभिक्रिया कर चुकी होती है; सूचक या यंत्र अंत बिंदु दिखाते हैं।'),
    whyItMatters: bi('Titration estimates unknown concentration and reveals acid/base strength through the curve shape and equivalence region.', 'अनुमापन अज्ञात सांद्रता का अनुमान और वक्र के आकार तथा तुल्यांक क्षेत्र से अम्ल/क्षार शक्ति बताता है।'),
    homeostasis: bi('A suitable indicator changes color over a pH interval that overlaps the steep part of the titration curve.', 'उपयुक्त सूचक का रंग अनुमापन वक्र के तीव्र भाग से मेल खाते pH अंतराल में बदलता है।'),
    examTakeaway: bi('Use balanced-reaction mole ratios at equivalence; the indicator endpoint is an experimental estimate, not the definition of equivalence.', 'तुल्यांक पर संतुलित अभिक्रिया के मोल अनुपात लगाएँ; सूचक अंत बिंदु प्रयोगात्मक अनुमान है, तुल्यता की परिभाषा नहीं।'),
    keyRules: bi('At equivalence, reacting mole amounts follow the balanced equation; for a 1:1 acid–base reaction n(H⁺) = n(OH⁻). Equivalence pH depends on acid/base strength, and an indicator should change within the steep curve region.', 'तुल्यांक पर अभिक्रिया करने वाले मोल संतुलित समीकरण के अनुपात में होते हैं; 1:1 अम्ल–क्षार अभिक्रिया में n(H⁺) = n(OH⁻)। तुल्यांक pH अम्ल/क्षार शक्ति पर निर्भर है; सूचक का रंग वक्र के तीव्र क्षेत्र में बदलना चाहिए।'),
    commonMistakes: bi('Do not treat the observed endpoint as the exact equivalence point, assume every equivalence pH is 7, or use equal volumes without checking concentration and reaction stoichiometry.', 'दिखने वाले अंत बिंदु को सटीक तुल्यांक न मानें, हर तुल्यांक pH को 7 न मानें, और सांद्रता व अभिक्रिया अनुपात जाँचे बिना समान आयतन न मानें।'),
  },
  quiz: makeQuiz([
    ['At equivalence, what is matched?', 'तुल्यांक पर किसका मिलान होता है?', 'Reacting amounts follow the balanced equation ratio', 'अभिक्रिया मात्रा संतुलित समीकरण के अनुपात में होती है', 'The pH is always exactly 7', 'pH हमेशा ठीक 7 होता है', 'Equal volumes have been added', 'समान आयतन मिलाए गए हैं', 'Equivalence is defined by stoichiometric reacting amounts.', 'तुल्यता स्टॉइकियोमेट्रिक अभिक्रिया मात्राओं से परिभाषित होती है।'],
    ['What does an indicator do?', 'सूचक क्या करता है?', 'Changes color across a characteristic pH range', 'विशिष्ट pH परास में रंग बदलता है', 'Adds titrant at a fixed rate', 'निश्चित दर से अनुमापक जोड़ता है', 'Measures mass directly', 'द्रव्यमान सीधे मापता है', 'Indicator color transition helps identify an endpoint.', 'सूचक का रंग परिवर्तन अंत बिंदु पहचानने में मदद करता है।'],
    ['Why is the burette reading useful?', 'ब्यूरेट की reading उपयोगी क्यों है?', 'It measures delivered titrant volume', 'यह दिए गए अनुमापक का आयतन मापती है', 'It gives analyte temperature', 'यह विश्लेष्य का तापमान देती है', 'It identifies every product', 'यह हर उत्पाद पहचानती है', 'Delivered volume and known concentration allow mole calculation.', 'दिए आयतन और ज्ञात सांद्रता से मोल निकाले जा सकते हैं।'],
  ]),
  activity: {
    mode: 'experiment',
    steps: { en: ['Choose an indicator and inspect its transition range.', 'Add titrant in measured increments toward equivalence.', 'Compare the endpoint color with the curve and explain any overshoot.'], hi: ['सूचक चुनें और उसकी संक्रमण सीमा देखें।', 'मापी हुई मात्रा में तुल्यांक तक अनुमापक जोड़ें।', 'अंतिम रंग को वक्र से तुलना करें और अधिक जोड़ने का कारण बताएँ।'] },
    tutorHint: bi('Use the balanced equation first, then compare the indicator transition interval with the steep part of the curve.', 'पहले संतुलित समीकरण देखें, फिर सूचक संक्रमण अंतराल की तुलना वक्र के तीव्र भाग से करें।'),
    challenge: bi('Can you reach the endpoint without adding more than 1 mL beyond it?', 'क्या आप अंत बिंदु से 1 mL से अधिक आगे जाए बिना वहाँ पहुँच सकते हैं?'),
  },
  reportSummary: bi('Virtual titration run: record titrant volume, concentration, selected indicator, estimated endpoint, and the pH/color observation.', 'आभासी अनुमापन: अनुमापक आयतन, सांद्रता, चुना सूचक, अनुमानित अंत बिंदु और pH/रंग अवलोकन दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
