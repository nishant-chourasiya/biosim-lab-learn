export const SUBJECTS = [
  {
    id: 'biology',
    title: { en: 'Biology', hi: 'जीवविज्ञान' },
    description: {
      en: 'Explore living systems through interactive models and guided lessons.',
      hi: 'इंटरैक्टिव मॉडल और मार्गदर्शित पाठों से जीवित प्रणालियों को समझें।',
    },
    examFocus: {
      en: 'NEET and foundational life-science study.',
      hi: 'NEET और जीवन-विज्ञान की बुनियादी तैयारी।',
    },
    learningFocus: {
      en: 'Conceptual understanding of cells, genetics, ecology, and physiology.',
      hi: 'कोशिका, आनुवंशिकी, पारिस्थितिकी और शरीर क्रिया विज्ञान की वैचारिक समझ।',
    },
  },
  {
    id: 'chemistry',
    title: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    description: {
      en: 'Build chemistry concepts from atomic foundations to reactions and systems.',
      hi: 'परमाणु की बुनियाद से अभिक्रियाओं और रासायनिक प्रणालियों तक अवधारणाएँ सीखें।',
    },
    examFocus: {
      en: 'NEET, JEE, and foundational chemistry study.',
      hi: 'NEET, JEE और रसायन विज्ञान की बुनियादी तैयारी।',
    },
    learningFocus: {
      en: 'Connect chemical structure, properties, and transformations.',
      hi: 'रासायनिक संरचना, गुणों और परिवर्तन के बीच संबंध समझें।',
    },
  },
  {
    id: 'computer-science',
    title: { en: 'Computer Science', hi: 'कंप्यूटर विज्ञान' },
    description: {
      en: 'Build practical understanding of data structures, database systems, and computational trade-offs.',
      hi: 'डेटा संरचनाओं, डेटाबेस प्रणालियों और कम्प्यूटेशनल संतुलन की व्यावहारिक समझ बनाएँ।',
    },
    examFocus: {
      en: 'Computer-science foundations, data systems, and query reasoning.',
      hi: 'कंप्यूटर विज्ञान की बुनियाद, डेटा प्रणालियाँ और क्वेरी तर्क।',
    },
    learningFocus: {
      en: 'Trace how indexes and transaction concurrency affect real system behavior.',
      hi: 'इंडेक्स और ट्रांज़ैक्शन समवर्तीता से सिस्टम का व्यवहार कैसे बदलता है, समझें।',
    },
  },
  {
    id: 'web-development',
    title: { en: 'Web Development', hi: 'वेब डेवलपमेंट' },
    description: {
      en: 'Explore how modern web delivery, caching, and backend capacity shape responsive applications.',
      hi: 'आधुनिक वेब डिलीवरी, कैशिंग और backend क्षमता से responsive एप्लिकेशन कैसे बनते हैं, जानें।',
    },
    examFocus: {
      en: 'Beginner-to-advanced web architecture and performance concepts.',
      hi: 'शुरुआती से उन्नत वेब संरचना और प्रदर्शन अवधारणाएँ।',
    },
    learningFocus: {
      en: 'Connect browser-facing delivery choices to origin load and user-perceived latency.',
      hi: 'वेब डिलीवरी के चुनावों को origin load और उपयोगकर्ता latency से जोड़ें।',
    },
  },
];

export const SUBJECT_MAP = Object.fromEntries(
  SUBJECTS.map((subject) => [subject.id, subject])
);
