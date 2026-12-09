export function computeModel(params, lang = 'en') {
  const pressure = Number(params.afferentPressure ?? 100);
  const adh = Number(params.adhLevel ?? 60);
  const aldo = Number(params.aldosteroneLevel ?? 50);

  const gfr = Math.round(125 * (pressure / 100)); // mL/min
  // Urine osmolarity ranges from ~90 mOsm/L (0% ADH) up to ~1200 mOsm/L (100% ADH)
  const urineOsm = Math.round(90 + Math.pow(adh / 100, 0.85) * 1110);

  // Urine output (L/day): ~14 L/day at 0% ADH down to ~0.45 L/day at 100% ADH, scaled by GFR
  const baseVol = 14 - Math.pow(adh / 100, 0.55) * 13.55;
  const urineVolL = Number(Math.max(0.25, baseVol * (gfr / 125) * (1 - aldo / 500)).toFixed(2));

  const naReabsorbPct = Math.round(93 + (aldo / 100) * 6.5);
  const isHi = lang === 'hi';

  return {
    derived: {
      pressure,
      adh,
      aldo,
      gfr,
      urineOsm,
      urineVolL,
      naReabsorbPct,
    },
    telemetry: [
      {
        id: 'gfr',
        label: isHi ? 'निस्यंदन दर (GFR)' : 'Glomerular Filtration (GFR)',
        value: `${gfr}`,
        unit: 'mL/min',
        status: gfr < 75 ? 'critical' : gfr > 155 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'osm',
        label: isHi ? 'मूत्र परासरण (Osmolarity)' : 'Final Urine Osmolality',
        value: `${urineOsm}`,
        unit: 'mOsm/L',
        status: urineOsm < 180 || urineOsm > 1120 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'vol',
        label: isHi ? 'दैनिक मूत्र मात्रा' : 'Urine Output Rate',
        value: `${urineVolL}`,
        unit: 'L/day',
        status: urineVolL > 4.0 || urineVolL < 0.45 ? 'critical' : 'optimal',
        accent: 'coral',
      },
      {
        id: 'na',
        label: isHi ? 'Na⁺ पुनःअवशोषण' : 'Na⁺ Reabsorption',
        value: `${naReabsorbPct.toFixed(1)}`,
        unit: '%',
        status: naReabsorbPct < 94 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
    ],
  };
}
