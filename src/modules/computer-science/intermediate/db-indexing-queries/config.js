export const DEFAULT_PARAMS = {
  tableRows: 500000,
  indexCoverage: 80,
  readRatio: 85,
};

export const CONFIG = {
  id: 'db-indexing-queries',
  subjectId: 'computer-science',
  level: 'intermediate',
  interactiveTypes: ['simulation', 'visualizer', 'practice'],
  tier: 'intermediate',
  order: 2,
  iconName: 'Database',
  accent: 'violet',
  category: { en: 'Database systems', hi: 'डेटाबेस प्रणालियाँ' },
  difficulty: { en: 'Intermediate', hi: 'मध्यम' },
  readTime: { en: '~8 mins', hi: '~8 मिनट' },
  title: {
    en: 'Database Indexing & Query Execution',
    hi: 'डेटाबेस इंडेक्सिंग और क्वेरी निष्पादन',
  },
  description: {
    en: 'Compare full scans with indexed lookups and explore how table size, index coverage, and workload mix affect cost.',
    hi: 'Full scan और indexed lookup की तुलना करें और जानें कि table size, index coverage और workload से लागत कैसे बदलती है।',
  },
  learningFocus: {
    en: 'Indexes speed selective reads but consume storage and add write-maintenance work.',
    hi: 'Index चुनिंदा reads तेज़ करता है, पर storage लेता और writes में maintenance जोड़ता है।',
  },
  keywords: {
    en: ['database', 'index', 'B-tree', 'query', 'table scan', 'selectivity', 'SQL'],
    hi: ['डेटाबेस', 'इंडेक्स', 'B-tree', 'क्वेरी', 'टेबल स्कैन', 'सेलेक्टिविटी', 'SQL'],
  },
  tags: { en: ['query plan', 'read-write tradeoff'], hi: ['क्वेरी प्लान', 'रीड-राइट संतुलन'] },
  keyParameters: [
    { en: 'Table row count', hi: 'टेबल पंक्तियों की संख्या' },
    { en: 'Index selectivity / coverage', hi: 'इंडेक्स सेलेक्टिविटी / कवरेज' },
    { en: 'Read-to-write ratio', hi: 'रीड-टू-राइट अनुपात' },
  ],
  analogy: {
    en: 'An index is like a book’s contents page: it narrows the search, but every edit may require updating that contents page.',
    hi: 'इंडेक्स किताब के विषय-सूची जैसा है: खोज सीमित करता है, पर हर बदलाव में विषय-सूची अपडेट करनी पड़ सकती है।',
  },
  sliders: [
    {
      key: 'tableRows',
      min: 10000,
      max: 5000000,
      step: 10000,
      unit: 'rows',
      label: { en: 'Table row count', hi: 'टेबल पंक्तियों की संख्या' },
      description: { en: 'Approximate number of records that a query may need to examine.', hi: 'रिकॉर्ड की अनुमानित संख्या जिन्हें क्वेरी को जाँचना पड़ सकता है।' },
      formatValue: (value) => `${(Number(value) / 1000000).toFixed(Number(value) < 1000000 ? 2 : 1)}M rows`,
    },
    {
      key: 'indexCoverage',
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      label: { en: 'Index selectivity / coverage', hi: 'इंडेक्स सेलेक्टिविटी / कवरेज' },
      description: { en: 'How effectively the index narrows candidates for this read query.', hi: 'Read query के लिए index candidates को कितनी प्रभावी तरह सीमित करता है।' },
      formatValue: (value) => `${value}%`,
    },
    {
      key: 'readRatio',
      min: 0,
      max: 100,
      step: 1,
      unit: '% reads',
      label: { en: 'Read-to-write ratio', hi: 'रीड-टू-राइट अनुपात' },
      description: { en: 'Share of workload that reads; remaining operations are writes.', hi: 'वर्कलोड का read हिस्सा; शेष operations writes हैं।' },
      formatValue: (value) => `${value}% reads`,
    },
  ],
  presets: [
    {
      id: 'selective-read',
      title: { en: 'Selective lookup', hi: 'चुनिंदा lookup' },
      badge: { en: 'Index wins', hi: 'Index तेज़' },
      description: { en: 'A large table, selective index, and read-heavy workload reward indexed access.', hi: 'बड़ी table, उपयोगी index और read-heavy workload indexed access को लाभ देते हैं।' },
      values: { tableRows: 2000000, indexCoverage: 95, readRatio: 92 },
    },
    {
      id: 'write-heavy',
      title: { en: 'Write-heavy workload', hi: 'Write-heavy workload' },
      badge: { en: 'Maintenance cost', hi: 'Maintenance लागत' },
      description: { en: 'Writes must maintain index entries; low read share can make that trade-off less useful.', hi: 'Writes में index entries maintain करनी पड़ती हैं; कम read share में यह संतुलन कम उपयोगी हो सकता है।' },
      values: { tableRows: 800000, indexCoverage: 90, readRatio: 15 },
    },
    {
      id: 'small-table',
      title: { en: 'Small table scan', hi: 'छोटी table scan' },
      badge: { en: 'Check the plan', hi: 'प्लान जाँचें' },
      description: { en: 'For a small table, a scan can be competitive because index traversal also has a cost.', hi: 'छोटी table में scan प्रतिस्पर्धी हो सकता है क्योंकि index traversal की भी लागत होती है।' },
      values: { tableRows: 50000, indexCoverage: 45, readRatio: 75 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'A full table scan examines rows directly. An index (commonly a B-tree) narrows the search path, then the database fetches matching rows.',
      hi: 'Full table scan पंक्तियों को सीधे जाँचता है। Index (अक्सर B-tree) खोज का रास्ता सीमित करता है, फिर matching rows fetch होती हैं।',
    },
    whyItMatters: {
      en: 'Selective reads over large tables can become much cheaper with an index. Indexes add storage and write-maintenance cost, and a poor selectivity may not avoid much work.',
      hi: 'बड़ी table पर selective reads index से सस्ती हो सकती हैं। Index storage और write-maintenance लागत जोड़ते हैं; कम selectivity में काम कम नहीं होता।',
    },
    homeostasis: {
      en: 'Query planners choose access paths using statistics, indexes, and estimated costs; inspect real query plans before adding indexes.',
      hi: 'Query planner statistics, indexes और अनुमानित लागत से access path चुनता है; index जोड़ने से पहले वास्तविक query plan देखें।',
    },
    examTakeaway: {
      en: 'Concept check: an index can reduce rows examined for a selective predicate, but it does not make every query faster and can slow writes.',
      hi: 'अवधारणा: selective predicate पर index जाँची गई rows घटा सकता है, लेकिन हर query तेज़ नहीं करता और writes धीमी कर सकता है।',
    },
  },
  quiz: [
    {
      question: { en: 'When is an index most likely to help a read?', hi: 'Read में index कब सबसे अधिक मदद कर सकता है?' },
      options: {
        en: ['A selective condition on a large table', 'Every row is required and the table is tiny', 'A query does not filter or join anything', 'A database has no disk or memory'],
        hi: ['बड़ी table पर selective condition', 'सभी rows चाहिए और table बहुत छोटी है', 'Query में कोई filter या join नहीं', 'डेटाबेस में disk या memory नहीं'],
      },
      correctIndex: 0,
      explanation: { en: 'Selective predicates can use the index to avoid examining many unrelated rows.', hi: 'Selective predicate index से असंबंधित बहुत-सी rows जाँचने से बच सकता है।' },
    },
    {
      question: { en: 'What is a common cost of maintaining an index?', hi: 'Index maintain करने की सामान्य लागत क्या है?' },
      options: {
        en: ['Extra storage and work on writes', 'All reads become sequential scans', 'Rows can no longer be updated', 'It removes the need for query planning'],
        hi: ['अतिरिक्त storage और writes पर काम', 'सभी reads sequential scan बन जाते हैं', 'Rows update नहीं हो सकतीं', 'Query planning की ज़रूरत खत्म'],
      },
      correctIndex: 0,
      explanation: { en: 'Insert, update, and delete operations may also need to update index structures.', hi: 'Insert, update और delete में index structures भी update करने पड़ सकते हैं।' },
    },
    {
      question: { en: 'Why might a database scan a small table instead of using its index?', hi: 'छोटी table में डेटाबेस index के बजाय scan क्यों कर सकता है?' },
      options: {
        en: ['Scanning a few rows can cost less than index traversal plus row fetches', 'Indexes are only used for writes', 'A scan always has lower cost on every table', 'The index changes query results'],
        hi: ['कुछ rows scan करना index traversal और row fetch से सस्ता हो सकता है', 'Index केवल writes में उपयोग होता है', 'हर table में scan हमेशा सस्ता है', 'Index query परिणाम बदलता है'],
      },
      correctIndex: 0,
      explanation: { en: 'The planner compares estimated costs; for small tables, direct scanning can be cheaper.', hi: 'Planner अनुमानित लागत की तुलना करता है; छोटी table में सीधा scan सस्ता हो सकता है।' },
    },
  ],
};
