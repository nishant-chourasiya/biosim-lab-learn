import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'deadlock-thread-sync',
  tier: 'advance',
  order: 11,
  iconName: 'GitFork',
  accent: 'rose',
  category: bi('Operating systems & concurrency', 'Operating systems और concurrency'),
  difficulty: bi('Advanced', 'उन्नत'),
  readTime: bi('~8 mins', '~8 मिनट'),
  title: bi('Deadlock & Thread Synchronization', 'Deadlock और Thread Synchronization'),
  description: bi(
    'Model threads competing for shared locks and compare inconsistent acquisition, global ordering, and timeout-based recovery.',
    'Shared locks के लिए प्रतिस्पर्धा करते threads का मॉडल बनाएँ और असंगत क्रम, global ordering तथा timeout recovery तुलना करें।'
  ),
  learningFocus: bi(
    'Recognize the four deadlock conditions and see how lock ordering, prevention, and bounded waits change resource progress.',
    'Deadlock की चार शर्तें पहचानें और lock ordering, prevention तथा bounded waits से resource progress कैसे बदलता है देखें।'
  ),
  keywords: bi(
    ['deadlock', 'thread synchronization', 'mutex', 'lock ordering', 'resource allocation', 'race condition', 'circular wait', 'mutual exclusion', 'hold and wait', 'timeout', 'operating system'],
    ['deadlock', 'thread synchronization', 'mutex', 'lock ordering', 'resource allocation', 'race condition', 'circular wait', 'mutual exclusion', 'hold and wait', 'timeout', 'operating system']
  ),
  analogy: bi(
    'Two cars can block each other on a one-lane bridge when each waits for the other to reverse; a shared rule for who yields prevents the standstill.',
    'एक-लेन पुल पर दो कारें एक-दूसरे के पीछे हटने की प्रतीक्षा में रुक सकती हैं; किसे रास्ता देना है इसका साझा नियम गतिरोध रोकता है।'
  ),
  sliders: [
    { key: 'threadCount', min: 2, max: 8, step: 1, defaultValue: 4, unit: 'threads', label: bi('Competing threads', 'प्रतिस्पर्धी threads'), description: bi('Increase the number of workers contending for shared resources.', 'Shared resources के लिए प्रतिस्पर्धा करते workers बढ़ाएँ।'), formatValue: (value) => `${value} threads` },
    { key: 'lockOrder', min: 0, max: 2, step: 1, defaultValue: 0, unit: '', label: bi('Lock acquisition order', 'Lock लेने का क्रम'), description: bi('Compare inconsistent acquisition, a global order, and a single-lock path.', 'असंगत क्रम, global order और single-lock path की तुलना करें।'), formatValue: (value, language) => (language === 'hi' ? ['असंगत क्रम', 'Global क्रम', 'एक lock'][Math.round(value)] : ['Inconsistent', 'Global order', 'Single lock'][Math.round(value)]) },
    { key: 'timeoutMode', min: 0, max: 2, step: 1, defaultValue: 0, unit: '', label: bi('Timeout / prevention mode', 'Timeout / prevention मोड'), description: bi('Choose no recovery, bounded timeout, or prevention by ordered acquisition.', 'Recovery नहीं, bounded timeout या ordered acquisition से prevention चुनें।'), formatValue: (value, language) => (language === 'hi' ? ['नहीं', 'Timeout', 'रोकथाम'][Math.round(value)] : ['None', 'Timeout', 'Prevention'][Math.round(value)]) },
  ],
  presets: [
    { id: 'circular-wait', title: bi('Circular wait', 'Circular wait'), badge: bi('Deadlock risk', 'Deadlock जोखिम'), description: bi('Multiple threads acquire resources inconsistently with no recovery timeout.', 'कई threads resources असंगत क्रम में लेते हैं और recovery timeout नहीं है।'), values: { threadCount: 4, lockOrder: 0, timeoutMode: 0 } },
    { id: 'global-lock-order', title: bi('Global lock ordering', 'Global lock ordering'), badge: bi('Prevention', 'रोकथाम'), description: bi('All workers acquire shared locks in the same declared order.', 'सभी workers shared locks एक ही घोषित क्रम में लेते हैं।'), values: { threadCount: 6, lockOrder: 1, timeoutMode: 2 } },
    { id: 'bounded-wait', title: bi('Bounded wait recovery', 'सीमित प्रतीक्षा recovery'), badge: bi('Timeout', 'Timeout'), description: bi('A timeout releases and retries a blocked request rather than waiting forever.', 'Timeout blocked request को अनंत प्रतीक्षा के बजाय छोड़कर फिर कोशिश करता है।'), values: { threadCount: 5, lockOrder: 0, timeoutMode: 1 } },
  ],
  inBrief: {
    whatHappens: bi('Deadlock can occur when processes hold resources while waiting for others in a cycle. Synchronization controls access to shared state so concurrent work remains correct.', 'जब प्रक्रियाएँ resources पकड़े रखते हुए चक्र में दूसरों की प्रतीक्षा करें तो deadlock हो सकता है। Synchronization साझा state तक पहुँच नियंत्रित करता है।'),
    whyItMatters: bi('Locking bugs can freeze services, stall transactions, and create unpredictable behavior under concurrent load.', 'Locking bugs services रोक सकते हैं, transactions अटका सकते हैं और concurrent load में अनिश्चित व्यवहार बना सकते हैं।'),
    homeostasis: bi('Global lock ordering prevents circular wait; timeouts and rollback can bound waiting but require safe retry behavior.', 'Global lock ordering circular wait रोकता है; timeout और rollback प्रतीक्षा सीमित करते हैं, पर सुरक्षित retry व्यवहार चाहिए।'),
    examTakeaway: bi('The four Coffman conditions are mutual exclusion, hold-and-wait, no preemption, and circular wait; all must coexist for deadlock.', 'चार Coffman शर्तें mutual exclusion, hold-and-wait, no preemption और circular wait हैं; deadlock के लिए सभी साथ चाहिए।'),
    keyRules: bi('Acquire locks in a consistent global order, keep critical sections short, and make timeout/retry behavior safe and bounded.', 'Locks एक समान global order में लें, critical sections छोटे रखें और timeout/retry को सुरक्षित व सीमित बनाएँ।'),
    commonMistakes: bi('A timeout is not the same as proving deadlock impossible, and a lock does not automatically make unrelated shared state safe.', 'Timeout का अर्थ deadlock असंभव सिद्ध करना नहीं है; lock असंबंधित shared state को अपने-आप सुरक्षित नहीं करता।'),
  },
  quiz: [
    { question: bi('Which condition completes the classic four-condition deadlock set?', 'Deadlock की चार पारंपरिक शर्तों में कौन-सी शामिल है?'), options: { en: ['Circular wait', 'Cache locality', 'Instruction pipelining', 'Packet fragmentation'], hi: ['Circular wait', 'Cache locality', 'Instruction pipelining', 'Packet fragmentation'] }, correctIndex: 0, explanation: bi('Mutual exclusion, hold-and-wait, no preemption, and circular wait are the Coffman conditions.', 'Mutual exclusion, hold-and-wait, no preemption और circular wait Coffman शर्तें हैं।') },
    { question: bi('Why can a global lock order prevent circular wait?', 'Global lock order circular wait कैसे रोकता है?'), options: { en: ['It prevents threads from acquiring locks in conflicting cycles', 'It removes all shared data', 'It gives every thread unlimited CPU time', 'It makes every operation atomic by default'], hi: ['यह threads को परस्पर चक्र वाले lock क्रम से रोकता है', 'यह सभी shared data हटा देता है', 'यह हर thread को असीम CPU समय देता है', 'यह हर operation को default रूप से atomic बनाता है'] }, correctIndex: 0, explanation: bi('A consistent order prevents a cycle in the resource-wait graph from forming.', 'एक समान क्रम resource-wait graph में चक्र बनने से रोकता है।') },
    { question: bi('What should a timeout recovery policy also define?', 'Timeout recovery policy में और क्या तय होना चाहिए?'), options: { en: ['Safe bounded retry or rollback behavior', 'A promise that retries never fail', 'A larger screen resolution', 'A different source-code font'], hi: ['सुरक्षित और सीमित retry या rollback व्यवहार', 'यह वादा कि retry कभी विफल नहीं होगा', 'बड़ा screen resolution', 'अलग source-code font'] }, correctIndex: 0, explanation: bi('Timeouts bound waiting, but retry and rollback must preserve correctness and avoid endless retry loops.', 'Timeout प्रतीक्षा सीमित करता है, पर retry और rollback को शुद्धता बनाए रखनी और endless loops रोकने चाहिए।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Choose the number of threads and inspect the shared lock resources.', 'Set the acquisition order and predict whether a circular wait can form.', 'Apply prevention or timeout mode and compare blocked-thread counts.'], hi: ['Threads की संख्या चुनकर shared lock resources देखें।', 'Acquisition order चुनें और circular wait बनने का अनुमान लगाएँ।', 'Prevention या timeout लगाकर blocked-thread counts तुलना करें।'] },
    tutorHint: bi('Draw a wait-for cycle: if each participant waits for a resource held by the next, inspect ordering or recovery.', 'Wait-for cycle बनाएँ: यदि हर participant अगले के resource की प्रतीक्षा करे तो ordering या recovery देखें।'),
    challenge: bi('Find a policy that lets all threads make progress without allowing an unbounded wait.', 'ऐसी policy खोजें जिसमें सभी threads आगे बढ़ें और प्रतीक्षा असीमित न हो।'),
  },
  reportSummary: bi('Concurrency model: record thread count, lock acquisition policy, recovery mode, estimated blocked threads, and deadlock risk.', 'Concurrency मॉडल: thread count, lock policy, recovery mode, अनुमानित blocked threads और deadlock जोखिम दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = {
  ...topic.CONFIG,
  realLifeExample: bi(
    'Two cars facing each other on a one-lane bridge can wait forever; a shared lock order or safe timeout lets one proceed.',
    'एक-लेन पुल पर आमने-सामने कारें हमेशा प्रतीक्षा कर सकती हैं; lock का समान क्रम या सुरक्षित timeout किसी एक को आगे बढ़ाता है।'
  ),
};
