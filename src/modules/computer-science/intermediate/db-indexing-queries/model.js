const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const tableRows = Math.max(1, Number(params.tableRows ?? 500000));
  const indexCoverage = clamp(Number(params.indexCoverage ?? 80), 0, 100);
  const readRatio = clamp(Number(params.readRatio ?? 85), 0, 100);
  const rowScale = tableRows / 100000;
  const scanLatency = 7 + rowScale * 52;
  const indexedLatency =
    3 +
    Math.log2(Math.max(2, tableRows)) * 2.4 +
    rowScale * (1 - indexCoverage / 100) * 23;
  const writeOverhead = (indexCoverage / 100) * (1 - readRatio / 100) * 100;
  const mixedLatency =
    (readRatio / 100) * Math.min(scanLatency, indexedLatency) +
    (1 - readRatio / 100) * (4 + writeOverhead * 0.18);
  const speedup = scanLatency / Math.max(1, indexedLatency);
  const isHindi = language === 'hi';

  return {
    derived: {
      tableRows,
      indexCoverage,
      readRatio,
      scanLatency,
      indexedLatency,
      writeOverhead,
      mixedLatency,
      speedup,
      treeDepth: Math.ceil(Math.log2(Math.max(2, tableRows))),
    },
    telemetry: [
      {
        id: 'scan',
        label: isHindi ? 'Full scan लागत' : 'Full scan cost',
        value: scanLatency.toFixed(1),
        unit: 'ms',
        status: scanLatency > 200 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'index',
        label: isHindi ? 'Indexed lookup' : 'Indexed lookup',
        value: indexedLatency.toFixed(1),
        unit: 'ms',
        status: indexedLatency < scanLatency ? 'optimal' : 'warning',
        accent: 'cyan',
      },
      {
        id: 'mixed',
        label: isHindi ? 'मिश्रित workload' : 'Mixed workload',
        value: mixedLatency.toFixed(1),
        unit: 'ms est.',
        status: mixedLatency > 100 ? 'warning' : 'normal',
        accent: 'violet',
      },
      {
        id: 'write-cost',
        label: isHindi ? 'Write overhead' : 'Write overhead',
        value: writeOverhead.toFixed(0),
        unit: '%',
        status: writeOverhead > 40 ? 'warning' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
