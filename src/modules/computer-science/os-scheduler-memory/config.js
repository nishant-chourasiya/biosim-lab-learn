import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'os-scheduler-memory', tier: 'intermediate', order: 5, iconName: 'Workflow', accent: 'violet',
  category: bi('Operating systems', 'ऑपरेटिंग सिस्टम'), difficulty: bi('Intermediate', 'मध्यम'), readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Operating System Simulator', 'ऑपरेटिंग सिस्टम सिम्युलेटर'),
  description: bi('Compare scheduling policies, process workload, and RAM frame pressure with a live timeline.', 'लाइव timeline में scheduling policy, process workload और RAM frame दबाव तुलना करें।'),
  learningFocus: bi('Reason about CPU scheduling trade-offs and how limited frames can increase page faults.', 'CPU scheduling संतुलन और सीमित frames से page faults बढ़ने का कारण समझें।'),
  keywords: bi(['operating system', 'CPU scheduling', 'FCFS', 'SJF', 'round robin', 'time quantum', 'waiting time', 'turnaround time', 'context switch', 'RAM', 'virtual memory', 'page fault', 'thrashing', 'Gantt chart'], ['ऑपरेटिंग सिस्टम', 'CPU scheduling', 'FCFS', 'SJF', 'round robin', 'time quantum', 'waiting time', 'turnaround time', 'context switch', 'RAM', 'virtual memory', 'page fault', 'thrashing', 'Gantt chart']),
  analogy: bi('The CPU is a shared service desk: policy controls the order of waiting jobs, while RAM frames limit active working pages.', 'CPU साझा सेवा काउंटर है: policy प्रतीक्षा jobs का क्रम तय करती है, RAM frames सक्रिय pages सीमित करते हैं।'),
  sliders: [
    { key: 'processLoad', min: 1, max: 100, step: 1, defaultValue: 50, unit: '%', label: bi('Process arrival / burst load', 'Process arrival / burst load'), description: bi('Increase process demand to grow ready-queue pressure.', 'Process demand बढ़ाकर ready-queue दबाव देखें।'), formatValue: (v) => `${v}% load` },
    { key: 'quantum', min: 0, max: 100, step: 1, defaultValue: 25, unit: '', label: bi('Scheduling quantum / policy', 'Scheduling quantum / policy'), description: bi('Compare FCFS, SJF, and round-robin policy positions.', 'FCFS, SJF और round-robin policy तुलना करें।'), formatValue: (v) => ['FCFS', 'SJF', 'Round Robin'][Math.round(v / 34)] },
    { key: 'frames', min: 1, max: 32, step: 1, defaultValue: 8, unit: 'frames', label: bi('RAM page frames', 'RAM page frames'), description: bi('More frames can reduce the simplified working-set fault pressure.', 'अधिक frames सरल working-set fault दबाव घटा सकते हैं।'), formatValue: (v) => `${v} frames` },
  ],
  presets: [
    { id: 'fcfs-batch', title: bi('FCFS batch queue', 'FCFS batch queue'), badge: bi('Arrival order', 'आगमन क्रम'), description: bi('Observe a simple arrival-order schedule.', 'सरल आगमन-क्रम schedule देखें।'), values: { processLoad: 38, quantum: 0, frames: 12 } },
    { id: 'sjf-mixed', title: bi('Short jobs first', 'छोटे jobs पहले'), badge: bi('SJF', 'SJF'), description: bi('Compare the policy choice under mixed load.', 'मिश्रित load में policy चुनाव तुलना करें।'), values: { processLoad: 60, quantum: 50, frames: 8 } },
    { id: 'memory-pressure', title: bi('Memory pressure', 'मेमोरी दबाव'), badge: bi('Page faults', 'Page faults'), description: bi('Raise process load while limiting frames.', 'Process load बढ़ाकर frames सीमित करें।'), values: { processLoad: 90, quantum: 100, frames: 3 } },
  ],
  inBrief: {
    whatHappens: bi('Schedulers allocate CPU time among ready processes. Virtual memory maps pages into limited physical frames; a missing page can trigger a fault and disk access.', 'Scheduler ready processes में CPU समय बाँटता है। Virtual memory pages को सीमित physical frames में रखती है; अनुपस्थित page fault करा सकता है।'),
    whyItMatters: bi('Policy affects waiting and response; working-set pressure affects page faults and overall throughput.', 'Policy प्रतीक्षा व प्रतिक्रिया बदलती है; working-set दबाव page faults और throughput प्रभावित करता है।'),
    homeostasis: bi('Round Robin uses a time quantum for fairness; FCFS follows arrival; SJF favors short bursts when burst estimates are available.', 'Round Robin fairness हेतु time quantum लेता है; FCFS arrival क्रम और SJF छोटे burst को प्राथमिकता देता है।'),
    examTakeaway: bi('A smaller quantum increases context-switch frequency; too few frames can cause repeated page faults and thrashing.', 'छोटा quantum context-switch बढ़ाता है; बहुत कम frames बार-बार page faults और thrashing करा सकते हैं।'),
    keyRules: bi('Turnaround time = completion time − arrival time; waiting time = turnaround time − CPU burst time. Round Robin rotates after a time quantum; a page fault occurs when a needed page is not resident in RAM.', 'Turnaround time = completion time − arrival time; waiting time = turnaround time − CPU burst time। Round Robin quantum पर process बदलता है; जरूरी page RAM में न हो तो page fault होता है।'),
    commonMistakes: bi('Do not equate waiting time with turnaround time or assume a smaller quantum is always better: frequent context switches add overhead. More frames help only when the workload and replacement behavior support it.', 'Waiting time को turnaround time न समझें और छोटे quantum को हमेशा बेहतर न मानें: अधिक context switches overhead जोड़ते हैं। अधिक frames का लाभ workload और replacement behavior पर निर्भर है।'),
  },
  quiz: [
    { question: bi('Which scheduling policy uses a time quantum?', 'कौन-सी scheduling policy time quantum उपयोग करती है?'), options: { en: ['Round Robin', 'FCFS only', 'Non-preemptive SJF only', 'Page replacement'], hi: ['Round Robin', 'केवल FCFS', 'केवल non-preemptive SJF', 'Page replacement'] }, correctIndex: 0, explanation: bi('Round Robin cycles through ready processes using a time slice.', 'Round Robin time slice के साथ ready processes में बारी-बारी जाता है।') },
    { question: bi('What can happen when a referenced page is not in RAM?', 'Referenced page RAM में न हो तो क्या हो सकता है?'), options: { en: ['A page fault', 'A DNS lookup', 'A compiler parse', 'A cache invalidation always'], hi: ['Page fault', 'DNS lookup', 'Compiler parse', 'हमेशा cache invalidation'] }, correctIndex: 0, explanation: bi('The operating system handles the missing-page fault and loads the page.', 'Operating system अनुपस्थित-page fault संभालकर page load करता है।') },
    { question: bi('What is a common cost of very small time slices?', 'बहुत छोटे time slice की सामान्य लागत क्या है?'), options: { en: ['More context switching overhead', 'No process can run', 'RAM capacity doubles', 'All jobs finish instantly'], hi: ['अधिक context switching overhead', 'कोई process नहीं चलती', 'RAM क्षमता दोगुनी', 'सभी jobs तुरंत पूरी'] }, correctIndex: 0, explanation: bi('Frequent preemption incurs context-switch overhead.', 'बार-बार preemption से context-switch लागत आती है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Select a scheduling policy and estimate the next process in the Gantt trace.', 'Change workload and quantum; compare waiting and response behavior.', 'Reduce page frames and identify when memory becomes the bottleneck.'], hi: ['Scheduling policy चुनकर Gantt trace का अगला process बताएँ।', 'Workload और quantum बदलकर प्रतीक्षा व प्रतिक्रिया तुलना करें।', 'Page frames घटाकर memory bottleneck पहचानें।'] },
    tutorHint: bi('Keep CPU scheduling and memory replacement separate: they are different resource bottlenecks.', 'CPU scheduling और memory replacement अलग रखें; ये अलग resource bottleneck हैं।'),
    challenge: bi('Choose a policy and frame count that keep both response and page-fault pressure reasonable.', 'ऐसी policy और frame संख्या चुनें जिससे response और page-fault दबाव संतुलित रहें।'),
  },
  reportSummary: bi('OS run: record policy, process load, quantum selection, RAM frames, page-fault estimate, and the observed scheduling trade-off.', 'OS run: policy, process load, quantum, RAM frames, page-fault अनुमान और scheduling संतुलन दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
