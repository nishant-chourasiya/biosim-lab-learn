import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'chemical-reaction-predictor', tier: 'intermediate', order: 6, iconName: 'Orbit', accent: 'violet',
  category: bi('Stoichiometry & reaction pathways', 'स्टॉइकियोमेट्री और अभिक्रिया पथ'), difficulty: bi('Intermediate', 'मध्यम'), readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Chemical Reaction Predictor', 'रासायनिक अभिक्रिया पूर्वानुमान'),
  description: bi('Explore how reactant ratio, temperature, and catalytic conditions influence a simplified pathway and product-yield estimate.', 'अभिकारक अनुपात, तापमान और उत्प्रेरक स्थितियाँ सरल अभिक्रिया पथ तथा उत्पाद उपज को कैसे बदलते हैं, जानें।'),
  learningFocus: bi('Identify limiting reactants from stoichiometric ratios and separate catalyst effects on rate from changes in thermodynamic yield.', 'स्टॉइकियोमेट्रिक अनुपात से सीमित अभिकारक पहचानें और दर पर उत्प्रेरक प्रभाव को ऊष्मागतिक उपज से अलग समझें।'),
  keywords: bi(
    ['reaction prediction', 'balanced equation', 'stoichiometry', 'limiting reagent', 'theoretical yield', 'activation energy', 'Arrhenius equation', 'collision theory', 'catalyst'],
    ['अभिक्रिया पूर्वानुमान', 'संतुलित समीकरण', 'स्टॉइकियोमेट्री', 'सीमित अभिकारक', 'सैद्धांतिक उपज', 'सक्रियण ऊर्जा', 'आर्हेनियस समीकरण', 'टक्कर सिद्धांत', 'उत्प्रेरक']
  ),
  analogy: bi('A reaction pathway is a route over an energy landscape: a catalyst opens a lower barrier route but does not change the start/end energy difference.', 'अभिक्रिया पथ ऊर्जा-परिदृश्य का रास्ता है: उत्प्रेरक कम अवरोध वाला रास्ता देता है, पर आरंभ-अंत ऊर्जा अंतर नहीं बदलता।'),
  sliders: [
    { key: 'ratio', min: 0.2, max: 2, step: 0.05, defaultValue: 1, unit: ':1', label: bi('Reactant ratio / stoichiometry', 'अभिकारक अनुपात / स्टॉइकियोमेट्री'), description: bi('Move away from the balanced ratio to expose a limiting reactant.', 'सीमित अभिकारक देखने के लिए संतुलित अनुपात से हटें।'), formatValue: (v) => `${Number(v).toFixed(2)} : 1` },
    { key: 'temperature', min: 250, max: 600, step: 5, defaultValue: 350, unit: 'K', label: bi('Temperature / activation energy', 'तापमान / सक्रियण ऊर्जा'), description: bi('Temperature changes the fraction of collisions able to cross an activation barrier.', 'तापमान सक्रियण अवरोध पार करने वाली टक्करों का अंश बदलता है।'), formatValue: (v) => `${v} K` },
    { key: 'catalyst', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%', label: bi('Catalyst / medium condition', 'उत्प्रेरक / माध्यम स्थिति'), description: bi('Change the modeled catalytic assistance to the reaction pathway.', 'अभिक्रिया पथ में मॉडलित उत्प्रेरक सहायता बदलें।'), formatValue: (v) => `${v}%` },
  ],
  presets: [
    { id: 'balanced-feed', title: bi('Stoichiometric feed', 'स्टॉइकियोमेट्रिक मिश्रण'), badge: bi('Balanced', 'संतुलित'), description: bi('Start with balanced reactant amounts and no catalyst.', 'संतुलित अभिकारक और बिना उत्प्रेरक से शुरू करें।'), values: { ratio: 1, temperature: 350, catalyst: 0 } },
    { id: 'limiting-reagent', title: bi('Reactant A limiting', 'अभिकारक A सीमित'), badge: bi('Ratio trap', 'अनुपात जाँच'), description: bi('Reduce one reactant and identify which material limits product formation.', 'एक अभिकारक घटाकर उत्पाद निर्माण सीमित करने वाला पदार्थ पहचानें।'), values: { ratio: 0.5, temperature: 350, catalyst: 0 } },
    { id: 'catalyzed-warm', title: bi('Warmer catalyzed route', 'गर्म उत्प्रेरित पथ'), badge: bi('Faster pathway', 'तेज़ पथ'), description: bi('Compare rate assistance while keeping stoichiometry explicit.', 'स्टॉइकियोमेट्री समान रखते हुए दर-सहायता तुलना करें।'), values: { ratio: 1, temperature: 450, catalyst: 70 } },
  ],
  inBrief: {
    whatHappens: bi('Stoichiometry determines theoretical product from the limiting reactant. Temperature and catalysts influence how quickly a pathway proceeds.', 'स्टॉइकियोमेट्री सीमित अभिकारक से सैद्धांतिक उत्पाद तय करती है। तापमान और उत्प्रेरक पथ की गति प्रभावित करते हैं।'),
    whyItMatters: bi('A good prediction distinguishes available reactant amounts, reaction rate, and the equilibrium or conversion limit.', 'अच्छा पूर्वानुमान उपलब्ध अभिकारक मात्रा, अभिक्रिया दर और साम्य/रूपांतरण सीमा को अलग करता है।'),
    homeostasis: bi('A catalyst provides an alternative pathway with lower activation energy; it changes the rate readout, not the modeled stoichiometric yield, ΔH, or equilibrium constant.', 'उत्प्रेरक कम सक्रियण ऊर्जा वाला वैकल्पिक पथ देता है; यह दर बदलता है, मॉडलित स्टॉइकियोमेट्रिक उपज, ΔH या साम्य स्थिरांक नहीं।'),
    examTakeaway: bi('Calculate the limiting reagent before theoretical yield. Catalyst changes kinetics, not the reaction stoichiometry or ΔH.', 'सैद्धांतिक उपज से पहले सीमित अभिकारक निकालें। उत्प्रेरक गतिकी बदलता है, स्टॉइकियोमेट्री या ΔH नहीं।'),
    keyRules: bi('Balance the equation first. Theoretical product = available limiting-reagent amount × product-to-reactant coefficient ratio; Arrhenius behavior is k = A e^(−Ea/RT).', 'पहले समीकरण संतुलित करें। सैद्धांतिक उत्पाद = सीमित अभिकारक की उपलब्ध मात्रा × उत्पाद/अभिकारक गुणांक अनुपात; आर्हेनियस संबंध k = A e^(−Ea/RT) है।'),
    commonMistakes: bi('Do not infer yield from reactant ratio before balancing, confuse rate with equilibrium position, or claim a catalyst changes ΔH or the equilibrium constant.', 'संतुलन से पहले अभिकारक अनुपात से उपज न निकालें, दर को साम्य स्थिति न समझें, और उत्प्रेरक को ΔH या साम्य स्थिरांक बदलने वाला न कहें।'),
  },
  quiz: [
    { question: bi('What sets the theoretical yield for given reactants?', 'दिए गए अभिकारकों के लिए सैद्धांतिक उपज कौन तय करता है?'), options: { en: ['The limiting reactant', 'The catalyst mass alone', 'The container color', 'The solvent label'], hi: ['सीमित अभिकारक', 'केवल उत्प्रेरक द्रव्यमान', 'पात्र का रंग', 'विलायक का नाम'] }, correctIndex: 0, explanation: bi('The limiting reactant is consumed first and caps product amount.', 'सीमित अभिकारक पहले समाप्त होता है और उत्पाद मात्रा की सीमा तय करता है।') },
    { question: bi('A catalyst primarily changes which quantity?', 'उत्प्रेरक मुख्यतः कौन-सी मात्रा बदलता है?'), options: { en: ['Reaction rate via activation pathway', 'Balanced equation coefficients', 'Reaction enthalpy ΔH', 'Atom conservation'], hi: ['सक्रियण पथ द्वारा अभिक्रिया दर', 'संतुलित समीकरण गुणांक', 'अभिक्रिया एन्थैल्पी ΔH', 'परमाणु संरक्षण'] }, correctIndex: 0, explanation: bi('Catalysts lower an accessible activation barrier but do not change ΔH.', 'उत्प्रेरक उपलब्ध सक्रियण अवरोध घटाते हैं, पर ΔH नहीं बदलते।') },
    { question: bi('Why check the reactant ratio?', 'अभिकारक अनुपात क्यों जाँचें?'), options: { en: ['To identify excess and limiting reactants', 'To change atom identity', 'To remove the need for balancing', 'To guarantee 100% yield'], hi: ['अधिक और सीमित अभिकारक पहचानने के लिए', 'परमाणु की पहचान बदलने के लिए', 'संतुलन की जरूरत हटाने के लिए', '100% उपज की गारंटी के लिए'] }, correctIndex: 0, explanation: bi('The ratio determines which reactant is consumed first for the balanced reaction.', 'अनुपात संतुलित अभिक्रिया में पहले समाप्त होने वाला अभिकारक बताता है।') },
  ],
  activity: {
    mode: 'experiment',
    steps: { en: ['Balance the reaction and predict the limiting reactant.', 'Adjust temperature and catalyst, then compare pathway response.', 'Explain why a faster pathway does not automatically imply a different equilibrium yield.'], hi: ['अभिक्रिया संतुलित करें और सीमित अभिकारक का अनुमान लगाएँ।', 'तापमान और उत्प्रेरक बदलकर पथ प्रतिक्रिया तुलना करें।', 'समझाएँ कि तेज़ पथ से साम्य उपज अपने आप क्यों नहीं बदलती।'] },
    tutorHint: bi('Keep stoichiometry, kinetics, and equilibrium as three separate parts of your explanation.', 'व्याख्या में स्टॉइकियोमेट्री, गतिकी और साम्य को अलग-अलग रखें।'),
    challenge: bi('Predict the limiting reactant, then explain the catalyst’s effect without claiming it changes ΔH.', 'सीमित अभिकारक बताएँ और ΔH बदलने का दावा किए बिना उत्प्रेरक प्रभाव समझाएँ।'),
  },
  reportSummary: bi('Reaction prediction report: record the reactant ratio, limiting-reagent prediction, temperature, catalyst setting, modeled yield, and assumptions.', 'अभिक्रिया पूर्वानुमान रिपोर्ट: अनुपात, सीमित अभिकारक, तापमान, उत्प्रेरक सेटिंग, मॉडल उपज और मान्यताएँ दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
