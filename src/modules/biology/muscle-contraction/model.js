export function computeModel(params, lang = 'en') {
  const ca = Number(params.calciumLevel ?? 75);
  const atp = Number(params.atpLevel ?? 80);
  const load = Number(params.load ?? 35);

  const rigor = ca >= 35 && atp < 15;
  const activeCycling = rigor ? 0 : Math.min(ca, atp) / 100;
  const contractionPct = rigor
    ? 55
    : Math.round(activeCycling * Math.max(0.25, 1.05 - load / 150) * 100);

  const sarcomereLen = Number((2.2 - (contractionPct / 100) * 0.65).toFixed(2)); // 2.2 -> 1.55 um
  const aBand = 1.5; // Always constant!
  const iBand = Number(Math.max(0.08, 0.7 - (contractionPct / 100) * 0.62).toFixed(2));
  const hZone = Number(Math.max(0.05, 0.55 - (contractionPct / 100) * 0.5).toFixed(2));
  const velocity = rigor ? 0 : Number((activeCycling * (1.1 - load / 115) * 4.5).toFixed(1));

  const isHi = lang === 'hi';

  return {
    derived: {
      ca,
      atp,
      load,
      rigor,
      contractionPct,
      sarcomereLen,
      aBand,
      iBand,
      hZone,
      velocity,
    },
    telemetry: [
      {
        id: 'sarcomere',
        label: isHi ? 'सार्कोमीयर लंबाई (Z-Z)' : 'Sarcomere Length',
        value: `${sarcomereLen.toFixed(2)}`,
        unit: 'μm',
        status: rigor ? 'critical' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'aband',
        label: isHi ? 'A-बैंड (सदैव स्थिर)' : 'A-Band (Constant)',
        value: `${aBand.toFixed(2)}`,
        unit: 'μm',
        status: 'normal',
        accent: 'emerald',
      },
      {
        id: 'hzone',
        label: isHi ? 'I-बैंड / H-ज़ोन' : 'I-Band / H-Zone',
        value: `${iBand.toFixed(2)} / ${hZone.toFixed(2)}`,
        unit: 'μm',
        status: hZone < 0.15 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'bridge',
        label: isHi ? 'क्रॉस-ब्रिज अवस्था' : 'Cross-Bridge State',
        value: rigor
          ? isHi
            ? 'लॉक (Rigor!)'
            : 'RIGOR LOCK'
          : `${velocity} μm/s`,
        unit: rigor ? '' : isHi ? 'वेग' : 'vel.',
        status: rigor ? 'critical' : velocity < 0.8 ? 'warning' : 'optimal',
        accent: 'coral',
      },
    ],
  };
}
