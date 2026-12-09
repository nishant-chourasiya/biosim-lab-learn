export function computeModel(params, lang = 'en') {
  const drive = Number(params.pituitaryDrive ?? 55);
  const gland = Number(params.glandResponsiveness ?? 80);
  const feedback = Number(params.feedbackSensitivity ?? 75);

  const isHi = lang === 'hi';

  // Closed-loop steady state:
  // T4 = (TSH * gland/100) and TSH = drive / (1 + (feedback/100) * (T4 / 50))
  // Solve iteratively in 6 quick steps for clean coupled steady state
  let tsh = drive;
  let t4 = 50;
  for (let i = 0; i < 8; i++) {
    t4 = tsh * (gland / 100) * 1.45;
    tsh = drive / (1 + (feedback / 100) * (t4 / 45));
  }

  const tshVal = Number(tsh.toFixed(1));
  const t4Val = Number(t4.toFixed(1));
  const stabilityIdx = Math.min(100, Math.round(feedback * 0.85 + 15));

  let stateLabel = isHi ? 'संतुलित (Euthyroid)' : 'Homeostatic (Balanced)';
  let stateType = 'optimal';
  if (t4Val < 28) {
    stateLabel = isHi ? 'हाइपोथायरॉइड (कम T₄)' : 'Hypothyroid (Low T₄)';
    stateType = 'critical';
  } else if (t4Val > 78) {
    stateLabel = isHi ? 'हाइपरथायरॉइड (उच्च T₄)' : 'Hyperthyroid (Excess T₄)';
    stateType = 'critical';
  } else if (tshVal > 55) {
    stateLabel = isHi ? 'उच्च TSH तनाव' : 'Elevated TSH Drive';
    stateType = 'warning';
  }

  return {
    derived: {
      drive,
      gland,
      feedback,
      tshVal,
      t4Val,
      stabilityIdx,
      stateLabel,
    },
    telemetry: [
      {
        id: 'state',
        label: isHi ? 'अंतःस्रावी अवस्था' : 'Endocrine State',
        value: stateLabel,
        unit: '',
        status: stateType,
        accent: stateType === 'optimal' ? 'emerald' : stateType === 'warning' ? 'amber' : 'coral',
      },
      {
        id: 'tsh',
        label: isHi ? 'पिट्यूटरी TSH स्तर' : 'Pituitary TSH Level',
        value: `${tshVal}`,
        unit: 'mIU/L',
        status: tshVal > 58 ? 'critical' : tshVal < 15 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 't4',
        label: isHi ? 'थायरॉक्सिन (T₄) स्तर' : 'Target Hormone (T₄)',
        value: `${t4Val}`,
        unit: 'pmol/L',
        status: t4Val < 28 || t4Val > 78 ? 'critical' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'gain',
        label: isHi ? 'फीडबैक स्थिरता' : 'Negative Feedback Gain',
        value: `${stabilityIdx}`,
        unit: '%',
        status: stabilityIdx < 35 ? 'critical' : stabilityIdx < 60 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
    ],
  };
}
