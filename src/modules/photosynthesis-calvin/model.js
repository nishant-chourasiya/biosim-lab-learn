export function computeModel(params, lang = 'en') {
  const light = Number(params.lightIntensity ?? 75);
  const co2 = Number(params.co2Conc ?? 420);
  const rubisco = Number(params.rubiscoActivity ?? 85);

  // Light reaction output (0..100%)
  const lightSupply = (light / (light + 22)) * 1.22 * (rubisco / 100) * 100;
  // Carbon fixation capacity (0..100%)
  const co2Supply = (co2 / (co2 + 180)) * 1.25 * (rubisco / 100) * 100;

  // Photorespiration penalty increases when CO2 < 220 ppm and light > 40%
  const photorespirationPct = Math.min(
    75,
    Math.max(
      2,
      Math.round((1 - Math.min(1, co2 / 320)) * 68 * (0.35 + 0.65 * (light / 100)))
    )
  );

  // Limiting factor (Blackman)
  const rawCalvin = Math.min(lightSupply, co2Supply);
  const netPhotosynthesis = Number(
    Math.max(0, rawCalvin * (1 - photorespirationPct / 130)).toFixed(1)
  );
  const atpNadphFlux = Math.round(lightSupply);
  const o2Output = Number((lightSupply * 0.34).toFixed(1));

  const isHi = lang === 'hi';

  return {
    derived: {
      light,
      co2,
      rubisco,
      lightSupply,
      co2Supply,
      photorespirationPct,
      netPhotosynthesis,
      atpNadphFlux,
      o2Output,
      limitingFactor:
        lightSupply < co2Supply
          ? isHi
            ? 'प्रकाश (Light)'
            : 'Light Limited'
          : isHi
          ? 'CO₂ सीमित'
          : 'CO₂ Limited',
    },
    telemetry: [
      {
        id: 'glucose',
        label: isHi ? 'शुद्ध शर्करा दर (G3P)' : 'Net Calvin Sugar Rate',
        value: `${netPhotosynthesis}`,
        unit: 'μmol/s',
        status: netPhotosynthesis < 20 ? 'critical' : netPhotosynthesis < 45 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'atp',
        label: isHi ? 'ATP + NADPH उत्पादन' : 'ATP / NADPH Charge',
        value: `${Math.min(100, atpNadphFlux)}`,
        unit: '%',
        status: atpNadphFlux < 25 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'o2',
        label: isHi ? 'O₂ निष्कासन दर' : 'O₂ Evolution Rate',
        value: `${o2Output}`,
        unit: 'μmol/s',
        status: o2Output < 8 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'photoresp',
        label: isHi ? 'प्रकाश-श्वसन हानि' : 'Photorespiration Loss',
        value: `${photorespirationPct}`,
        unit: '%',
        status: photorespirationPct > 30 ? 'critical' : photorespirationPct > 15 ? 'warning' : 'optimal',
        accent: 'coral',
      },
    ],
  };
}
