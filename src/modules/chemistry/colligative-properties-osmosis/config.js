import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'colligative-properties-osmosis',
  tier: 'intermediate',
  order: 10,
  iconName: 'Droplets',
  accent: 'cyan',
  category: bi('Solutions & colligative properties', 'विलयन और अणुसंख्य गुण'),
  difficulty: bi('Intermediate', 'मध्यम'),
  readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Colligative Properties & Osmosis', 'अणुसंख्य गुण और परासरण'),
  description: bi(
    'Change dissolved-particle concentration and van’t Hoff factor to compare boiling-point elevation, freezing-point depression, and osmotic pressure.',
    'घुले कणों की सांद्रता और van’t Hoff factor बदलकर क्वथनांक वृद्धि, हिमांक अवनमन और परासरण दाब की तुलना करें।'
  ),
  learningFocus: bi(
    'Connect colligative property shifts to the number of dissolved particles and understand solvent movement across a semipermeable membrane.',
    'अणुसंख्य गुणों के बदलाव को घुले कणों की संख्या से जोड़ें और अर्धपारगम्य झिल्ली से solvent movement समझें।'
  ),
  keywords: bi(
    ['colligative properties', 'osmosis', 'osmotic pressure', 'boiling point elevation', 'freezing point depression', 'van Hoff factor', 'molality', 'Raoult law', 'salt on ice', 'semipermeable membrane'],
    ['अणुसंख्य गुण', 'परासरण', 'परासरण दाब', 'क्वथनांक वृद्धि', 'हिमांक अवनमन', 'van Hoff factor', 'molality', 'Raoult नियम', 'बर्फ पर नमक', 'अर्धपारगम्य झिल्ली']
  ),
  analogy: bi(
    'Dissolved particles crowd the solvent’s escape routes: more particles shift phase-change temperatures and create a stronger osmotic pull.',
    'घुले कण solvent के बाहर निकलने के रास्ते घेरते हैं: अधिक कण phase-change तापमान बदलते और परासरण खिंचाव बढ़ाते हैं।'
  ),
  sliders: [
    { key: 'molality', min: 0, max: 2, step: 0.05, defaultValue: 0.5, unit: 'mol/kg', label: bi('Solute molality', 'विलेय molality'), description: bi('Increase dissolved particles per kilogram of solvent.', 'प्रति किलोग्राम solvent में घुले कण बढ़ाएँ।'), formatValue: (value) => `${Number(value).toFixed(2)} mol/kg` },
    { key: 'vanthoff', min: 1, max: 3, step: 0.1, defaultValue: 2, unit: 'i', label: bi('van’t Hoff factor', 'van’t Hoff factor'), description: bi('Represent how many effective particles each solute unit contributes.', 'हर विलेय इकाई से मिलने वाले प्रभावी कणों की संख्या दिखाएँ।'), formatValue: (value) => `i = ${Number(value).toFixed(1)}` },
    { key: 'temperature', min: 273, max: 313, step: 1, defaultValue: 298, unit: 'K', label: bi('Solution temperature', 'विलयन तापमान'), description: bi('Temperature affects the estimated osmotic pressure through π = iMRT.', 'π = iMRT के अनुसार तापमान अनुमानित परासरण दाब बदलता है।'), formatValue: (value) => `${value} K` },
  ],
  presets: [
    { id: 'dilute-sugar', title: bi('Dilute non-electrolyte', 'तनु non-electrolyte'), badge: bi('Small shift', 'कम बदलाव'), description: bi('A dilute solution has a small boiling/freezing shift and osmotic pressure.', 'तनु विलयन में क्वथन/हिमांक बदलाव और परासरण दाब कम होता है।'), values: { molality: 0.15, vanthoff: 1, temperature: 298 } },
    { id: 'salt-solution', title: bi('Salt solution', 'नमक का विलयन'), badge: bi('More particles', 'अधिक कण'), description: bi('Dissociation increases effective particle count and strengthens colligative effects.', 'वियोजन प्रभावी कण संख्या और अणुसंख्य प्रभाव बढ़ाता है।'), values: { molality: 0.8, vanthoff: 2, temperature: 298 } },
    { id: 'concentrated-electrolyte', title: bi('Concentrated electrolyte', 'सांद्र electrolyte'), badge: bi('Large shift', 'बड़ा बदलाव'), description: bi('Compare larger concentration and particle factor in the idealized model.', 'आदर्शीकृत मॉडल में अधिक सांद्रता और particle factor की तुलना करें।'), values: { molality: 1.8, vanthoff: 3, temperature: 310 } },
  ],
  inBrief: {
    whatHappens: bi('For dilute ideal solutions, boiling elevation and freezing depression scale with effective solute-particle concentration. Osmotic pressure is the pressure needed to stop net solvent flow across a semipermeable membrane.', 'तनु आदर्श विलयन में क्वथनांक वृद्धि और हिमांक अवनमन प्रभावी विलेय-कण सांद्रता के अनुपात में होते हैं। अर्धपारगम्य झिल्ली से solvent का शुद्ध प्रवाह रोकने वाला दाब परासरण दाब है।'),
    whyItMatters: bi('These effects explain food preservation, cell water balance, antifreeze behavior, and why salt can help melt ice.', 'ये प्रभाव भोजन संरक्षण, कोशिकाओं का जल-संतुलन, antifreeze व्यवहार और नमक से बर्फ पिघलने को समझाते हैं।'),
    homeostasis: bi('Water tends to move toward the side with greater effective solute concentration until pressure or concentration balance limits net flow.', 'पानी अधिक प्रभावी विलेय-सांद्रता वाली ओर जाता है, जब तक दाब या सांद्रता संतुलन शुद्ध प्रवाह सीमित न करे।'),
    examTakeaway: bi('Use ΔTb = iKb m, ΔTf = iKf m, and π = iMRT; keep molality and molarity distinct.', 'ΔTb = iKb m, ΔTf = iKf m और π = iMRT लगाएँ; molality और molarity को अलग रखें।'),
    keyRules: bi('Colligative effects depend on the count of dissolved particles, not their chemical identity in the ideal dilute limit. For water, Kb ≈ 0.512 and Kf ≈ 1.86 K·kg/mol.', 'तनु आदर्श सीमा में अणुसंख्य प्रभाव घुले कणों की संख्या पर निर्भर हैं, उनकी पहचान पर नहीं। पानी के लिए Kb ≈ 0.512 और Kf ≈ 1.86 K·kg/mol।'),
    commonMistakes: bi('Do not forget the van’t Hoff factor or use molality in π = iMRT; real concentrated solutions may deviate from ideal behavior.', 'van’t Hoff factor न भूलें, π = iMRT में molality न रखें; वास्तविक सांद्र विलयन आदर्श व्यवहार से हट सकते हैं।'),
  },
  quiz: [
    { question: bi('What mainly determines a colligative property in a dilute ideal solution?', 'तनु आदर्श विलयन में अणुसंख्य गुण मुख्यतः किससे तय होता है?'), options: { en: ['Number of dissolved particles', 'Color of the solute', 'Shape of the container', 'Identity of the solvent label'], hi: ['घुले कणों की संख्या', 'विलेय का रंग', 'पात्र का आकार', 'विलायक के label की पहचान'] }, correctIndex: 0, explanation: bi('Colligative effects depend primarily on the effective count of solute particles.', 'अणुसंख्य प्रभाव मुख्यतः विलेय कणों की प्रभावी संख्या पर निर्भर करते हैं।') },
    { question: bi('What happens to the freezing point when a nonvolatile solute is added?', 'अवाष्पशील विलेय मिलाने पर हिमांक का क्या होता है?'), options: { en: ['It decreases', 'It always becomes 0°C', 'It increases by the boiling constant', 'It is unchanged for every concentration'], hi: ['यह घटता है', 'यह हमेशा 0°C हो जाता है', 'यह क्वथनांक स्थिरांक से बढ़ता है', 'हर सांद्रता पर अपरिवर्तित रहता है'] }, correctIndex: 0, explanation: bi('Freezing-point depression is ΔTf = iKf m.', 'हिमांक अवनमन ΔTf = iKf m से मिलता है।') },
    { question: bi('Which equation estimates osmotic pressure for a dilute solution?', 'तनु विलयन का परासरण दाब किस समीकरण से अनुमानित होता है?'), options: { en: ['π = iMRT', 'ΔTf = Kb/m', 'pH = −log T', 'PV = n/T'], hi: ['π = iMRT', 'ΔTf = Kb/m', 'pH = −log T', 'PV = n/T'] }, correctIndex: 0, explanation: bi('The ideal dilute-solution relation is π = iMRT.', 'आदर्श तनु विलयन का संबंध π = iMRT है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Choose solute concentration and particle factor.', 'Predict whether boiling point rises and freezing point falls.', 'Compare the osmotic-pressure estimate and explain solvent direction.'], hi: ['विलेय सांद्रता और particle factor चुनें।', 'अनुमान लगाएँ कि क्वथनांक बढ़ेगा और हिमांक घटेगा या नहीं।', 'परासरण दाब की तुलना कर solvent की दिशा समझाएँ।'] },
    tutorHint: bi('Count effective particles first, then select the matching relation: ΔTb, ΔTf, or π.', 'पहले प्रभावी कण गिनें, फिर सही संबंध चुनें: ΔTb, ΔTf या π।'),
    challenge: bi('Compare equal molality of a non-electrolyte and a dissociating salt using the particle factor.', 'Particle factor से समान molality वाले non-electrolyte और dissociating salt की तुलना करें।'),
  },
  reportSummary: bi('Colligative-properties model: record molality, van’t Hoff factor, temperature, predicted boiling/freezing shifts, and osmotic pressure.', 'अणुसंख्य गुण मॉडल: molality, van’t Hoff factor, तापमान, अनुमानित क्वथन/हिमांक बदलाव और परासरण दाब दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = {
  ...topic.CONFIG,
  realLifeExample: bi(
    'Salt lowers water’s freezing point on icy roads, while a raisin swells as water moves through its skin into the fruit.',
    'सड़क की बर्फ पर नमक पानी का हिमांक घटाता है, जबकि किशमिश की त्वचा से पानी अंदर जाने पर वह फूलती है।'
  ),
};
