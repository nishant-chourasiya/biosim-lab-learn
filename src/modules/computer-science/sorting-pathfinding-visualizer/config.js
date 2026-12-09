import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'sorting-pathfinding-visualizer',
  tier: 'basic',
  order: 10,
  iconName: 'ArrowDownUp',
  accent: 'cyan',
  category: bi('Algorithms', 'एल्गोरिदम'),
  difficulty: bi('Foundation', 'बुनियादी'),
  readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Sorting & Pathfinding Algorithms', 'Sorting और Pathfinding एल्गोरिदम'),
  description: bi(
    'Compare sorting strategies and route-search work as dataset size and input order change.',
    'Dataset आकार और input क्रम बदलकर sorting strategies तथा route-search कार्य की तुलना करें।'
  ),
  learningFocus: bi(
    'Relate input size and initial order to comparisons, swaps, and explored path steps; distinguish sorting from graph search.',
    'Input आकार और शुरुआती क्रम को comparisons, swaps और खोजे गए path steps से जोड़ें; sorting और graph search अलग समझें।'
  ),
  keywords: bi(
    ['sorting', 'pathfinding', 'algorithm visualizer', 'bubble sort', 'merge sort', 'Dijkstra', 'A star', 'comparisons', 'swaps', 'graph search', 'complexity', 'GPS route'],
    ['sorting', 'pathfinding', 'एल्गोरिदम दृश्यकार', 'bubble sort', 'merge sort', 'Dijkstra', 'A star', 'तुलनाएँ', 'अदला-बदली', 'graph search', 'जटिलता', 'GPS मार्ग']
  ),
  analogy: bi(
    'Sorting books by title organizes a shelf; pathfinding checks possible streets to choose a route between two places.',
    'शीर्षक के अनुसार किताबें जमाना शेल्फ व्यवस्थित करता है; pathfinding दो स्थानों के बीच सड़कें जाँचकर मार्ग चुनता है।'
  ),
  sliders: [
    { key: 'datasetSize', min: 8, max: 80, step: 4, defaultValue: 32, unit: 'items', label: bi('Dataset / graph size', 'Dataset / graph आकार'), description: bi('Increase the number of items or route nodes to expand the work.', 'काम बढ़ाने के लिए items या route nodes बढ़ाएँ।'), formatValue: (value) => `${value} items / nodes` },
    { key: 'strategy', min: 0, max: 2, step: 1, defaultValue: 1, unit: '', label: bi('Algorithm strategy', 'एल्गोरिदम strategy'), description: bi('Choose a simple comparison sort, divide-and-merge sort, or shortest-path search.', 'Comparison sort, divide-and-merge sort या shortest-path search चुनें।'), formatValue: (value, language) => (language === 'hi' ? ['Bubble sort', 'Merge sort', 'Dijkstra मार्ग'][Math.round(value)] : ['Bubble sort', 'Merge sort', 'Dijkstra path'][Math.round(value)]) },
    { key: 'inputOrder', min: 0, max: 100, step: 5, defaultValue: 50, unit: '%', label: bi('Input already ordered', 'पहले से क्रमबद्ध input'), description: bi('Higher values represent data closer to sorted order.', 'अधिक मान का अर्थ data पहले से अधिक क्रमबद्ध है।'), formatValue: (value) => `${value}% ordered` },
  ],
  presets: [
    { id: 'random-merge', title: bi('Random list · Merge sort', 'Random सूची · Merge sort'), badge: bi('Divide & conquer', 'Divide & conquer'), description: bi('Compare a general input with a divide-and-merge strategy.', 'सामान्य input पर divide-and-merge strategy देखें।'), values: { datasetSize: 48, strategy: 1, inputOrder: 20 } },
    { id: 'nearly-sorted-bubble', title: bi('Nearly sorted · Bubble', 'लगभग क्रमबद्ध · Bubble'), badge: bi('Early exit', 'जल्दी समाप्त'), description: bi('Test an almost-sorted list with a simple adjacent-swap strategy.', 'लगभग क्रमबद्ध सूची पर adjacent-swap strategy जाँचें।'), values: { datasetSize: 28, strategy: 0, inputOrder: 90 } },
    { id: 'gps-route', title: bi('GPS route search', 'GPS मार्ग खोज'), badge: bi('Weighted path', 'भारित मार्ग'), description: bi('Explore a larger graph with shortest-path search.', 'Shortest-path search से बड़ा graph देखें।'), values: { datasetSize: 64, strategy: 2, inputOrder: 50 } },
  ],
  inBrief: {
    whatHappens: bi('Sorting rearranges items by a rule; pathfinding explores graph edges to find a route. Their work depends on the algorithm, data size, and input structure.', 'Sorting नियम से items का क्रम बदलता है; pathfinding मार्ग खोजने के लिए graph edges देखता है। कार्य एल्गोरिदम, data आकार और input संरचना पर निर्भर है।'),
    whyItMatters: bi('Efficient algorithms make search, maps, scheduling, and large data processing responsive as inputs grow.', 'कुशल एल्गोरिदम input बढ़ने पर search, maps, scheduling और बड़े data processing को responsive रखते हैं।'),
    homeostasis: bi('A fair comparison uses the same input and counts operations as well as elapsed time; different algorithms suit different constraints.', 'निष्पक्ष तुलना समान input पर operations और elapsed time दोनों गिनती है; अलग constraints के लिए अलग algorithms उपयुक्त हैं।'),
    examTakeaway: bi('Comparison sorting has an Ω(n log n) lower bound in the general comparison model; Dijkstra’s algorithm finds shortest paths with nonnegative edge weights.', 'सामान्य comparison model में sorting की Ω(n log n) सीमा है; Dijkstra nonnegative edge weights पर shortest paths खोजता है।'),
    keyRules: bi('Bubble sort compares neighbors; merge sort divides and combines sorted halves; Dijkstra repeatedly finalizes the closest unvisited node.', 'Bubble sort पड़ोसी items तुलना करता है; merge sort halves बाँटकर जोड़ता है; Dijkstra निकटतम unvisited node को क्रमशः final करता है।'),
    commonMistakes: bi('Do not compare runtimes from different input sizes or assume a path with fewer edges is always shortest when edge weights differ.', 'अलग input sizes के runtime की सीधी तुलना न करें और edge weights अलग हों तो कम edges वाले मार्ग को हमेशा shortest न मानें।'),
  },
  quiz: [
    { question: bi('What does merge sort repeatedly do?', 'Merge sort बार-बार क्या करता है?'), options: { en: ['Divides data, then merges sorted parts', 'Chooses the nearest road without weights', 'Swaps only the first and last item', 'Removes duplicate values only'], hi: ['Data बाँटता है, फिर sorted हिस्से जोड़ता है', 'Weights बिना निकटतम सड़क चुनता है', 'केवल पहला और अंतिम item बदलता है', 'केवल duplicate values हटाता है'] }, correctIndex: 0, explanation: bi('Merge sort uses divide-and-conquer: recursively sort halves, then merge them.', 'Merge sort divide-and-conquer करता है: halves को क्रमबद्ध कर फिर merge करता है।') },
    { question: bi('When does standard Dijkstra’s algorithm apply?', 'सामान्य Dijkstra algorithm कब लागू होता है?'), options: { en: ['When edge weights are nonnegative', 'Only when all edges have negative weight', 'Only for sorting arrays', 'When no graph edges exist'], hi: ['जब edge weights nonnegative हों', 'केवल सभी edges negative हों', 'केवल arrays sort करने में', 'जब graph edges न हों'] }, correctIndex: 0, explanation: bi('Dijkstra’s correctness relies on nonnegative edge weights.', 'Dijkstra की शुद्धता nonnegative edge weights पर निर्भर है।') },
    { question: bi('Why compare operation counts as input grows?', 'Input बढ़ने पर operation counts की तुलना क्यों करें?'), options: { en: ['They help show how algorithm work scales', 'They prove every computer runs equally fast', 'They remove the need to test inputs', 'They measure screen resolution'], hi: ['वे algorithm कार्य की वृद्धि दिखाते हैं', 'वे सिद्ध करते हैं हर computer समान तेज़ है', 'वे input जाँच की जरूरत हटाते हैं', 'वे screen resolution मापते हैं'] }, correctIndex: 0, explanation: bi('Operation counts help reveal growth trends without depending only on machine speed.', 'Operation counts केवल machine speed पर निर्भर हुए बिना वृद्धि का रुझान दिखाते हैं।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Choose a dataset size and estimate the work before running the trace.', 'Select a sorting or pathfinding strategy and watch the active comparisons or route steps.', 'Change input order or size and explain how the counts changed.'], hi: ['Dataset आकार चुनें और trace से पहले कार्य का अनुमान लगाएँ।', 'Sorting या pathfinding strategy चुनें और सक्रिय comparisons या route steps देखें।', 'Input क्रम या आकार बदलकर counts में बदलाव समझाएँ।'] },
    tutorHint: bi('Track comparisons, swaps, and explored nodes separately; each is a different kind of algorithm work.', 'Comparisons, swaps और explored nodes अलग-अलग गिनें; ये algorithm कार्य के अलग प्रकार हैं।'),
    challenge: bi('Find a case where increasing input order reduces work, then compare it with a divide-and-merge strategy.', 'ऐसी स्थिति खोजें जहाँ input क्रम बढ़ाने से काम घटे, फिर divide-and-merge strategy से तुलना करें।'),
  },
  reportSummary: bi('Algorithm comparison: record data size, strategy, initial order, comparisons, swaps, and explored route steps.', 'Algorithm तुलना: data आकार, strategy, शुरुआती क्रम, comparisons, swaps और explored route steps दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = {
  ...topic.CONFIG,
  realLifeExample: bi(
    'Sorting books by title helps find one quickly, while a GPS compares route steps to choose a path through a city.',
    'शीर्षक के अनुसार किताबें जमाने से खोज तेज़ होती है, जबकि GPS शहर में रास्ता चुनने के लिए मार्ग के चरणों की तुलना करता है।'
  ),
};
