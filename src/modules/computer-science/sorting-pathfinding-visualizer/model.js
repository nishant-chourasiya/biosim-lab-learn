const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const datasetSize = clamp(Math.round(Number(params.datasetSize ?? 32)), 8, 80);
  const strategy = clamp(Math.round(Number(params.strategy ?? 1)), 0, 2);
  const inputOrder = clamp(Number(params.inputOrder ?? 50), 0, 100);
  const inversions = Math.max(0, datasetSize * (datasetSize - 1) / 2 * (1 - inputOrder / 100));
  const comparisons = strategy === 0
    ? Math.max(datasetSize - 1, inversions * 0.78)
    : strategy === 1
      ? datasetSize * Math.log2(datasetSize)
      : datasetSize * Math.log2(datasetSize) * 1.15;
  const swaps = strategy === 0 ? inversions * 0.5 : strategy === 1 ? datasetSize * 0.65 : datasetSize * 0.8;
  const exploredSteps = strategy === 2 ? Math.ceil(datasetSize * 1.45) : Math.ceil(comparisons + swaps);
  const labels = language === 'hi'
    ? ['Bubble sort', 'Merge sort', 'Dijkstra मार्ग']
    : ['Bubble sort', 'Merge sort', 'Dijkstra path'];
  const strategyName = labels[strategy];
  const isHindi = language === 'hi';

  return {
    derived: {
      datasetSize,
      strategy,
      strategyName,
      inputOrder,
      comparisons,
      swaps,
      exploredSteps,
      currentValue: `${Math.round(comparisons)} ${isHindi ? 'तुलनाएँ' : 'comparisons'}`,
      direction: isHindi
        ? `${strategyName}: ${Math.round(exploredSteps)} चरण अनुमानित`
        : `${strategyName}: about ${Math.round(exploredSteps)} steps`,
      progress: clamp((exploredSteps / 5000) * 100, 0, 100),
      values: Array.from({ length: datasetSize }, (_, index) =>
        clamp((index / datasetSize) * (1 - inputOrder / 200) + Math.sin(index * 3.17) * (inputOrder / 200), 0.04, 0.98)
      ),
    },
    telemetry: [
      { id: 'comparisons', label: isHindi ? 'तुलनाएँ' : 'Comparisons', value: Math.round(comparisons).toLocaleString(), unit: 'ops', status: comparisons > 1600 ? 'warning' : 'normal', accent: 'cyan' },
      { id: 'swaps', label: isHindi ? 'अदला-बदली / moves' : 'Swaps / moves', value: Math.round(swaps).toLocaleString(), unit: 'ops', status: swaps > 900 ? 'warning' : 'normal', accent: 'amber' },
      { id: 'steps', label: isHindi ? 'कुल trace चरण' : 'Trace steps', value: exploredSteps.toLocaleString(), unit: 'steps', status: exploredSteps > 2000 ? 'warning' : 'normal', accent: 'violet' },
      { id: 'order', label: isHindi ? 'पहले से क्रमबद्ध' : 'Already ordered', value: inputOrder.toFixed(0), unit: '%', status: inputOrder > 75 ? 'optimal' : 'normal', accent: 'emerald' },
    ],
  };
}
