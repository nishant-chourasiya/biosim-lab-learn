import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'database-query-practice', tier: 'intermediate', order: 7, iconName: 'Database', accent: 'violet',
  category: bi('Database systems & SQL', 'डेटाबेस प्रणाली और SQL'), difficulty: bi('Intermediate', 'मध्यम'), readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Database Query Practice', 'डेटाबेस क्वेरी अभ्यास'),
  description: bi('Practice reading a simplified SQL execution plan and compare scan, index, and concurrent workload costs.', 'सरल SQL execution plan पढ़ें और scan, index तथा concurrent workload लागत तुलना करें।'),
  learningFocus: bi('Select a plausible access path by relating query shape, table volume, index coverage, and concurrent load.', 'Query प्रकार, table आकार, index coverage और concurrent load से उपयुक्त access path चुनें।'),
  keywords: bi(['database', 'SQL', 'query plan', 'EXPLAIN', 'SELECT', 'JOIN', 'WHERE', 'index scan', 'table scan', 'B-tree', 'B-Tree', 'composite index', 'selectivity', 'query optimization', 'transaction', 'concurrency'], ['डेटाबेस', 'SQL', 'क्वेरी प्लान', 'EXPLAIN', 'SELECT', 'JOIN', 'WHERE', 'index scan', 'table scan', 'B-tree', 'B-Tree', 'composite index', 'selectivity', 'query optimization', 'transaction', 'concurrency']),
  analogy: bi('A query planner is a route chooser: it weighs scanning every aisle against following an index to a smaller set of rows.', 'Query planner रास्ता चुनने वाला है: हर पंक्ति scan करने और index से कम rows खोजने की तुलना करता है।'),
  sliders: [
    { key: 'rowVolume', min: 1, max: 100, step: 1, defaultValue: 50, unit: 'k rows', label: bi('Table row volume', 'टेबल पंक्ति मात्रा'), description: bi('Increase relation size to change scan work.', 'Scan काम बदलने के लिए relation आकार बढ़ाएँ।'), formatValue: (v) => `${v}k rows` },
    { key: 'indexCoverage', min: 0, max: 100, step: 1, defaultValue: 70, unit: '%', label: bi('Index coverage / query type', 'Index coverage / query type'), description: bi('The control maps coverage bands to SELECT, WHERE, or JOIN in the execution trace.', 'यह नियंत्रण coverage के आधार पर execution trace में SELECT, WHERE या JOIN दिखाता है।'), formatValue: (v) => `${v < 34 ? 'SELECT' : v < 67 ? 'WHERE' : 'JOIN'} · ${v}%` },
    { key: 'concurrency', min: 0, max: 100, step: 1, defaultValue: 25, unit: '%', label: bi('Concurrent read / write load', 'समवर्ती read / write load'), description: bi('Higher concurrent activity adds simplified contention overhead.', 'अधिक concurrent activity सरल contention overhead जोड़ती है।'), formatValue: (v) => `${v}% load` },
  ],
  presets: [
    { id: 'selective-where', title: bi('Selective WHERE query', 'Selective WHERE query'), badge: bi('Index path', 'Index path'), description: bi('A large table and selective index can favor a lookup.', 'बड़ी table और selective index lookup को बेहतर कर सकते हैं।'), values: { rowVolume: 90, indexCoverage: 95, concurrency: 15 } },
    { id: 'small-table-select', title: bi('Small table SELECT', 'छोटी table SELECT'), badge: bi('Scan candidate', 'Scan विकल्प'), description: bi('Direct scan may be competitive for small relations.', 'छोटी relation में direct scan उचित हो सकता है।'), values: { rowVolume: 8, indexCoverage: 35, concurrency: 10 } },
    { id: 'busy-join', title: bi('Concurrent join workload', 'समवर्ती join workload'), badge: bi('Contention', 'Contention'), description: bi('Increase table size and concurrent activity.', 'Table आकार और concurrent activity बढ़ाएँ।'), values: { rowVolume: 75, indexCoverage: 60, concurrency: 85 } },
  ],
  inBrief: {
    whatHappens: bi('A database parses SQL, plans an access path, reads required pages, and returns matching rows. Indexes can reduce candidate rows but require maintenance.', 'Database SQL parse कर access path plan करता, pages पढ़ता और matching rows लौटाता है। Index candidate rows घटाते हैं, पर maintenance चाहिए।'),
    whyItMatters: bi('Query shape matters: WHERE predicates, JOIN keys, row estimates, and selectivity affect plan quality.', 'Query रूप महत्वपूर्ण है: WHERE predicates, JOIN keys, row estimates और selectivity plan बदलते हैं।'),
    homeostasis: bi('A B-tree narrows lookup using ordered keys; concurrent reads and writes can add locking, cache, and I/O pressure.', 'B-tree क्रमित keys से lookup सीमित करता है; concurrent reads/writes lock, cache और I/O दबाव जोड़ते हैं।'),
    examTakeaway: bi('A selective predicate on a large table may benefit from an index; full-result queries and small tables can favor scans.', 'बड़ी table का selective predicate index से लाभ पा सकता है; full-result query और छोटी table में scan बेहतर हो सकता है।'),
    keyRules: bi('A B-tree keeps keys ordered for efficient lookup and range scans. Index cost includes storage and write maintenance; the query planner weighs selectivity, row estimates, and rows fetched when choosing an access path.', 'B-tree कुशल lookup और range scan के लिए keys क्रमित रखता है। Index में storage और write maintenance लागत है; access path चुनते समय planner selectivity, row estimates और fetch की जाने वाली rows देखता है।'),
    commonMistakes: bi('An index is not automatically faster: low-selectivity or full-table queries may scan more efficiently. Do not ignore write costs, stale statistics, or the difference between an index scan and the final row fetches.', 'Index हमेशा तेज़ नहीं: कम selectivity या पूरी table वाली query scan से बेहतर हो सकती है। Write लागत, stale statistics, और index scan तथा अंतिम row fetch में अंतर न भूलें।'),
  },
  quiz: [
    { question: bi('Which SQL clause most directly filters rows?', 'कौन-सा SQL clause rows filter करता है?'), options: { en: ['WHERE', 'ORDER BY only', 'CREATE DATABASE', 'COMMIT'], hi: ['WHERE', 'केवल ORDER BY', 'CREATE DATABASE', 'COMMIT'] }, correctIndex: 0, explanation: bi('WHERE applies row predicates to filter a result.', 'WHERE परिणाम छाँटने के लिए row predicates लगाता है।') },
    { question: bi('When may a table scan be sensible?', 'Table scan कब उचित हो सकता है?'), options: { en: ['When most rows are needed or the table is small', 'Only when indexes are corrupted', 'Whenever there is a JOIN', 'Never'], hi: ['जब अधिकतर rows चाहिए या table छोटी हो', 'केवल index खराब होने पर', 'हर JOIN में', 'कभी नहीं'] }, correctIndex: 0, explanation: bi('Scanning can be cheaper than index traversal plus fetching many rows.', 'कई rows fetch करने में index traversal से scan सस्ता हो सकता है।') },
    { question: bi('What is a common index trade-off?', 'Index का सामान्य संतुलन क्या है?'), options: { en: ['Faster selective reads but storage/write maintenance cost', 'No storage and no writes', 'It changes query meaning', 'It removes the need for transactions'], hi: ['चुनिंदा read तेज़ पर storage/write maintenance लागत', 'न storage न write', 'Query अर्थ बदलता है', 'Transaction की जरूरत हटाता है'] }, correctIndex: 0, explanation: bi('Indexes consume resources and must be maintained as data changes.', 'Data बदलने पर indexes resources लेते और maintain करने पड़ते हैं।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Choose a query shape and predict whether scan or index is plausible.', 'Adjust row volume and coverage; compare estimated plan costs.', 'Raise concurrent load and explain any new bottleneck.'], hi: ['Query रूप चुनकर scan या index का अनुमान लगाएँ।', 'Row volume और coverage बदलकर plan लागत तुलना करें।', 'Concurrent load बढ़ाकर नया bottleneck बताएँ।'] },
    tutorHint: bi('Ask how many rows the query returns before assuming an index is always faster.', 'Index हमेशा तेज़ है मानने से पहले पूछें कि query कितनी rows लौटाती है।'),
    challenge: bi('Find a setting where a scan is competitive and another where an index clearly helps.', 'एक ऐसी स्थिति खोजें जहाँ scan प्रतिस्पर्धी और दूसरी जहाँ index उपयोगी हो।'),
  },
  reportSummary: bi('Query practice report: record query shape, row volume, index coverage, concurrency, chosen access path, and the cost trade-off.', 'Query अभ्यास रिपोर्ट: query रूप, row volume, index coverage, concurrency, चुना access path और लागत संतुलन दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
