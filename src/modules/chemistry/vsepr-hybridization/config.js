import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'vsepr-hybridization',
  tier: 'basic',
  order: 9,
  iconName: 'Atom',
  accent: 'violet',
  category: bi('Molecular structure', 'आणविक संरचना'),
  difficulty: bi('Foundation', 'बुनियादी'),
  readTime: bi('~7 mins', '~7 मिनट'),
  title: bi('VSEPR Geometry & Hybridization', 'VSEPR ज्यामिति और संकरण'),
  description: bi(
    'Explore how bonding pairs and lone pairs repel, set electron-domain geometry, and influence molecular shape and bond angles.',
    'देखें कि bonding pairs और lone pairs का प्रतिकर्षण electron-domain geometry, molecular shape और bond angles कैसे तय करता है।'
  ),
  learningFocus: bi(
    'Count electron domains around a central atom, distinguish electron geometry from molecular shape, and relate common shapes to hybridization.',
    'केंद्रीय परमाणु के electron domains गिनें, electron geometry और molecular shape अलग करें तथा सामान्य आकारों को hybridization से जोड़ें।'
  ),
  keywords: bi(
    ['VSEPR', 'hybridization', 'molecular geometry', 'bond angle', 'lone pair', 'bond pair', 'steric number', 'sp', 'sp2', 'sp3', 'trigonal planar', 'tetrahedral', 'octahedral'],
    ['VSEPR', 'संकरण', 'आणविक ज्यामिति', 'बंध कोण', 'एकाकी युग्म', 'बंध युग्म', 'स्टेरिक संख्या', 'sp', 'sp2', 'sp3', 'त्रिकोणीय समतलीय', 'चतुष्फलकीय', 'अष्टफलकीय']
  ),
  analogy: bi(
    'Electron domains are like balloons tied around one point: they spread apart to reduce crowding, and lone pairs push a little harder.',
    'Electron domains एक बिंदु से बँधे गुब्बारों जैसे हैं: भीड़ घटाने के लिए फैलते हैं और lone pairs थोड़ा अधिक धक्का देते हैं।'
  ),
  sliders: [
    { key: 'bondPairs', min: 2, max: 6, step: 1, defaultValue: 4, unit: 'pairs', label: bi('Bonding domains', 'बंधकारी domains'), description: bi('Set the number of bonding regions around the central atom.', 'केंद्रीय परमाणु के आसपास bonding regions की संख्या चुनें।'), formatValue: (value) => `${value} pairs` },
    { key: 'lonePairs', min: 0, max: 3, step: 1, defaultValue: 0, unit: 'pairs', label: bi('Lone-pair domains', 'एकाकी युग्म domains'), description: bi('Add lone pairs; their stronger repulsion can compress bond angles.', 'Lone pairs जोड़ें; उनका अधिक प्रतिकर्षण bond angles कम कर सकता है।'), formatValue: (value) => `${value} pairs` },
    { key: 'repulsion', min: 80, max: 130, step: 5, defaultValue: 100, unit: '%', label: bi('Lone-pair repulsion strength', 'एकाकी युग्म प्रतिकर्षण'), description: bi('Scale the illustrative extra repulsion from lone-pair domains.', 'Lone-pair domains के अतिरिक्त प्रतिकर्षण का उदाहरणात्मक स्तर बदलें।'), formatValue: (value) => `${value}%` },
  ],
  presets: [
    { id: 'tetrahedral', title: bi('Tetrahedral: CH₄', 'चतुष्फलकीय: CH₄'), badge: bi('109.5°', '109.5°'), description: bi('Four bonding domains and no lone pair form a tetrahedral shape.', 'चार bonding domains और कोई lone pair न होने पर tetrahedral आकार बनता है।'), values: { bondPairs: 4, lonePairs: 0, repulsion: 100 } },
    { id: 'bent-water', title: bi('Bent: H₂O', 'वक्र: H₂O'), badge: bi('Lone pairs', 'एकाकी युग्म'), description: bi('Two lone pairs compress the H–O–H angle from the tetrahedral ideal.', 'दो lone pairs, tetrahedral आदर्श से H–O–H कोण घटाते हैं।'), values: { bondPairs: 2, lonePairs: 2, repulsion: 110 } },
    { id: 'trigonal-pyramidal', title: bi('Trigonal pyramidal: NH₃', 'त्रिकोणीय पिरामिडीय: NH₃'), badge: bi('One lone pair', 'एक एकाकी युग्म'), description: bi('One lone pair changes the molecular shape and slightly compresses the bond angle.', 'एक lone pair molecular shape बदलता और bond angle थोड़ा घटाता है।'), values: { bondPairs: 3, lonePairs: 1, repulsion: 105 } },
  ],
  inBrief: {
    whatHappens: bi('VSEPR predicts geometry by arranging electron domains as far apart as possible. Molecular shape names the atom positions only, while hybridization is a bonding model associated with the domain arrangement.', 'VSEPR electron domains को यथासंभव दूर रखकर ज्यामिति बताता है। Molecular shape केवल परमाणुओं की स्थिति बताता है, जबकि hybridization domain व्यवस्था से जुड़ा bonding model है।'),
    whyItMatters: bi('Shape and bond angles influence polarity, intermolecular forces, and how molecules interact with enzymes, materials, and light.', 'आकार और bond angles ध्रुवीयता, अंतराअणुक बलों और अणुओं की एंजाइम, पदार्थ तथा प्रकाश से अंतःक्रिया को प्रभावित करते हैं।'),
    homeostasis: bi('Lone pairs occupy more space near the central atom than bonding pairs, so they often compress adjacent bond angles.', 'Lone pairs केंद्रीय परमाणु के पास bonding pairs से अधिक जगह घेरते हैं, इसलिए पास के bond angles अक्सर कम करते हैं।'),
    examTakeaway: bi('Count each single, double, or triple bond as one electron domain; steric number is bonding domains plus lone-pair domains.', 'हर single, double या triple bond को एक electron domain गिनें; steric number = bonding domains + lone-pair domains।'),
    keyRules: bi('Steric number 2, 3, and 4 commonly correspond to sp, sp², and sp³ domain arrangements. Lone pairs change molecular shape and usually reduce nearby bond angles.', 'Steric number 2, 3 और 4 सामान्यतः sp, sp² और sp³ domain व्यवस्था से मेल खाते हैं। Lone pairs molecular shape बदलते और पास के bond angles घटाते हैं।'),
    commonMistakes: bi('Do not count a multiple bond as multiple domains or confuse electron-domain geometry with the molecular shape after lone pairs are omitted.', 'Multiple bond को कई domains न गिनें और lone pairs हटाने के बाद molecular shape को electron-domain geometry न समझें।'),
  },
  quiz: [
    { question: bi('How many electron domains does a double bond count as in VSEPR?', 'VSEPR में double bond कितने electron domains माना जाता है?'), options: { en: ['One domain', 'Two domains', 'Three domains', 'No domain'], hi: ['एक domain', 'दो domains', 'तीन domains', 'कोई domain नहीं'] }, correctIndex: 0, explanation: bi('A multiple bond occupies one region of electron density, so it counts as one domain.', 'Multiple bond electron density का एक क्षेत्र घेरता है, इसलिए एक domain गिना जाता है।') },
    { question: bi('Why is the H–O–H angle smaller than the ideal tetrahedral angle?', 'H–O–H कोण आदर्श tetrahedral कोण से छोटा क्यों है?'), options: { en: ['Lone pairs repel bonding pairs strongly', 'Oxygen has no electron domains', 'Hydrogen atoms form a double bond', 'The molecule has six bonding pairs'], hi: ['Lone pairs, bonding pairs को अधिक प्रतिकर्षित करते हैं', 'Oxygen में electron domains नहीं होते', 'Hydrogen परमाणु double bond बनाते हैं', 'अणु में छह bonding pairs होते हैं'] }, correctIndex: 0, explanation: bi('Two lone pairs on oxygen exert greater repulsion and compress the bond angle.', 'Oxygen के दो lone pairs अधिक प्रतिकर्षण करके bond angle कम करते हैं।') },
    { question: bi('What does steric number count?', 'Steric number क्या गिनता है?'), options: { en: ['Bonding domains plus lone-pair domains', 'Only the number of atoms in a molecule', 'Only pi bonds', 'The total molecular mass'], hi: ['Bonding domains और lone-pair domains का योग', 'केवल अणु के परमाणुओं की संख्या', 'केवल pi bonds', 'कुल आणविक द्रव्यमान'] }, correctIndex: 0, explanation: bi('Steric number counts the electron domains around the central atom.', 'Steric number केंद्रीय परमाणु के आसपास electron domains गिनता है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Set bonding and lone-pair domains for a central atom.', 'Predict the electron geometry, molecular shape, and approximate angle.', 'Compare your prediction with the live model and identify the hybridization label.'], hi: ['केंद्रीय परमाणु के bonding और lone-pair domains चुनें।', 'Electron geometry, molecular shape और लगभग कोण का अनुमान लगाएँ।', 'अनुमान को live model से मिलाएँ और hybridization पहचानें।'] },
    tutorHint: bi('Count domains before naming the shape; then remove lone-pair positions when naming the molecular geometry.', 'आकार बताने से पहले domains गिनें; molecular geometry बताते समय lone-pair positions हटाएँ।'),
    challenge: bi('Compare CH₄, NH₃, and H₂O and explain why their bond angles decrease.', 'CH₄, NH₃ और H₂O की तुलना कर bond angles घटने का कारण बताएँ।'),
  },
  reportSummary: bi('VSEPR model: record bonding domains, lone pairs, steric number, predicted geometry, and approximate bond angle.', 'VSEPR मॉडल: bonding domains, lone pairs, steric number, अनुमानित geometry और लगभग bond angle दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = {
  ...topic.CONFIG,
  realLifeExample: bi(
    'Balloons tied together spread apart to make room; electron pairs around an atom also repel and shape molecular geometry.',
    'साथ बँधे गुब्बारे जगह बनाने के लिए दूर फैलते हैं; परमाणु के आसपास electron pairs भी प्रतिकर्षित होकर अणु का आकार बनाते हैं।'
  ),
};
