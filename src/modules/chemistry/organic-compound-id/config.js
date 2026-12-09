import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'organic-compound-id', tier: 'intermediate', order: 5, iconName: 'FlaskConical', accent: 'amber',
  category: bi('Organic qualitative analysis', 'कार्बनिक गुणात्मक विश्लेषण'), difficulty: bi('Intermediate', 'मध्यम'), readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Organic Compound Identification', 'कार्बनिक यौगिक पहचान'),
  description: bi('Compare virtual reagent tests, carbon skeletons, and physical properties to narrow down an unknown functional group.', 'अज्ञात क्रियात्मक समूह पहचानने के लिए आभासी अभिकर्मक परीक्षण, कार्बन ढाँचे और भौतिक गुणों की तुलना करें।'),
  learningFocus: bi('Combine selective chemical tests with structure and physical-property evidence; no single observation identifies every compound.', 'चयनात्मक रासायनिक परीक्षणों को संरचना और भौतिक गुणों के साथ जोड़ें; एक अवलोकन हर यौगिक की पहचान नहीं करता।'),
  keywords: bi(
    ['organic chemistry', 'functional group', 'qualitative test', 'solubility', 'boiling point', 'bromine water', '2,4-DNP', 'Tollens test', 'FeCl3', 'carboxylic acid'],
    ['कार्बनिक रसायन', 'क्रियात्मक समूह', 'गुणात्मक परीक्षण', 'विलेयता', 'क्वथनांक', 'ब्रोमीन जल', '2,4-DNP', 'टॉलेंस परीक्षण', 'FeCl3', 'कार्बोक्सिलिक अम्ल']
  ),
  analogy: bi('Like a careful detective, combine several independent clues rather than identifying a molecule from one color change.', 'सावधान जासूस की तरह, एक रंग परिवर्तन से पहचानने के बजाय कई स्वतंत्र संकेत जोड़ें।'),
  sliders: [
    { key: 'reagent', min: 0, max: 4, step: 1, defaultValue: 1, unit: '', label: bi('Functional-group test reagent', 'क्रियात्मक समूह परीक्षण अभिकर्मक'), description: bi('Choose bromine water, 2,4-DNP, Tollens, ferric chloride, or bicarbonate test.', 'ब्रोमीन जल, 2,4-DNP, टॉलेंस, फेरिक क्लोराइड या बाइकार्बोनेट परीक्षण चुनें।'), formatValue: (v) => ['Bromine water', '2,4-DNP', 'Tollens', 'FeCl₃', 'NaHCO₃'][Math.round(v)] },
    { key: 'carbonChain', min: 1, max: 12, step: 1, defaultValue: 4, unit: 'C', label: bi('Carbon chain / unsaturation', 'कार्बन शृंखला / असंतृप्तता'), description: bi('Change chain size; the model adjusts a qualitative physical-property profile.', 'शृंखला आकार बदलें; मॉडल गुणात्मक भौतिक-गुण प्रोफ़ाइल बदलता है।'), formatValue: (v) => `${v} C` },
    { key: 'condition', min: 0, max: 100, step: 1, defaultValue: 50, unit: '%', label: bi('Boiling point / solubility condition', 'क्वथनांक / विलेयता स्थिति'), description: bi('Move between low and high polarity/temperature conditions.', 'कम और अधिक ध्रुवीयता/तापमान स्थितियों के बीच बदलें।'), formatValue: (v) => `${v}% condition` },
  ],
  presets: [
    { id: 'alkene-test', title: bi('Test for unsaturation', 'असंतृप्तता परीक्षण'), badge: bi('Bromine water', 'ब्रोमीन जल'), description: bi('Use a decolorization clue, then verify with a second property.', 'विरंजन संकेत देखें और दूसरे गुण से पुष्टि करें।'), values: { reagent: 0, carbonChain: 4, condition: 40 } },
    { id: 'carbonyl-test', title: bi('Carbonyl screening', 'कार्बोनिल जाँच'), badge: bi('2,4-DNP', '2,4-DNP'), description: bi('Compare the carbonyl reagent response with the follow-up aldehyde test.', 'कार्बोनिल अभिकर्मक परिणाम को आगे के एल्डिहाइड परीक्षण से तुलना करें।'), values: { reagent: 1, carbonChain: 6, condition: 55 } },
    { id: 'acid-test', title: bi('Carboxylic-acid clue', 'कार्बोक्सिलिक अम्ल संकेत'), badge: bi('Bicarbonate', 'बाइकार्बोनेट'), description: bi('Look for the acid-test category and relate it to polarity.', 'अम्ल परीक्षण श्रेणी देखें और उसे ध्रुवीयता से जोड़ें।'), values: { reagent: 4, carbonChain: 3, condition: 70 } },
  ],
  inBrief: {
    whatHappens: bi('Qualitative organic analysis uses selective reagents and physical properties to distinguish functional groups in an unknown sample.', 'कार्बनिक गुणात्मक विश्लेषण अज्ञात नमूने में क्रियात्मक समूहों को अलग करने के लिए चयनात्मक अभिकर्मक और भौतिक गुण उपयोग करता है।'),
    whyItMatters: bi('A sequence of tests narrows possibilities while reducing false identification from non-specific reactions.', 'परीक्षणों का क्रम गैर-विशिष्ट अभिक्रियाओं से गलत पहचान घटाकर संभावनाएँ सीमित करता है।'),
    homeostasis: bi('Chain length, branching, polarity, and hydrogen bonding affect boiling point and water solubility.', 'शृंखला लंबाई, शाखाकरण, ध्रुवीयता और हाइड्रोजन बंध क्वथनांक तथा जल-विलेयता बदलते हैं।'),
    examTakeaway: bi('Bromine water tests unsaturation; 2,4-DNP indicates carbonyl compounds; Tollens distinguishes many aldehydes from ketones. Confirm with context.', 'ब्रोमीन जल असंतृप्तता जाँचता है; 2,4-DNP कार्बोनिल दिखाता है; टॉलेंस कई एल्डिहाइड को कीटोन से अलग करता है। अन्य साक्ष्य से पुष्टि करें।'),
    keyRules: bi('Treat each reagent as a selective clue: bromine water can indicate unsaturation, 2,4-DNP detects many carbonyls, Tollens can distinguish aldehydes, and NaHCO₃ effervescence supports a carboxylic acid.', 'हर अभिकर्मक को चयनात्मक संकेत मानें: ब्रोमीन जल असंतृप्तता, 2,4-DNP कई कार्बोनिल, टॉलेंस एल्डिहाइड की पहचान और NaHCO₃ के बुलबुले कार्बोक्सिलिक अम्ल का संकेत दे सकते हैं।'),
    commonMistakes: bi('Do not identify a compound from one color or precipitate alone. Check reagent conditions, include negative controls, and confirm the functional-group clue with solubility or boiling-point evidence.', 'केवल एक रंग या अवक्षेप से यौगिक न पहचानें। अभिकर्मक की स्थिति जाँचें, negative control रखें और क्रियात्मक-समूह संकेत की विलेयता या क्वथनांक साक्ष्य से पुष्टि करें।'),
  },
  quiz: [
    { question: bi('Which test is commonly used to detect a carbonyl group?', 'कार्बोनिल समूह जाँचने के लिए सामान्यतः कौन-सा परीक्षण है?'), options: { en: ['2,4-DNP reagent', 'Sodium chloride solution', 'Distilled water only', 'Litmus paper only'], hi: ['2,4-DNP अभिकर्मक', 'सोडियम क्लोराइड विलयन', 'केवल आसुत जल', 'केवल लिटमस पेपर'] }, correctIndex: 0, explanation: bi('2,4-DNP forms a visible derivative with many aldehydes and ketones.', '2,4-DNP कई एल्डिहाइड और कीटोन के साथ दृश्य व्युत्पन्न बनाता है।') },
    { question: bi('What does bromine-water decolorization suggest?', 'ब्रोमीन जल का रंग उड़ना क्या दर्शाता है?'), options: { en: ['Possible carbon-carbon unsaturation', 'A guaranteed alcohol', 'A specific molecular mass', 'Neutral pH'], hi: ['संभावित कार्बन-कार्बन असंतृप्तता', 'निश्चित अल्कोहल', 'विशिष्ट आणविक द्रव्यमान', 'उदासीन pH'] }, correctIndex: 0, explanation: bi('Addition to a carbon-carbon multiple bond can decolorize bromine water.', 'कार्बन-कार्बन बहुबंध पर योग से ब्रोमीन जल का रंग उड़ सकता है।') },
    { question: bi('Why combine multiple identification tests?', 'पहचान के कई परीक्षण क्यों जोड़ें?'), options: { en: ['Different evidence reduces ambiguity', 'Every reagent gives the same answer', 'It changes the sample into a pure element', 'Physical properties are irrelevant'], hi: ['अलग साक्ष्य अस्पष्टता घटाते हैं', 'हर अभिकर्मक एक जैसा उत्तर देता है', 'यह नमूने को शुद्ध तत्व बनाता है', 'भौतिक गुण अप्रासंगिक हैं'] }, correctIndex: 0, explanation: bi('Independent tests help distinguish compounds with overlapping single-test responses.', 'स्वतंत्र परीक्षण समान एकल-परिणाम वाले यौगिकों को अलग करने में मदद करते हैं।') },
  ],
  activity: {
    mode: 'experiment',
    steps: { en: ['Select a reagent and predict the observation before applying it.', 'Read the qualitative result and compare it with the candidate functional group.', 'Change one physical condition and record a second clue.'], hi: ['अभिकर्मक चुनें और लगाने से पहले परिणाम का अनुमान लगाएँ।', 'गुणात्मक परिणाम पढ़ें और संभावित क्रियात्मक समूह से तुलना करें।', 'एक भौतिक स्थिति बदलें और दूसरा संकेत दर्ज करें।'] },
    tutorHint: bi('Treat a positive reagent test as evidence, not proof; check whether the structure and physical properties agree.', 'सकारात्मक अभिकर्मक परीक्षण को साक्ष्य मानें, अंतिम प्रमाण नहीं; संरचना और भौतिक गुणों से मिलान करें।'),
    challenge: bi('Identify a plausible functional-group family using two different clues.', 'दो अलग संकेतों से संभावित क्रियात्मक समूह पहचानें।'),
  },
  reportSummary: bi('Unknown-sample report: record reagent, predicted/observed class, carbon-chain setting, physical-property condition, and the evidence supporting your conclusion.', 'अज्ञात नमूना रिपोर्ट: अभिकर्मक, अनुमानित/देखी श्रेणी, कार्बन शृंखला, भौतिक स्थिति और निष्कर्ष का साक्ष्य दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
