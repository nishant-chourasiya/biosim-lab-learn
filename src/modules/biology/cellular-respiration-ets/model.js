const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const glucose = clamp(Number(params.glucoseSupply ?? 75), 0, 100) / 100;
  const oxygen = clamp(Number(params.oxygenSupply ?? 85), 0, 100) / 100;
  const capacity = clamp(Number(params.mitochondrialCapacity ?? 80), 20, 100) / 100;
  const isHindi = language === 'hi';

  const glycolysisFlux = glucose;
  const aerobicFlux = Math.min(glucose, oxygen, capacity);
  const electronTransport = Math.min(oxygen, capacity);
  const atpPerGlucose = 2 + 30 * electronTransport;
  const carbonDioxide = 6 * aerobicFlux;
  const limitingStage = glucose <= oxygen && glucose <= capacity
    ? isHindi ? 'Glucose सीमित' : 'Glucose limited'
    : oxygen <= capacity
      ? isHindi ? 'Oxygen / ETS सीमित' : 'Oxygen / ETS limited'
      : isHindi ? 'Mitochondrial क्षमता सीमित' : 'Mitochondrial capacity limited';

  return {
    derived: {
      glucoseSupply: glucose * 100,
      oxygenSupply: oxygen * 100,
      capacity: capacity * 100,
      glycolysisFlux: glycolysisFlux * 100,
      aerobicFlux: aerobicFlux * 100,
      electronTransport: electronTransport * 100,
      atpPerGlucose,
      carbonDioxide,
      limitingStage,
    },
    telemetry: [
      {
        id: 'atp-yield',
        label: isHindi ? 'अनुमानित ATP / glucose' : 'Estimated ATP / glucose',
        value: atpPerGlucose.toFixed(1),
        unit: 'ATP',
        status: atpPerGlucose < 12 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'glycolysis',
        label: isHindi ? 'Glycolysis throughput' : 'Glycolysis throughput',
        value: `${Math.round(glycolysisFlux * 100)}`,
        unit: '%',
        status: glycolysisFlux < 0.25 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'aerobic-flux',
        label: isHindi ? 'वायवीय oxidation flux' : 'Aerobic oxidation flux',
        value: `${Math.round(aerobicFlux * 100)}`,
        unit: '%',
        status: aerobicFlux < 0.3 ? 'critical' : aerobicFlux < 0.6 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'co2-output',
        label: isHindi ? 'CO₂ output (relative)' : 'CO₂ output (relative)',
        value: carbonDioxide.toFixed(1),
        unit: 'per glucose',
        status: aerobicFlux < 0.2 ? 'warning' : 'normal',
        accent: 'violet',
      },
    ],
  };
}
