import { computeWebTopicModel } from '../web-development/shared/computeWebTopicModel.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const read = (params, key, fallback) => Number(params[key] ?? fallback);
const makeSeries = (fn, min = 0, max = 100, points = 41) =>
  Array.from({ length: points }, (_, index) => {
    const x = min + ((max - min) * index) / (points - 1);
    return { x, y: fn(x) };
  });

function calculate(id, p) {
  if (id === 'acid-base-titration') {
    const volume = clamp(read(p, 'titrantVolume', 25), 0, 50);
    const concentration = clamp(read(p, 'concentration', 0.1), 0.01, 1);
    const indicator = clamp(read(p, 'indicator', 1), 0, 3);
    const equivalence = clamp(25 * 0.1 / concentration, 2, 50);
    const pH = clamp(7 + (volume - equivalence) * 0.72, 0, 14);
    const indicatorColor = pH < 4 ? 'red' : pH < 7 ? 'yellow' : pH < 9 ? 'green' : 'pink';
    const indicatorName = ['Methyl orange', 'Bromothymol blue', 'Phenolphthalein', 'Universal'][Math.round(indicator)];
    return {
      metrics: [pH, equivalence, volume / equivalence * 100, indicator],
      values: [pH.toFixed(2), `${equivalence.toFixed(1)} mL`, `${clamp(volume / equivalence * 100, 0, 200).toFixed(0)}%`, `${indicatorName} · ${indicatorColor}`],
      series: makeSeries((x) => clamp(7 + (x - equivalence) * 0.72, 0, 14), 0, 50),
      direction: volume < equivalence ? 'Acidic' : volume > equivalence ? 'Basic' : 'At endpoint',
      indicatorColor,
      stages: ['Burette', 'Titrant drops', 'Indicator endpoint'],
    };
  }
  if (id === 'organic-compound-id') {
    const reagent = Math.round(clamp(read(p, 'reagent', 1), 0, 4));
    const chain = clamp(read(p, 'carbonChain', 4), 1, 12);
    const condition = clamp(read(p, 'condition', 50), 0, 100);
    const match = (reagent + Math.round(chain / 3)) % 5;
    return {
      metrics: [reagent, chain, condition, match],
      values: [['Bromine water', '2,4-DNP', 'Tollens reagent', 'FeCl₃', 'NaHCO₃'][reagent], `${chain} carbon atoms`, `${condition.toFixed(0)}% condition`, `${['alkene', 'carbonyl', 'aldehyde', 'phenol', 'carboxylic acid'][match]} · ${['decolorizes', 'orange precipitate', 'silver mirror', 'violet complex', 'CO₂ effervescence'][reagent]}`],
      series: makeSeries((x) => clamp(20 + 70 * Math.exp(-((x - (chain * 7)) ** 2) / 500), 0, 100), 0, 100),
      direction: ['Unsaturation test', 'Carbonyl test', 'Aldehyde test', 'Phenol test', 'Acid test'][reagent],
      stages: ['Add reagent', 'Observe change', 'Compare reference'],
    };
  }
  if (id === 'chemical-reaction-predictor') {
    const ratio = clamp(read(p, 'ratio', 1), 0.2, 2);
    const temperature = clamp(read(p, 'temperature', 350), 250, 600);
    const catalyst = clamp(read(p, 'catalyst', 0), 0, 100);
    const yieldPct = clamp(100 * Math.min(ratio, 1 / ratio) * (0.7 + temperature / 2200), 0, 100);
    const relativeRate = (0.5 + temperature / 700) * (1 + catalyst / 70);
    return {
      metrics: [ratio, temperature, catalyst, yieldPct],
      values: [`${ratio.toFixed(2)} : 1`, `${temperature.toFixed(0)} K`, `${catalyst.toFixed(0)}%`, `${yieldPct.toFixed(1)}% · rate ${relativeRate.toFixed(1)}x`],
      series: makeSeries((x) => clamp(yieldPct * Math.exp(-((x - 55) ** 2) / 1600), 0, 100)),
      direction: ratio < 1 ? 'Reactant A limiting' : ratio > 1 ? 'Reactant B limiting' : 'Stoichiometric ratio',
      relativeRate,
      stages: ['Balance equation', 'Find limiting reagent', 'Estimate products'],
    };
  }
  if (id === 'electrochemistry-lab') {
    const concentration = clamp(read(p, 'ionConcentration', 1), 0.01, 2);
    const temperature = clamp(read(p, 'temperature', 298), 273, 350);
    const resistance = clamp(read(p, 'resistance', 20), 0, 100);
    const potential = 1.1 + (0.0592 / 2) * Math.log10(concentration);
    const current = potential / (1 + resistance / 10);
    return {
      metrics: [potential, current, temperature, resistance],
      values: [`${potential.toFixed(3)} V`, `${current.toFixed(3)} rel. units`, `${temperature.toFixed(0)} K`, `${resistance.toFixed(0)} Ω`],
      series: makeSeries((x) => 1.1 + (0.0592 / 2) * Math.log10(Math.max(0.01, x / 50)), 1, 100),
      direction: current > 0.5 ? 'Spontaneous electron flow' : 'Load limits current',
      stages: ['Oxidation at anode', 'Electrons through load', 'Reduction at cathode'],
    };
  }
  if (id === 'spectroscopy-ir-nmr-uv') {
    const mode = Math.round(clamp(read(p, 'mode', 0), 0, 2));
    const shift = clamp(read(p, 'shift', 50), 0, 100);
    const concentration = clamp(read(p, 'concentration', 60), 1, 100);
    const peaks = mode === 0 ? [18, 38, 63, 84] : mode === 1 ? [22, 46, 67, 87] : [30, 55, 75];
    const peak = (x) => peaks.reduce((sum, center, index) => sum + Math.exp(-((x - (center + shift / 10)) ** 2) / (35 + index * 10)), 0) * concentration / 100;
    return {
      metrics: [mode, shift, concentration, peaks.length],
      values: [['IR', '¹H-NMR', 'UV-Vis'][mode], `${shift.toFixed(0)} shift`, `${concentration.toFixed(0)}%`, `${peaks.length} peaks`],
      series: makeSeries(peak),
      direction: ['Bond vibration bands', 'Chemical-shift environments', 'Electronic transitions'][mode],
      stages: ['Select spectrum', 'Locate signal', 'Assign feature'],
    };
  }
  if (id === 'data-structures-visualizer') {
    const size = clamp(read(p, 'inputSize', 30), 1, 100);
    const operation = Math.round(clamp(read(p, 'operation', 1), 0, 2));
    const balance = clamp(read(p, 'balance', 70), 0, 100);
    const depth = Math.ceil(Math.log2(size + 1)) + (100 - balance) / 35;
    return { metrics: [size, operation, balance, depth], values: [`${size.toFixed(0)} items`, ['Insert', 'Search', 'Traverse'][operation], `${balance.toFixed(0)}% balance`, `${depth.toFixed(1)} levels`], series: makeSeries((x) => Math.log2(x + 1) * (2 - balance / 100)), direction: ['Insertion path', 'Search path', 'Traversal order'][operation], stages: ['Read operation', 'Visit nodes', 'Update structure'] };
  }
  if (id === 'os-scheduler-memory') {
    const load = clamp(read(p, 'processLoad', 50), 1, 100);
    const quantum = clamp(read(p, 'quantum', 25), 1, 100);
    const frames = clamp(read(p, 'frames', 8), 1, 32);
    const faults = Math.max(0, load * 1.4 - frames * 2.5);
    return { metrics: [load, quantum, frames, faults], values: [`${load.toFixed(0)}% load`, ['FCFS', 'SJF', 'Round Robin'][Math.round(quantum / 34)], `${frames.toFixed(0)} frames`, `${faults.toFixed(0)} faults/100`], series: makeSeries((x) => clamp(100 - Math.abs(x - quantum) * 0.55, 0, 100)), direction: faults > 35 ? 'Memory pressure bottleneck' : 'Scheduler shares CPU', stages: ['Arrivals enter ready queue', 'Scheduler selects process', 'Pages map into RAM'] };
  }
  if (id === 'networking-packet-flow') {
    const traffic = clamp(read(p, 'traffic', 50), 1, 100);
    const impairment = clamp(read(p, 'impairment', 20), 0, 100);
    const hops = clamp(read(p, 'hops', 4), 1, 12);
    const loss = impairment * traffic / 100;
    const latency = hops * (5 + impairment * 0.25);
    return { metrics: [traffic, impairment, hops, loss], values: [`${traffic.toFixed(0)} pkt/s`, `${latency.toFixed(0)} ms`, `${loss.toFixed(1)}% loss`, `${hops.toFixed(0)} hops`], series: makeSeries((x) => clamp(traffic * Math.exp(-x / (10 + impairment)), 0, 100)), direction: loss > 25 ? 'Congestion / loss detected' : 'Packets routed', stages: ['DNS lookup', 'TCP connection', 'HTTP request / response'] };
  }
  if (id === 'database-query-practice') {
    const rows = clamp(read(p, 'rowVolume', 50), 1, 100);
    const coverage = clamp(read(p, 'indexCoverage', 70), 0, 100);
    const concurrency = clamp(read(p, 'concurrency', 25), 0, 100);
    const queryType = coverage < 34 ? 'SELECT' : coverage < 67 ? 'WHERE' : 'JOIN';
    const scan = rows * 1.7;
    const indexed = scan * (1 - coverage / 110) + concurrency * 0.22;
    return { metrics: [rows, coverage, concurrency, indexed], values: [`${rows.toFixed(0)}k rows`, `${queryType} · ${coverage.toFixed(0)}%`, `${concurrency.toFixed(0)}% load`, `${indexed.toFixed(1)} ms`], series: makeSeries((x) => x * 1.7, 0, 100), direction: indexed < scan * 0.6 ? 'Index plan is selective' : 'Scan may be competitive', queryType, stages: ['Parse SQL', 'Choose access path', 'Read matching blocks'] };
  }
  if (id === 'compiler-design-simulator') {
    const complexity = clamp(read(p, 'complexity', 50), 1, 100);
    const optimization = Math.round(clamp(read(p, 'optimization', 2), 0, 3));
    const registers = clamp(read(p, 'registers', 16), 1, 64);
    const cost = complexity * (1 - optimization * 0.13) + Math.max(0, 24 - registers) * 0.8;
    return { metrics: [complexity, optimization, registers, cost], values: [`${complexity.toFixed(0)} units`, `O${optimization}`, `${registers.toFixed(0)} registers`, `${cost.toFixed(1)} cost`], series: makeSeries((x) => x * (1 - optimization * 0.13), 1, 100), direction: cost > 75 ? 'Register pressure / long pipeline' : 'Optimization reduces work', stages: ['Lexer → tokens', 'Parser → AST', 'IR → machine code'] };
  }
  const rate = clamp(read(p, 'learningRate', 50), 1, 100);
  const complexity = clamp(read(p, 'modelComplexity', 50), 1, 100);
  const noise = clamp(read(p, 'noise', 20), 0, 100);
  const loss = clamp(100 / (1 + rate / 15) + noise * 0.35 + complexity * 0.12, 0, 100);
  return { metrics: [rate, complexity, noise, loss], values: [`${rate.toFixed(0)}% rate`, `${complexity.toFixed(0)} capacity`, `${noise.toFixed(0)}% noise`, `${loss.toFixed(1)} loss`], series: makeSeries((x) => clamp(100 / (1 + x / 15) + noise * 0.35 + complexity * 0.12, 0, 100)), direction: noise > 60 ? 'Overfitting / noisy signal risk' : 'Gradient descent update', stages: ['Forward prediction', 'Measure loss', 'Update parameters'] };
}

const WEB_DEVELOPMENT_IDS = new Set([
  'html-playground',
  'css-sandbox',
  'javascript-practice',
  'react-component-builder',
  'api-integration-lab',
  'authentication-simulator',
  'mern-stack-project-lab',
  'docker-deployment-lab',
  'cicd-pipeline-simulator',
  'system-design-playground',
]);

export function computeInteractiveModel(id, params = {}, language = 'en') {
  if (WEB_DEVELOPMENT_IDS.has(id)) {
    return computeWebTopicModel(id, params, language);
  }

  const result = calculate(id, params);
  const isHindi = language === 'hi';
  return {
    derived: {
      ...result,
      currentValue: result.values[0],
      progress: clamp(result.metrics[result.metrics.length - 1], 0, 100),
    },
    telemetry: result.values.map((value, index) => ({
      id: `${id}-metric-${index}`,
      label: isHindi
        ? ['मुख्य संकेतक', 'मॉडल पैरामीटर', 'प्रक्रिया स्थिति', 'परिणाम'][index]
        : ['Primary readout', 'Input state', 'System condition', 'Outcome'][index],
      value,
      unit: '',
      status: index === 3 && result.metrics[3] > 80 ? 'warning' : 'normal',
      accent: ['cyan', 'emerald', 'amber', 'violet'][index],
    })),
  };
}
