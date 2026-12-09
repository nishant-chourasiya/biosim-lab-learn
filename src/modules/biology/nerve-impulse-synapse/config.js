export const DEFAULT_PARAMS = {
  stimulus: 65,
  myelination: 75,
  releaseProbability: 70,
};

const bi = (en, hi) => ({ en, hi });

export const CONFIG = {
  id: 'nerve-impulse-synapse',
  tier: 'advance',
  order: 16,
  iconName: 'Zap',
  accent: 'cyan',
  category: bi('Neural control', 'तंत्रिका नियंत्रण'),
  difficulty: bi('Advanced', 'उन्नत'),
  readTime: bi('~7 mins', '~7 मिनट'),
  title: bi('Nerve Impulse & Synaptic Transmission', 'तंत्रिका आवेग और सिनेप्टिक संचरण'),
  description: bi(
    'Trace threshold-triggered action potentials along a myelinated axon and follow neurotransmitter release across a synapse.',
    'माइलिनयुक्त अक्षतंतु में threshold से शुरू हुए action potential और synapse पर neurotransmitter के उत्सर्जन को देखें।'
  ),
  learningFocus: bi(
    'Connect membrane threshold and myelin-dependent conduction with calcium-triggered chemical signaling at the synapse.',
    'झिल्ली threshold और myelin-निर्भर चालन को synapse पर calcium से शुरू होने वाले रासायनिक संकेत से जोड़ें।'
  ),
  keywords: {
    en: ['nerve impulse', 'synapse', 'action potential', 'myelin', 'saltatory conduction', 'neurotransmitter', 'threshold', 'axon', 'neuron'],
    hi: ['तंत्रिका आवेग', 'सिनेप्स', 'एक्शन पोटेंशियल', 'माइलिन', 'सॉल्टेटरी चालन', 'न्यूरोट्रांसमीटर', 'थ्रेशोल्ड', 'अक्षतंतु', 'न्यूरॉन'],
  },
  tags: {
    en: ['neuroscience', 'membrane potential', 'synaptic relay'],
    hi: ['तंत्रिका विज्ञान', 'झिल्ली विभव', 'सिनेप्टिक रिले'],
  },
  analogy: bi(
    'The axon is an insulated relay line: the electrical signal travels between exposed nodes, then a chemical handoff crosses the synaptic gap.',
    'अक्षतंतु इंसुलेटेड relay लाइन है: विद्युत संकेत खुले nodes के बीच चलता है, फिर रासायनिक संदेश synaptic gap पार करता है।'
  ),
  realLifeExample: bi(
    'A nerve signal is like a relay: an electrical message travels along the wire, then a chemical handoff crosses the tiny gap to the next cell.',
    'तंत्रिका संकेत relay जैसा है: विद्युत संदेश तार के साथ चलता है, फिर रासायनिक संदेश छोटे अंतर को पार कर अगली कोशिका तक पहुँचता है।'
  ),
  sliders: [
    { key: 'stimulus', min: 0, max: 100, step: 1, unit: 'mV', label: bi('Stimulus above resting potential', 'विश्राम विभव से उद्दीपन'), description: bi('A spike starts only when depolarization reaches threshold.', 'स्पाइक तभी शुरू होता है जब विध्रुवण threshold तक पहुँचता है।'), formatValue: (value) => `${value} mV` },
    { key: 'myelination', min: 0, max: 100, step: 5, unit: '%', label: bi('Myelination', 'माइलिन आवरण'), description: bi('Insulation supports faster saltatory conduction between nodes.', 'इंसुलेशन nodes के बीच तेज़ saltatory conduction में मदद करता है।'), formatValue: (value) => `${value}%` },
    { key: 'releaseProbability', min: 0, max: 100, step: 5, unit: '%', label: bi('Neurotransmitter release probability', 'न्यूरोट्रांसमीटर उत्सर्जन संभावना'), description: bi('Model the chance that arriving activity releases transmitter vesicles.', 'आवेग पहुँचने पर transmitter vesicles के निकलने की संभावना दिखाएँ।'), formatValue: (value) => `${value}%` },
  ],
  presets: [
    { id: 'healthy-myelinated', title: bi('Healthy myelinated axon', 'स्वस्थ माइलिनयुक्त अक्षतंतु'), badge: bi('Fast relay', 'तेज़ रिले'), description: bi('A clear suprathreshold signal travels quickly and releases transmitter.', 'Threshold से ऊपर संकेत तेज़ चलता है और transmitter छोड़ता है।'), values: { stimulus: 65, myelination: 90, releaseProbability: 80 } },
    { id: 'subthreshold', title: bi('Subthreshold stimulus', 'Threshold से कम उद्दीपन'), badge: bi('No spike', 'स्पाइक नहीं'), description: bi('The stimulus stays below threshold, so the propagating impulse fails to start.', 'उद्दीपन threshold से नीचे रहता है, इसलिए आगे बढ़ने वाला आवेग शुरू नहीं होता।'), values: { stimulus: 12, myelination: 90, releaseProbability: 80 } },
    { id: 'weak-synapse', title: bi('Weak synaptic release', 'कमज़ोर सिनेप्टिक उत्सर्जन'), badge: bi('Low release', 'कम उत्सर्जन'), description: bi('The axon conducts, but few vesicles are likely to release transmitter.', 'अक्षतंतु संकेत चलाता है, पर transmitter छोड़ने की संभावना कम है।'), values: { stimulus: 70, myelination: 35, releaseProbability: 20 } },
  ],
  inBrief: {
    whatHappens: bi('When depolarization reaches threshold, voltage-gated channels create an all-or-none action potential. Myelin speeds propagation between nodes; calcium entry at the terminal helps release neurotransmitter into the synaptic cleft.', 'विध्रुवण threshold तक पहुँचने पर voltage-gated channels all-or-none action potential बनाते हैं। माइलिन nodes के बीच चालन तेज़ करता है; terminal पर calcium प्रवेश synaptic cleft में neurotransmitter छोड़ने में मदद करता है।'),
    whyItMatters: bi('This electrical-to-chemical relay lets neurons communicate with other neurons, muscles, and glands.', 'यह विद्युत-से-रासायनिक रिले न्यूरॉन को दूसरे न्यूरॉन, मांसपेशी और ग्रंथि से संवाद करने देता है।'),
    homeostasis: bi('Refractory periods limit repeated firing, while transmitter removal or recycling helps end a synaptic message.', 'Refractory अवधि बार-बार firing सीमित करती है और transmitter का हटना या पुनर्चक्रण synaptic संदेश समाप्त करता है।'),
    examTakeaway: bi('Myelin enables saltatory conduction at nodes of Ranvier; neurotransmitter release is triggered by calcium entry at the presynaptic terminal.', 'माइलिन Ranvier nodes पर saltatory conduction कराता है; presynaptic terminal पर calcium प्रवेश neurotransmitter छोड़ने का संकेत देता है।'),
    keyRules: bi('Action potentials require threshold and are all-or-none; stronger suprathreshold input is often encoded by firing frequency, not spike height.', 'Action potential के लिए threshold चाहिए और वह all-or-none है; अधिक input अक्सर spike की ऊँचाई नहीं, firing frequency बदलता है।'),
    commonMistakes: bi('Do not confuse faster conduction with a taller action potential, or assume neurotransmitter crosses the cleft as an electrical current.', 'तेज़ चालन को ऊँचे action potential से न मिलाएँ और यह न मानें कि neurotransmitter cleft को विद्युत धारा की तरह पार करता है।'),
  },
  quiz: [
    { question: bi('What happens when an axon stimulus remains below threshold?', 'जब अक्षतंतु का उद्दीपन threshold से नीचे रहे तो क्या होता है?'), options: { en: ['No propagating action potential starts', 'A half-height action potential travels', 'Myelin releases neurotransmitter', 'The synapse becomes a wire'], hi: ['आगे बढ़ने वाला action potential शुरू नहीं होता', 'आधा ऊँचा action potential चलता है', 'माइलिन neurotransmitter छोड़ता है', 'Synapse तार बन जाता है'] }, correctIndex: 0, explanation: bi('Action potentials are all-or-none; a subthreshold depolarization does not trigger a propagating spike.', 'Action potential all-or-none होता है; threshold से कम विध्रुवण आगे बढ़ने वाला spike शुरू नहीं करता।') },
    { question: bi('How does myelin usually increase conduction speed?', 'माइलिन सामान्यतः चालन गति कैसे बढ़ाता है?'), options: { en: ['It supports saltatory conduction between nodes', 'It makes every spike taller', 'It replaces ion channels', 'It widens the synaptic cleft'], hi: ['यह nodes के बीच saltatory conduction कराता है', 'यह हर spike ऊँचा करता है', 'यह ion channels बदल देता है', 'यह synaptic cleft चौड़ा करता है'] }, correctIndex: 0, explanation: bi('Insulation limits current loss along internodes, so depolarization is renewed at nodes of Ranvier.', 'इंसुलेशन internodes पर current loss घटाता है, इसलिए Ranvier nodes पर विध्रुवण फिर बनता है।') },
    { question: bi('What directly helps trigger vesicle release at a presynaptic terminal?', 'Presynaptic terminal पर vesicle release शुरू करने में सीधे क्या मदद करता है?'), options: { en: ['Calcium ion entry', 'DNA replication', 'Sodium leaving the nucleus', 'A wider myelin sheath'], hi: ['Calcium आयन का प्रवेश', 'DNA replication', 'Nucleus से sodium का निकलना', 'चौड़ा myelin sheath'] }, correctIndex: 0, explanation: bi('Calcium entry promotes synaptic vesicle fusion and neurotransmitter release.', 'Calcium प्रवेश synaptic vesicle fusion और neurotransmitter release को बढ़ावा देता है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Set a stimulus and predict whether threshold is crossed.', 'Change myelination and compare signal travel time along the axon.', 'Adjust release probability and explain the chemical handoff at the synapse.'], hi: ['उद्दीपन सेट करें और अनुमान लगाएँ कि threshold पार होगा या नहीं।', 'माइलिन बदलें और अक्षतंतु पर संकेत के चलने का समय तुलना करें।', 'उत्सर्जन संभावना बदलें और synapse पर रासायनिक संदेश समझाएँ।'] },
    tutorHint: bi('Follow the sequence: threshold → propagated action potential → calcium entry → vesicle release.', 'क्रम देखें: threshold → आगे बढ़ता action potential → calcium प्रवेश → vesicle release।'),
    challenge: bi('Find settings that conduct a reliable impulse but produce only a weak synaptic handoff.', 'ऐसी settings चुनें जिनमें आवेग विश्वसनीय चले पर synaptic संदेश कमज़ोर हो।'),
    reportSummary: bi('Record stimulus threshold, myelination, estimated conduction speed, and transmitter release behavior.', 'Stimulus threshold, myelination, अनुमानित चालन गति और transmitter release behavior दर्ज करें।'),
  },
};
