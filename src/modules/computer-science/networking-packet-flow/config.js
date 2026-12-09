import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'networking-packet-flow', tier: 'intermediate', order: 6, iconName: 'Workflow', accent: 'cyan',
  category: bi('Computer networks', 'कंप्यूटर नेटवर्क'), difficulty: bi('Intermediate', 'मध्यम'), readTime: bi('~9 mins', '~9 मिनट'),
  title: bi('Networking Packet Flow Lab', 'नेटवर्किंग पैकेट प्रवाह लैब'),
  description: bi('Trace DNS and HTTP requests across network hops while varying traffic, latency, loss, and congestion.', 'Traffic, latency, loss और congestion बदलकर network hops में DNS और HTTP requests trace करें।'),
  learningFocus: bi('Distinguish name resolution, transport setup, application requests, and the effects of congestion and loss.', 'Name resolution, transport setup, application request और congestion/loss के प्रभाव अलग समझें।'),
  keywords: bi(['networking', 'TCP/IP', 'DNS lookup', 'HTTP request', 'HTTPS', 'packet', 'latency', 'throughput', 'goodput', 'packet loss', 'retransmission', 'congestion window', 'TCP handshake', 'routing', 'hop count'], ['नेटवर्किंग', 'TCP/IP', 'DNS lookup', 'HTTP request', 'HTTPS', 'पैकेट', 'latency', 'throughput', 'goodput', 'packet loss', 'retransmission', 'congestion window', 'TCP handshake', 'routing', 'hop count']),
  analogy: bi('A packet route is a relay: each hop forwards a bounded piece of data, while delay and loss can slow the whole exchange.', 'Packet route relay दौड़ है: हर hop सीमित data आगे भेजता है; delay और loss पूरी बातचीत धीमी कर सकते हैं।'),
  sliders: [
    { key: 'traffic', min: 1, max: 100, step: 1, defaultValue: 50, unit: 'pkt/s', label: bi('Packet traffic rate', 'पैकेट traffic दर'), description: bi('Increase offered traffic to test route capacity.', 'Route क्षमता जाँचने के लिए traffic बढ़ाएँ।'), formatValue: (v) => `${v} pkt/s` },
    { key: 'impairment', min: 0, max: 100, step: 1, defaultValue: 20, unit: '%', label: bi('Network latency / packet loss', 'Network latency / packet loss'), description: bi('Simplified impairment knob raises delay and loss pressure together.', 'सरल impairment नियंत्रण delay और loss दबाव साथ बढ़ाता है।'), formatValue: (v) => `${v}% impairment` },
    { key: 'hops', min: 1, max: 12, step: 1, defaultValue: 4, unit: 'hops', label: bi('Congestion window / routing hops', 'Congestion window / routing hops'), description: bi('Change route length and inspect aggregate delay.', 'Route लंबाई बदलकर कुल delay देखें।'), formatValue: (v) => `${v} hops` },
  ],
  presets: [
    { id: 'local-route', title: bi('Short low-load route', 'छोटा low-load route'), badge: bi('Responsive', 'तेज़ प्रतिक्रिया'), description: bi('Use a short route and low impairment.', 'छोटा route और कम impairment रखें।'), values: { traffic: 25, impairment: 5, hops: 2 } },
    { id: 'busy-network', title: bi('Busy network', 'व्यस्त नेटवर्क'), badge: bi('Queueing', 'Queueing'), description: bi('Raise offered traffic and route length.', 'Traffic और route लंबाई बढ़ाएँ।'), values: { traffic: 85, impairment: 42, hops: 7 } },
    { id: 'lossy-link', title: bi('Lossy congested link', 'Lossy congested link'), badge: bi('Retransmit risk', 'Retransmit जोखिम'), description: bi('Explore how impairment compounds with a longer path.', 'लंबे path में impairment का संयुक्त प्रभाव देखें।'), values: { traffic: 95, impairment: 78, hops: 10 } },
  ],
  inBrief: {
    whatHappens: bi('DNS resolves a name to an address; transport protocols establish communication; HTTP carries application requests and responses over the route.', 'DNS नाम को address में बदलता है; transport protocol संपर्क बनाता है; HTTP application request/response पहुँचाता है।'),
    whyItMatters: bi('Each hop adds potential delay; congestion and packet loss can trigger queueing, retransmission, and reduced goodput.', 'हर hop delay जोड़ सकता है; congestion और packet loss queueing, retransmission और कम goodput ला सकते हैं।'),
    homeostasis: bi('A route is composed of nodes and links; the window and congestion response influence how much unacknowledged data may be in flight.', 'Route nodes और links से बना है; window और congestion response in-flight unacknowledged data की मात्रा बदलते हैं।'),
    examTakeaway: bi('DNS, TCP, and HTTP act at different layers. More hops and loss can increase latency; throughput is not equal to raw offered traffic.', 'DNS, TCP और HTTP अलग layers पर काम करते हैं। अधिक hops और loss latency बढ़ा सकते हैं; throughput offered traffic के बराबर नहीं।'),
    keyRules: bi('DNS resolves names; TCP provides an ordered, reliable byte stream; HTTP defines application requests and responses. Throughput is delivered data per time, while latency is time for a response; loss may trigger retransmission.', 'DNS नाम resolve करता है; TCP क्रमबद्ध विश्वसनीय byte stream देता है; HTTP application request/response परिभाषित करता है। Throughput प्रति समय पहुँचा data है, latency प्रतिक्रिया का समय; loss retransmission करा सकता है।'),
    commonMistakes: bi('Do not treat DNS, TCP, and HTTP as the same protocol layer, equate throughput with latency, or assume every packet loss is recovered without delay or cost.', 'DNS, TCP और HTTP को एक ही protocol layer न मानें, throughput को latency न समझें, या हर packet loss की recovery को बिना delay/cost न मानें।'),
  },
  quiz: [
    { question: bi('What does DNS primarily do?', 'DNS मुख्यतः क्या करता है?'), options: { en: ['Resolves domain names to records such as IP addresses', 'Encrypts every disk block', 'Schedules CPU processes', 'Compiles source code'], hi: ['Domain name को IP address जैसे record में resolve करता है', 'हर disk block encrypt करता है', 'CPU process schedule करता है', 'Source code compile करता है'] }, correctIndex: 0, explanation: bi('DNS provides naming data used to locate services.', 'DNS services खोजने के लिए naming data देता है।') },
    { question: bi('What commonly happens when packets are lost?', 'Packet खोने पर सामान्यतः क्या होता है?'), options: { en: ['Recovery or retransmission may be needed', 'Latency becomes zero', 'DNS is disabled permanently', 'The route has no hops'], hi: ['Recovery या retransmission चाहिए हो सकता है', 'Latency शून्य हो जाती है', 'DNS स्थायी रूप से बंद', 'Route में कोई hop नहीं'] }, correctIndex: 0, explanation: bi('Reliable transport can detect loss and retransmit, adding delay and overhead.', 'Reliable transport loss पहचानकर retransmit कर सकता है, जिससे delay और overhead बढ़ते हैं।') },
    { question: bi('Why can congestion reduce useful throughput?', 'Congestion उपयोगी throughput क्यों घटा सकता है?'), options: { en: ['Queues and loss consume capacity and time', 'Packets become larger automatically', 'Routing stops using addresses', 'HTTP bypasses all links'], hi: ['Queues और loss क्षमता व समय लेते हैं', 'Packets अपने आप बड़े होते हैं', 'Routing addresses उपयोग बंद करता है', 'HTTP सभी links bypass करता है'] }, correctIndex: 0, explanation: bi('Queueing and recovery consume resources that would otherwise carry useful data.', 'Queueing और recovery ऐसे resources लेते हैं जो उपयोगी data भेज सकते थे।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Predict the route stages from name lookup to application response.', 'Increase hops or impairment and inspect delay/loss changes.', 'Identify whether traffic demand or link impairment is the stronger bottleneck.'], hi: ['Name lookup से application response तक route चरण बताएँ।', 'Hops या impairment बढ़ाकर delay/loss बदलाव देखें।', 'Traffic demand या link impairment में बड़ा bottleneck पहचानें।'] },
    tutorHint: bi('Trace one request through layers in order; do not treat DNS, transport, and HTTP as the same step.', 'एक request को layers में क्रम से trace करें; DNS, transport और HTTP को एक चरण न मानें।'),
    challenge: bi('Reduce response delay while keeping the route and offered traffic explicit.', 'Route और offered traffic स्पष्ट रखते हुए response delay घटाएँ।'),
  },
  reportSummary: bi('Network trace: record traffic, impairment, hops, predicted DNS/transport/HTTP sequence, latency/loss readouts, and the bottleneck.', 'Network trace: traffic, impairment, hops, DNS/transport/HTTP क्रम, latency/loss और bottleneck दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
