import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'data-structures-visualizer', tier: 'basic', order: 4, iconName: 'Workflow', accent: 'cyan',
  category: bi('Data structures & algorithms', 'डेटा संरचना और एल्गोरिदम'), difficulty: bi('Foundation', 'बुनियादी'), readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Data Structures Visualizer', 'डेटा संरचना दृश्यकार'),
  description: bi('Trace how operation choice, input size, and balance affect a simplified structure traversal.', 'सरल संरचना traversal पर operation, input size और balance का प्रभाव देखें।'),
  learningFocus: bi('Choose a structure to match operations and reason about how balance and workload affect time and space.', 'Operations के अनुकूल संरचना चुनें और balance तथा workload का समय व memory पर प्रभाव समझें।'),
  keywords: bi(['data structures', 'array', 'linked list', 'stack', 'LIFO', 'queue', 'FIFO', 'binary search tree', 'BST', 'tree traversal', 'BFS', 'DFS', 'graph', 'hash table', 'load factor', 'Big O', 'time complexity'], ['डेटा संरचना', 'array', 'linked list', 'stack', 'LIFO', 'queue', 'FIFO', 'binary search tree', 'BST', 'tree traversal', 'BFS', 'DFS', 'graph', 'hash table', 'load factor', 'Big O', 'time complexity']),
  analogy: bi('A data structure is an arrangement of labeled containers; operation cost depends on how items are organized and accessed.', 'डेटा संरचना लेबल वाले पात्रों की व्यवस्था है; लागत इस पर निर्भर करती है कि वस्तुएँ कैसे रखी और पाई जाती हैं।'),
  sliders: [
    { key: 'inputSize', min: 1, max: 100, step: 1, defaultValue: 30, unit: 'items', label: bi('Structure type / input size', 'संरचना प्रकार / इनपुट आकार'), description: bi('Vary the number of items; the visualizer traces a balanced node-edge structure.', 'वस्तुओं की संख्या बदलें; दृश्यकार संतुलित node-edge संरचना दिखाता है।'), formatValue: (v) => `${v} items` },
    { key: 'operation', min: 0, max: 2, step: 1, defaultValue: 1, unit: '', label: bi('Operation mode', 'ऑपरेशन मोड'), description: bi('Select insert, search, or traversal steps.', 'Insert, search या traversal चरण चुनें।'), formatValue: (v) => ['Insert', 'Search', 'Traverse'][Math.round(v)] },
    { key: 'balance', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%', label: bi('Balance / load factor', 'संतुलन / लोड फैक्टर'), description: bi('Poor balance increases path length in tree-like structures.', 'कम संतुलन tree जैसी संरचनाओं में पथ लंबा करता है।'), formatValue: (v) => `${v}% balanced` },
  ],
  presets: [
    { id: 'balanced-search', title: bi('Balanced tree search', 'संतुलित ट्री खोज'), badge: bi('Short path', 'छोटा पथ'), description: bi('Search a larger structure with good balance.', 'अच्छे संतुलन वाली बड़ी संरचना में खोजें।'), values: { inputSize: 64, operation: 1, balance: 95 } },
    { id: 'unbalanced-insert', title: bi('Unbalanced insert sequence', 'असंतुलित insert क्रम'), badge: bi('Depth grows', 'गहराई बढ़ती'), description: bi('Reduce balance and observe a longer path.', 'संतुलन घटाकर लंबा पथ देखें।'), values: { inputSize: 48, operation: 0, balance: 15 } },
    { id: 'traversal', title: bi('Full traversal', 'पूर्ण traversal'), badge: bi('Visit all nodes', 'सभी nodes देखें'), description: bi('Choose a traversal operation over a moderate graph.', 'मध्यम graph पर traversal चुनें।'), values: { inputSize: 36, operation: 2, balance: 60 } },
  ],
  inBrief: {
    whatHappens: bi('Arrays, linked lists, stacks, queues, trees, and graphs organize data for different access patterns.', 'Array, linked list, stack, queue, tree और graph अलग access patterns के लिए डेटा व्यवस्थित करते हैं।'),
    whyItMatters: bi('Operation complexity depends on structure choice and shape; a skewed tree can lose the advantages of balance.', 'Operation complexity संरचना और आकार पर निर्भर है; skewed tree में balance का लाभ घट जाता है।'),
    homeostasis: bi('Insertion, search, and traversal are distinct operations; compare the operations actually used by an application.', 'Insertion, search और traversal अलग operations हैं; application में उपयोग होने वाले काम तुलना करें।'),
    examTakeaway: bi('A balanced search tree has logarithmic height; a severely skewed tree may approach linear height.', 'संतुलित search tree की ऊँचाई logarithmic होती है; बहुत skewed tree linear ऊँचाई तक पहुँच सकता है।'),
    keyRules: bi('A stack is LIFO and a queue is FIFO. A balanced binary search tree has O(log n) search height; a skewed tree can degrade to O(n). BFS uses a queue; iterative DFS commonly uses a stack.', 'Stack LIFO और queue FIFO है। संतुलित binary search tree की खोज ऊँचाई O(log n); skewed tree O(n) तक बिगड़ सकता है। BFS queue और iterative DFS सामान्यतः stack उपयोग करता है।'),
    commonMistakes: bi('Do not assume every tree is balanced or every lookup is O(1). Big-O describes growth, not exact runtime; choose complexity for the specific operation and structure.', 'हर tree को balanced या हर lookup को O(1) न मानें। Big-O वृद्धि बताता है, सटीक समय नहीं; विशेष operation और structure की complexity देखें।'),
  },
  quiz: [
    { question: bi('Which structure is naturally LIFO?', 'कौन-सी संरचना स्वाभाविक रूप से LIFO है?'), options: { en: ['Stack', 'Queue', 'FIFO buffer', 'Sorted array only'], hi: ['स्टैक', 'क्यू', 'FIFO बफर', 'केवल sorted array'] }, correctIndex: 0, explanation: bi('A stack removes the most recently added item first.', 'स्टैक सबसे हाल में जोड़ी गई वस्तु पहले निकालता है।') },
    { question: bi('What can a balanced tree improve?', 'संतुलित tree किसमें सुधार कर सकता है?'), options: { en: ['Search path length', 'The number of possible keys', 'Data correctness automatically', 'Network bandwidth'], hi: ['खोज पथ की लंबाई', 'संभव keys की संख्या', 'स्वतः डेटा शुद्धता', 'नेटवर्क बैंडविड्थ'] }, correctIndex: 0, explanation: bi('Balance keeps tree height and search paths smaller.', 'संतुलन tree ऊँचाई और खोज पथ छोटा रखता है।') },
    { question: bi('What does traversal generally do?', 'Traversal सामान्यतः क्या करता है?'), options: { en: ['Visits elements following a defined order', 'Deletes every node', 'Sorts all values without comparison', 'Changes the data type'], hi: ['निर्धारित क्रम में तत्वों पर जाता है', 'हर node मिटाता है', 'तुलना बिना सब sort करता है', 'डेटा प्रकार बदलता है'] }, correctIndex: 0, explanation: bi('Traversal visits nodes according to a chosen rule such as breadth-first or depth-first.', 'Traversal breadth-first या depth-first जैसे नियम से nodes देखता है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Choose an operation and predict the first node or location visited.', 'Advance the trace and compare the predicted path with the highlighted nodes.', 'Change balance or input size and explain the operation-cost difference.'], hi: ['Operation चुनकर पहले देखे जाने वाले node का अनुमान लगाएँ।', 'Trace आगे बढ़ाएँ और अनुमानित पथ को highlight nodes से मिलाएँ।', 'Balance या input size बदलकर लागत अंतर बताएँ।'] },
    tutorHint: bi('State the operation first; the best structure depends on what must be fast.', 'पहले operation बताएँ; सर्वोत्तम संरचना इस पर निर्भर है कि किस काम को तेज़ करना है।'),
    challenge: bi('Find a structure and balance setting that keeps a search path short as the input grows.', 'Input बढ़ने पर search path छोटा रखने वाली संरचना और balance चुनें।'),
  },
  reportSummary: bi('Algorithm trace: record structure assumption, operation, input size, balance, visited path, and observed complexity trend.', 'Algorithm trace: संरचना मान्यता, operation, आकार, balance, visited path और complexity trend दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
