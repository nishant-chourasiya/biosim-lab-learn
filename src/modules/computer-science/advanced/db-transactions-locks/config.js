export const DEFAULT_PARAMS = {
  concurrentSessions: 50,
  lockHoldMs: 200,
  contention: 35,
};

export const CONFIG = {
  id: 'db-transactions-locks',
  subjectId: 'computer-science',
  level: 'advanced',
  interactiveTypes: ['simulation', 'visualizer', 'practice'],
  tier: 'advance',
  order: 3,
  iconName: 'Workflow',
  accent: 'rose',
  category: { en: 'Database systems', hi: 'डेटाबेस प्रणालियाँ' },
  difficulty: { en: 'Advanced', hi: 'उन्नत' },
  readTime: { en: '~9 mins', hi: '~9 मिनट' },
  title: {
    en: 'Transactions, Locks & Concurrency',
    hi: 'ट्रांज़ैक्शन, लॉक और समवर्तीता',
  },
  description: {
    en: 'Explore how concurrent sessions queue for locks and how lock duration and contention affect throughput and waits.',
    hi: 'जानें कि concurrent sessions locks के लिए कैसे queue करते हैं और lock अवधि तथा contention throughput व wait को कैसे बदलते हैं।',
  },
  learningFocus: {
    en: 'Reason about isolation, lock waits, throughput limits, and deadlock risk under competing transactions.',
    hi: 'प्रतिस्पर्धी transactions में isolation, lock waits, throughput सीमा और deadlock risk समझें।',
  },
  keywords: {
    en: ['transaction', 'lock', 'concurrency', 'deadlock', 'isolation', 'queue', 'throughput'],
    hi: ['ट्रांज़ैक्शन', 'लॉक', 'समवर्तीता', 'डेडलॉक', 'आइसोलेशन', 'कतार', 'थ्रूपुट'],
  },
  tags: { en: ['ACID', 'contention'], hi: ['ACID', 'कंटेंशन'] },
  keyParameters: [
    { en: 'Concurrent sessions', hi: 'समवर्ती sessions' },
    { en: 'Lock hold duration', hi: 'लॉक धारण अवधि' },
    { en: 'Contention / deadlock risk', hi: 'कंटेंशन / डेडलॉक जोखिम' },
  ],
  analogy: {
    en: 'A lock is a single key to a shared room: longer visits and more people waiting increase the queue.',
    hi: 'Lock साझा कमरे की एक चाबी जैसा है: लंबा उपयोग और अधिक प्रतीक्षा करने वाले लोग queue बढ़ाते हैं।',
  },
  sliders: [
    {
      key: 'concurrentSessions',
      min: 1,
      max: 200,
      step: 1,
      unit: 'sessions',
      label: { en: 'Concurrent sessions', hi: 'समवर्ती sessions' },
      description: { en: 'Transactions that may compete for shared rows or resources.', hi: 'ऐसे transactions जो साझा rows या resources के लिए प्रतिस्पर्धा कर सकते हैं।' },
      formatValue: (value) => `${value} sessions`,
    },
    {
      key: 'lockHoldMs',
      min: 20,
      max: 1000,
      step: 10,
      unit: 'ms',
      label: { en: 'Lock hold duration', hi: 'लॉक धारण अवधि' },
      description: { en: 'How long a transaction holds its contested lock before release.', hi: 'Transaction contested lock को release करने से पहले कितनी देर रखता है।' },
      formatValue: (value) => `${value} ms`,
    },
    {
      key: 'contention',
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      label: { en: 'Contention / deadlock risk', hi: 'कंटेंशन / डेडलॉक जोखिम' },
      description: { en: 'How often sessions need the same locked resources at overlapping times.', hi: 'Sessions को एक ही locked resources की एक ही समय पर कितनी बार ज़रूरत पड़ती है।' },
      formatValue: (value) => `${value}%`,
    },
  ],
  presets: [
    {
      id: 'short-locks',
      title: { en: 'Short transactions', hi: 'छोटे transactions' },
      badge: { en: 'High throughput', hi: 'अधिक throughput' },
      description: { en: 'Short lock holds and modest contention keep the waiting queue small.', hi: 'कम lock अवधि और सीमित contention प्रतीक्षा कतार छोटी रखते हैं।' },
      values: { concurrentSessions: 30, lockHoldMs: 60, contention: 15 },
    },
    {
      id: 'hot-row',
      title: { en: 'Hot-row contention', hi: 'Hot-row contention' },
      badge: { en: 'Queue grows', hi: 'कतार बढ़ती है' },
      description: { en: 'Many sessions compete for the same resource while locks are held for longer.', hi: 'लंबे lock hold के दौरान कई sessions एक ही resource के लिए प्रतिस्पर्धा करते हैं।' },
      values: { concurrentSessions: 120, lockHoldMs: 550, contention: 82 },
    },
    {
      id: 'deadlock-risk',
      title: { en: 'High contention edge case', hi: 'अधिक contention edge case' },
      badge: { en: 'Deadlock risk', hi: 'Deadlock जोखिम' },
      description: { en: 'A heavily shared workload makes lock ordering and short transactions especially important.', hi: 'अत्यधिक साझा workload में lock ordering और छोटे transactions खास तौर पर महत्वपूर्ण हैं।' },
      values: { concurrentSessions: 180, lockHoldMs: 400, contention: 96 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'Transactions group database operations. Locks coordinate conflicting access so isolation rules can be preserved; competing sessions may wait until a lock is released.',
      hi: 'Transactions database operations को समूहित करते हैं। Locks conflicting access को नियंत्रित करते हैं; प्रतिस्पर्धी sessions lock release होने तक प्रतीक्षा कर सकते हैं।',
    },
    whyItMatters: {
      en: 'Long lock holds and hot shared rows increase waiting and reduce throughput. Deadlocks occur when transactions wait in a cycle; databases detect and abort one participant.',
      hi: 'लंबे lock holds और साझा hot rows प्रतीक्षा बढ़ाते और throughput घटाते हैं। Deadlock में transactions चक्र में प्रतीक्षा करते हैं; डेटाबेस एक को abort करता है।',
    },
    homeostasis: {
      en: 'Keep transactions short, access shared resources consistently, and use appropriate isolation and retry handling to keep systems responsive.',
      hi: 'Transactions छोटे रखें, shared resources एक समान क्रम में लें, और उपयुक्त isolation व retry handling से सिस्टम responsive रखें।',
    },
    examTakeaway: {
      en: 'Concept check: more concurrency does not guarantee more throughput when a shared lock is the bottleneck; lock duration and contention shape queueing.',
      hi: 'अवधारणा: साझा lock bottleneck हो तो अधिक concurrency से throughput अनिवार्य रूप से नहीं बढ़ता; lock अवधि और contention queueing तय करते हैं।',
    },
  },
  quiz: [
    {
      question: { en: 'What commonly increases lock-wait time?', hi: 'Lock-wait समय सामान्यतः किससे बढ़ता है?' },
      options: {
        en: ['Longer lock holds and more competing sessions', 'Shorter transactions with no shared data', 'Removing all conflicting access', 'A smaller queue'],
        hi: ['लंबे lock holds और अधिक प्रतिस्पर्धी sessions', 'कम shared data वाले छोटे transactions', 'सभी conflicting access हटाना', 'छोटी queue'],
      },
      correctIndex: 0,
      explanation: { en: 'More sessions competing for a resource held longer increases the chance and duration of waiting.', hi: 'लंबे समय तक resource रखने पर अधिक sessions प्रतिस्पर्धा करें तो प्रतीक्षा की संभावना और अवधि बढ़ती है।' },
    },
    {
      question: { en: 'A deadlock is best described as…', hi: 'Deadlock का सबसे अच्छा वर्णन क्या है?' },
      options: {
        en: ['Transactions waiting on one another in a cycle', 'A transaction that finishes quickly', 'A cached query result', 'A database index'],
        hi: ['Transactions का चक्र में एक-दूसरे की प्रतीक्षा करना', 'जल्दी पूरा होने वाला transaction', 'Cached query result', 'डेटाबेस index'],
      },
      correctIndex: 0,
      explanation: { en: 'A wait cycle prevents each participant from proceeding until the system detects and breaks the cycle.', hi: 'Wait cycle में कोई participant आगे नहीं बढ़ता जब तक सिस्टम इसे पहचानकर तोड़े नहीं।' },
    },
    {
      question: { en: 'How can applications reduce lock contention?', hi: 'Applications lock contention कैसे घटा सकती हैं?' },
      options: {
        en: ['Keep transactions short and acquire resources consistently', 'Hold locks while waiting for user input', 'Add unrelated work inside transactions', 'Retry every error immediately without limits'],
        hi: ['Transactions छोटे रखें और resources एक समान क्रम में लें', 'User input की प्रतीक्षा करते हुए locks रखें', 'Transactions में असंबंधित काम जोड़ें', 'हर error पर बिना सीमा तुरंत retry करें'],
      },
      correctIndex: 0,
      explanation: { en: 'Short, consistently ordered transactions reduce lock duration and help prevent cyclic waits.', hi: 'छोटे और समान क्रम वाले transactions lock अवधि घटाते और cyclic waits रोकने में मदद करते हैं।' },
    },
  ],
};
