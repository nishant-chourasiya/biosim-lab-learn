export function computeModel(params, lang = 'en') {
  const growthRate = Number(params.growthRate ?? 80);
  const stringency = Number(params.checkpointStringency ?? 75);
  const spindle = Number(params.spindleIntegrity ?? 90);

  const isHi = lang === 'hi';

  // Arrest happens at M-checkpoint if spindle is weak (<62%) and stringency is active (>=55%)
  const mArrested = spindle < 62 && stringency >= 55;
  // G2 stress arrest if growthRate extremely high (>130) and stringency >= 85
  const g2Arrested = !mArrested && growthRate > 130 && stringency >= 85;
  const isArrested = mArrested || g2Arrested;

  // Aneuploidy risk if weak spindle (<65%) passes through weak checkpoint (<45%)
  const aneuploidyRisk = spindle < 65 && stringency < 45;

  const cycleDurationHrs = Number((24 / (growthRate / 100)).toFixed(1));
  const fidelityPct = Math.max(
    18,
    Math.min(100, Math.round(spindle * 0.72 + stringency * 0.28 - (aneuploidyRisk ? 25 : 0)))
  );

  let statusLabel = isHi ? 'सामान्य चक्र (Passing)' : 'Normal Progression';
  let statusType = 'optimal';
  if (mArrested) {
    statusLabel = isHi ? 'M-चेकपॉइंट पर रुका' : 'M-Checkpoint Arrest';
    statusType = 'warning';
  } else if (g2Arrested) {
    statusLabel = isHi ? 'G2 क्षति जाँच अवरोध' : 'G2 Checkpoint Pause';
    statusType = 'warning';
  } else if (aneuploidyRisk) {
    statusLabel = isHi ? 'असमान विभाजन (Aneuploidy!)' : 'Aneuploidy Risk!';
    statusType = 'critical';
  }

  return {
    derived: {
      growthRate,
      stringency,
      spindle,
      mArrested,
      g2Arrested,
      isArrested,
      aneuploidyRisk,
      cycleDurationHrs,
      fidelityPct,
    },
    telemetry: [
      {
        id: 'status',
        label: isHi ? 'चेकपॉइंट स्थिति' : 'Checkpoint Status',
        value: statusLabel,
        unit: '',
        status: statusType,
        accent: statusType === 'optimal' ? 'emerald' : statusType === 'warning' ? 'amber' : 'coral',
      },
      {
        id: 'duration',
        label: isHi ? 'चक्र अवधि (Cycle Time)' : 'Cell Cycle Duration',
        value: isArrested ? '∞' : `${cycleDurationHrs}`,
        unit: isArrested ? (isHi ? 'रुका हुआ' : 'Halted') : 'hrs',
        status: isArrested ? 'warning' : 'cyan',
        accent: 'cyan',
      },
      {
        id: 'fidelity',
        label: isHi ? 'गुणसूत्र सटीकता' : 'Segregation Fidelity',
        value: `${fidelityPct}`,
        unit: '%',
        status: fidelityPct < 60 ? 'critical' : fidelityPct < 80 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'ploidy',
        label: isHi ? 'DNA मात्रा सीमा' : 'DNA Content Range',
        value: mArrested ? '4C (Locked)' : '2C ↔ 4C',
        unit: '2n',
        status: aneuploidyRisk ? 'critical' : mArrested ? 'warning' : 'normal',
        accent: 'amber',
      },
    ],
  };
}
