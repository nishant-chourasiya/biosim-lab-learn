export function computeModel(params, lang = 'en') {
  const expansion = Number(params.thoracicExpansion ?? 100);
  const surfaceArea = Number(params.surfaceArea ?? 95);
  const pCO2 = Number(params.pCO2 ?? 40);

  const tidalVolMl = Math.round((expansion / 100) * 500);
  const pressureSwing = Number((-(expansion / 100) * 2.4).toFixed(1)); // negative inspiratory cmH2O/mmHg

  // Alveolar & Arterial PO2 driven by ventilation & surfaceArea
  const pAO2 = Math.max(40, Math.min(125, Math.round(104 * (0.55 + 0.45 * (expansion / 100)) - (pCO2 - 40) * 0.45)));
  const paO2 = Math.max(28, Math.round(pAO2 * (0.4 + 0.6 * (surfaceArea / 100))));

  // Bohr Effect shifts P50: normal 26.8 mmHg at pCO2=40
  const p50 = Number(Math.max(16, Math.min(44, 26.8 + 0.32 * (pCO2 - 40))).toFixed(1));

  // Hill equation for SpO2 (%)
  const n = 2.7;
  const spo2 = Math.min(
    100,
    Math.max(35, Math.round((Math.pow(paO2, n) / (Math.pow(paO2, n) + Math.pow(p50, n))) * 100))
  );

  const isHi = lang === 'hi';
  const shiftLabel =
    pCO2 > 46
      ? isHi
        ? 'दायाँ (Bohr Unload)'
        : 'Right Shift (Unload)'
      : pCO2 < 34
      ? isHi
        ? 'बायाँ (Tight Load)'
        : 'Left Shift (Load)'
      : isHi
      ? 'सामान्य P₅₀'
      : 'Normal Curve';

  return {
    derived: {
      expansion,
      surfaceArea,
      pCO2,
      tidalVolMl,
      pressureSwing,
      pAO2,
      paO2,
      p50,
      spo2,
      shiftLabel,
    },
    telemetry: [
      {
        id: 'tidal',
        label: isHi ? 'ज्वारीय आयतन / दाब' : 'Tidal Vol / ΔP',
        value: `${tidalVolMl} mL`,
        unit: `${pressureSwing} mmHg`,
        status: expansion < 70 ? 'warning' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'pao2',
        label: isHi ? 'धमनी PaO₂' : 'Arterial PaO₂',
        value: `${paO2}`,
        unit: 'mmHg',
        status: paO2 < 60 ? 'critical' : paO2 < 80 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'p50',
        label: isHi ? 'बोहर शिफ्ट (P₅₀)' : 'Bohr Shift (P₅₀)',
        value: `${p50} mmHg`,
        unit: shiftLabel,
        status: pCO2 > 55 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'spo2',
        label: isHi ? 'हीमोग्लोबिन SpO₂' : 'Hemoglobin SpO₂',
        value: `${spo2}`,
        unit: '%',
        status: spo2 < 88 ? 'critical' : spo2 < 94 ? 'warning' : 'optimal',
        accent: 'coral',
      },
    ],
  };
}
