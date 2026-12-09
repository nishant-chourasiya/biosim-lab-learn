import { createInteractiveTopic } from '../../shared/createInteractiveTopic.js';

const bi = (en, hi) => ({ en, hi });
const topic = createInteractiveTopic({
  id: 'compiler-design-simulator', tier: 'advanced', order: 8, iconName: 'FileCode2', accent: 'rose',
  category: bi('Compilers & language tools', 'कंपाइलर और भाषा टूल'), difficulty: bi('Advanced', 'उन्नत'), readTime: bi('~10 mins', '~10 मिनट'),
  title: bi('Compiler Design Simulator', 'कंपाइलर डिज़ाइन सिम्युलेटर'),
  description: bi('Trace source through lexical analysis, parsing, intermediate representation, optimization, and target code.', 'Source को lexical analysis, parsing, intermediate representation, optimization और target code में trace करें।'),
  learningFocus: bi('Relate tokens, syntax trees, intermediate code, optimization, and target constraints in a compiler pipeline.', 'Compiler pipeline में tokens, syntax tree, intermediate code, optimization और target constraints जोड़ें।'),
  keywords: bi(['compiler', 'compiler design', 'lexer', 'tokenization', 'parser', 'AST', 'abstract syntax tree', 'semantic analysis', 'intermediate representation', 'IR', 'optimization', 'constant folding', 'register allocation', 'code generation', 'machine code'], ['कंपाइलर', 'compiler design', 'lexer', 'tokenization', 'parser', 'AST', 'abstract syntax tree', 'semantic analysis', 'intermediate representation', 'IR', 'optimization', 'constant folding', 'register allocation', 'code generation', 'machine code']),
  analogy: bi('A compiler is a translation pipeline: each stage turns a structured representation into one suited to the next stage.', 'कंपाइलर अनुवाद पाइपलाइन है: हर चरण संरचित representation को अगले चरण योग्य रूप में बदलता है।'),
  sliders: [
    { key: 'complexity', min: 1, max: 100, step: 1, defaultValue: 50, unit: 'units', label: bi('Source code complexity', 'Source code जटिलता'), description: bi('Increase source size and structural work across compiler stages.', 'Compiler stages में source आकार और संरचनात्मक काम बढ़ाएँ।'), formatValue: (v) => `${v} units` },
    { key: 'optimization', min: 0, max: 3, step: 1, defaultValue: 2, unit: '', label: bi('Optimization level', 'Optimization level'), description: bi('Compare optimization levels O0 through O3.', 'O0 से O3 optimization स्तर तुलना करें।'), formatValue: (v) => `O${v}` },
    { key: 'registers', min: 1, max: 64, step: 1, defaultValue: 16, unit: 'registers', label: bi('Target register / pipeline depth', 'Target register / pipeline depth'), description: bi('Change target resource availability; lower capacity can raise allocation pressure.', 'Target resource availability बदलें; कम क्षमता allocation दबाव बढ़ाती है।'), formatValue: (v) => `${v} registers` },
  ],
  presets: [
    { id: 'debug-build', title: bi('Debug build', 'Debug build'), badge: bi('O0', 'O0'), description: bi('Keep optimization low to inspect the basic translation pipeline.', 'मूल translation pipeline देखने के लिए optimization कम रखें।'), values: { complexity: 35, optimization: 0, registers: 24 } },
    { id: 'optimized-build', title: bi('Optimized target', 'Optimized target'), badge: bi('O3', 'O3'), description: bi('Raise optimization and compare modeled work.', 'Optimization बढ़ाकर मॉडलित काम तुलना करें।'), values: { complexity: 75, optimization: 3, registers: 32 } },
    { id: 'register-pressure', title: bi('Register pressure', 'Register pressure'), badge: bi('Bottleneck', 'Bottleneck'), description: bi('Use complex input with scarce target registers.', 'जटिल input और कम target registers रखें।'), values: { complexity: 90, optimization: 1, registers: 4 } },
  ],
  inBrief: {
    whatHappens: bi('A compiler commonly tokenizes source, parses syntax into an AST, lowers to an intermediate representation, optimizes, and emits target code.', 'Compiler source tokenize करता, syntax को AST में parse करता, intermediate representation बनाता, optimize कर target code emit करता है।'),
    whyItMatters: bi('Intermediate forms separate language semantics from machine details and enable reusable optimizations.', 'Intermediate form language semantics को machine detail से अलग कर reusable optimization देता है।'),
    homeostasis: bi('Optimization must preserve program semantics; target registers and pipeline constraints affect code generation choices.', 'Optimization को program semantics सुरक्षित रखने चाहिए; target registers और pipeline constraints code generation बदलते हैं।'),
    examTakeaway: bi('Lexical analysis recognizes tokens; parsing checks grammar and builds structure. Optimization should preserve observable behavior.', 'Lexical analysis tokens पहचानता; parsing grammar जाँचकर structure बनाता है। Optimization observable behavior सुरक्षित रखता है।'),
    keyRules: bi('The pipeline commonly proceeds source → tokens → AST → intermediate representation → optimized IR → target code. Compiler optimizations must preserve observable program behavior.', 'सामान्य pipeline: source → tokens → AST → intermediate representation → optimized IR → target code। Compiler optimization को observable program behavior सुरक्षित रखना चाहिए।'),
    commonMistakes: bi('Do not confuse lexical errors with syntax errors, assume AST and machine code are the same representation, or treat optimization as permission to change program semantics.', 'Lexical error को syntax error न समझें, AST और machine code को एक representation न मानें, और optimization को program semantics बदलने की अनुमति न समझें।'),
  },
  quiz: [
    { question: bi('What does a lexer produce?', 'Lexer क्या बनाता है?'), options: { en: ['A token stream', 'A running process', 'A database index', 'A network route'], hi: ['Token stream', 'चलती process', 'Database index', 'Network route'] }, correctIndex: 0, explanation: bi('Lexical analysis groups source characters into tokens.', 'Lexical analysis source characters को tokens में समूहित करता है।') },
    { question: bi('What is an AST used to represent?', 'AST किसका representation है?'), options: { en: ['Parsed syntactic structure', 'Packet loss rate', 'Memory page table only', 'A sorted database table'], hi: ['Parsed syntactic structure', 'Packet loss दर', 'केवल memory page table', 'Sorted database table'] }, correctIndex: 0, explanation: bi('The parser builds a structured representation of source syntax.', 'Parser source syntax का structured representation बनाता है।') },
    { question: bi('What must a semantics-preserving optimization do?', 'Semantics-preserving optimization को क्या करना चाहिए?'), options: { en: ['Preserve observable program behavior', 'Change the program output arbitrarily', 'Skip parsing always', 'Remove all variables'], hi: ['Observable program behavior सुरक्षित रखना', 'Program output मनमाने ढंग से बदलना', 'हमेशा parsing छोड़ना', 'सभी variables हटाना'] }, correctIndex: 0, explanation: bi('Optimization may change implementation but must preserve defined behavior.', 'Optimization implementation बदल सकता है लेकिन defined behavior सुरक्षित रखता है।') },
  ],
  activity: {
    mode: 'practice',
    steps: { en: ['Inspect the token and AST stages; predict how one syntax change affects structure.', 'Advance through IR and optimization; compare the modeled cost.', 'Reduce target resources and locate register pressure in code generation.'], hi: ['Token और AST चरण देखें; syntax बदलाव का structure पर प्रभाव बताएँ।', 'IR और optimization आगे बढ़ाकर modeled लागत तुलना करें।', 'Target resources घटाकर code generation में register दबाव पहचानें।'] },
    tutorHint: bi('Follow one representation at a time: source text, tokens, syntax tree, IR, then target instructions.', 'एक समय में एक representation देखें: source, tokens, syntax tree, IR, फिर target instructions।'),
    challenge: bi('Explain which stage catches syntax and which stage may reduce repeated computation.', 'बताएँ कौन-सा चरण syntax पकड़ता और कौन repeated computation घटा सकता है।'),
  },
  reportSummary: bi('Compiler trace: record source complexity, optimization level, target resources, pipeline stages, and observed bottleneck.', 'Compiler trace: source जटिलता, optimization, target resources, pipeline stages और bottleneck दर्ज करें।'),
});

export const DEFAULT_PARAMS = topic.DEFAULT_PARAMS;
export const CONFIG = topic.CONFIG;
