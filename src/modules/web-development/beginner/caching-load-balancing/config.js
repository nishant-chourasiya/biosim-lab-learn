export const DEFAULT_PARAMS = {
  incomingTraffic: 800,
  cacheHitRatio: 70,
  backendCapacity: 1000,
};

export const CONFIG = {
  id: 'caching-load-balancing',
  subjectId: 'web-development',
  level: 'beginner',
  interactiveTypes: ['simulation', 'visualizer'],
  tier: 'basic',
  order: 1,
  iconName: 'Server',
  accent: 'cyan',
  category: { en: 'Web infrastructure', hi: 'वेब अवसंरचना' },
  difficulty: { en: 'Foundation', hi: 'बुनियादी' },
  readTime: { en: '~7 mins', hi: '~7 मिनट' },
  title: {
    en: 'Caching, CDN & Load Balancing',
    hi: 'कैशिंग, CDN और लोड बैलेंसिंग',
  },
  description: {
    en: 'See how cache hits, request traffic, and backend capacity affect origin load and response latency.',
    hi: 'कैश हिट, अनुरोध ट्रैफ़िक और बैकएंड क्षमता से origin load और response latency कैसे बदलते हैं, देखें।',
  },
  learningFocus: {
    en: 'Reduce repeated origin work while balancing traffic across available servers.',
    hi: 'बार-बार होने वाले origin कार्य को कम करें और ट्रैफ़िक को उपलब्ध सर्वरों में बाँटें।',
  },
  keywords: {
    en: ['cache', 'CDN', 'edge', 'origin', 'requests', 'latency', 'traffic'],
    hi: ['कैश', 'CDN', 'एज', 'origin', 'अनुरोध', 'विलंबता', 'ट्रैफ़िक'],
  },
  tags: { en: ['performance', 'scaling'], hi: ['प्रदर्शन', 'स्केलिंग'] },
  keyParameters: [
    { en: 'Incoming request traffic', hi: 'आने वाला अनुरोध ट्रैफ़िक' },
    { en: 'Cache hit ratio / TTL', hi: 'कैश हिट अनुपात / TTL' },
    { en: 'Backend server capacity', hi: 'बैकएंड सर्वर क्षमता' },
  ],
  analogy: {
    en: 'A CDN is a nearby library shelf: serve popular copies locally, and send only misses back to the central archive.',
    hi: 'CDN पास की पुस्तकालय शेल्फ जैसा है: लोकप्रिय प्रतियाँ स्थानीय रूप से दें और केवल misses को केंद्रीय archive तक भेजें।',
  },
  sliders: [
    {
      key: 'incomingTraffic',
      min: 50,
      max: 3000,
      step: 50,
      unit: 'req/s',
      label: { en: 'Incoming request traffic', hi: 'आने वाला अनुरोध ट्रैफ़िक' },
      description: {
        en: 'Requests arriving each second at the edge cache.',
        hi: 'हर सेकंड edge cache पर आने वाले अनुरोध।',
      },
      formatValue: (value) => `${Number(value).toLocaleString()} req/s`,
    },
    {
      key: 'cacheHitRatio',
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      label: { en: 'Cache hit ratio / TTL', hi: 'कैश हिट अनुपात / TTL' },
      description: {
        en: 'Higher hit ratio (often improved by a suitable TTL) keeps more requests at the edge.',
        hi: 'अधिक hit ratio (अक्सर उचित TTL से) अधिक अनुरोधों को edge पर ही रखता है।',
      },
      formatValue: (value) => `${value}%`,
    },
    {
      key: 'backendCapacity',
      min: 100,
      max: 4000,
      step: 100,
      unit: 'req/s',
      label: { en: 'Backend server capacity', hi: 'बैकएंड सर्वर क्षमता' },
      description: {
        en: 'Maximum sustainable origin requests per second across the server pool.',
        hi: 'सर्वर पूल द्वारा प्रति सेकंड सँभाले जा सकने वाले अधिकतम origin अनुरोध।',
      },
      formatValue: (value) => `${Number(value).toLocaleString()} req/s`,
    },
  ],
  presets: [
    {
      id: 'hot-content',
      title: { en: 'Popular cached content', hi: 'लोकप्रिय कैश्ड सामग्री' },
      badge: { en: 'Low origin load', hi: 'कम origin load' },
      description: {
        en: 'A high hit ratio serves repeated reads at the edge and protects the origin.',
        hi: 'अधिक hit ratio दोहराए गए reads को edge पर देता है और origin को बचाता है।',
      },
      values: { incomingTraffic: 1800, cacheHitRatio: 92, backendCapacity: 1000 },
    },
    {
      id: 'cache-stampede',
      title: { en: 'Cache miss surge', hi: 'कैश miss की अचानक वृद्धि' },
      badge: { en: 'Origin pressure', hi: 'Origin पर दबाव' },
      description: {
        en: 'Low cache hits send a traffic burst to a backend pool with limited capacity.',
        hi: 'कम cache hits सीमित क्षमता वाले backend pool पर ट्रैफ़िक की अचानक वृद्धि भेजते हैं।',
      },
      values: { incomingTraffic: 2400, cacheHitRatio: 25, backendCapacity: 700 },
    },
    {
      id: 'scale-origin',
      title: { en: 'Scale the backend pool', hi: 'बैकएंड पूल बढ़ाएँ' },
      badge: { en: 'More capacity', hi: 'अधिक क्षमता' },
      description: {
        en: 'Add origin capacity to reduce queueing when the edge must forward cache misses.',
        hi: 'जब edge को cache misses भेजने पड़ें, queue कम करने के लिए origin क्षमता बढ़ाएँ।',
      },
      values: { incomingTraffic: 2200, cacheHitRatio: 45, backendCapacity: 3000 },
    },
  ],
  inBrief: {
    whatHappens: {
      en: 'A cache hit is served near the user; a miss reaches the origin. A CDN distributes cached content geographically, while load balancing shares origin work across servers.',
      hi: 'Cache hit उपयोगकर्ता के पास से मिलता है; miss origin तक जाता है। CDN सामग्री बाँटता है और load balancer origin का काम सर्वरों में बाँटता है।',
    },
    whyItMatters: {
      en: 'A higher hit ratio reduces backend requests and often improves latency. Capacity planning matters because a miss surge can still overload the origin.',
      hi: 'अधिक hit ratio backend requests घटाता और अक्सर latency सुधारता है। Miss की अचानक वृद्धि origin को overload कर सकती है, इसलिए क्षमता योजना ज़रूरी है।',
    },
    homeostasis: {
      en: 'CDNs, reverse proxies, and balanced server pools keep production services responsive during demand spikes.',
      hi: 'CDN, reverse proxy और balanced server pool माँग बढ़ने पर भी production services को responsive रखते हैं।',
    },
    examTakeaway: {
      en: 'Concept check: origin request rate ≈ incoming traffic × (1 − cache hit ratio). A cache lowers origin load; a load balancer does not create backend capacity.',
      hi: 'अवधारणा: origin request rate ≈ incoming traffic × (1 − cache hit ratio)। Cache origin load घटाता है; load balancer backend क्षमता नहीं बनाता।',
    },
  },
  quiz: [
    {
      question: { en: 'What does a cache hit usually do to origin request load?', hi: 'Cache hit सामान्यतः origin request load के साथ क्या करता है?' },
      options: {
        en: ['Reduces it because the cached response is served at the edge', 'Increases it by sending two requests', 'Has no effect on origin requests', 'Adds a backend server'],
        hi: ['इसे घटाता है क्योंकि cached response edge से मिलता है', 'दो requests भेजकर इसे बढ़ाता है', 'Origin requests पर असर नहीं', 'एक backend server जोड़ता है'],
      },
      correctIndex: 0,
      explanation: { en: 'A hit is served from cache, so that request does not need to be fetched from the origin.', hi: 'Hit cache से मिलता है, इसलिए उस अनुरोध को origin से fetch नहीं करना पड़ता।' },
    },
    {
      question: { en: 'A load balancer primarily helps by…', hi: 'Load balancer मुख्यतः किस काम में मदद करता है?' },
      options: {
        en: ['Distributing requests across backend servers', 'Increasing cache hit ratio automatically', 'Compressing every database table', 'Removing network latency'],
        hi: ['अनुरोधों को backend servers में बाँटकर', 'अपने-आप cache hit ratio बढ़ाकर', 'हर database table compress करके', 'Network latency हटाकर'],
      },
      correctIndex: 0,
      explanation: { en: 'Load balancing spreads work across a server pool; it cannot eliminate latency or create capacity by itself.', hi: 'Load balancing server pool में काम बाँटता है; यह latency मिटा या स्वयं capacity बना नहीं सकता।' },
    },
    {
      question: { en: 'What is the likely result of a low cache hit ratio during a traffic spike?', hi: 'ट्रैफ़िक बढ़ने पर cache hit ratio कम हो तो संभावित परिणाम क्या है?' },
      options: {
        en: ['More requests reach the origin and backend load rises', 'Origin load falls to zero', 'Backend capacity doubles', 'All requests become cache hits'],
        hi: ['अधिक अनुरोध origin तक जाते हैं और backend load बढ़ता है', 'Origin load शून्य हो जाता है', 'Backend capacity दोगुनी होती है', 'सभी अनुरोध cache hit बनते हैं'],
      },
      correctIndex: 0,
      explanation: { en: 'A miss is forwarded to the origin, so low hit ratios expose the backend to more of the incoming traffic.', hi: 'Miss origin को forward होता है, इसलिए कम hit ratio में backend तक अधिक incoming traffic पहुँचता है।' },
    },
  ],
};
