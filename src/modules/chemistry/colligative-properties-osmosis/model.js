const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const molality = clamp(Number(params.molality ?? 0.5), 0, 2);
  const vanthoff = clamp(Number(params.vanthoff ?? 2), 1, 3);
  const temperature = clamp(Number(params.temperature ?? 298), 273, 313);
  const boilingElevation = vanthoff * 0.512 * molality;
  const freezingDepression = vanthoff * 1.86 * molality;
  const osmoticPressure = vanthoff * molality * 0.008314 * temperature;
  const isHindi = language === 'hi';

  return {
    derived: {
      molality,
      vanthoff,
      temperature,
      boilingElevation,
      freezingDepression,
      osmoticPressure,
      currentValue: `${osmoticPressure.toFixed(2)} MPa`,
      direction: isHindi
        ? `ΔTb +${boilingElevation.toFixed(2)}°C · ΔTf −${freezingDepression.toFixed(2)}°C`
        : `ΔTb +${boilingElevation.toFixed(2)}°C · ΔTf −${freezingDepression.toFixed(2)}°C`,
      progress: clamp((osmoticPressure / 0.06) * 100, 0, 100),
      particleLoad: clamp((molality * vanthoff / 6) * 100, 0, 100),
    },
    telemetry: [
      { id: 'boiling', label: isHindi ? 'क्वथनांक वृद्धि' : 'Boiling-point rise', value: boilingElevation.toFixed(2), unit: '°C', status: 'normal', accent: 'rose' },
      { id: 'freezing', label: isHindi ? 'हिमांक अवनमन' : 'Freezing-point drop', value: freezingDepression.toFixed(2), unit: '°C', status: 'normal', accent: 'cyan' },
      { id: 'osmotic', label: isHindi ? 'परासरण दाब' : 'Osmotic pressure', value: osmoticPressure.toFixed(2), unit: 'MPa', status: osmoticPressure > 0.04 ? 'warning' : 'normal', accent: 'violet' },
      { id: 'particles', label: isHindi ? 'प्रभावी particle factor' : 'Effective particle factor', value: (molality * vanthoff).toFixed(2), unit: 'mol/kg equiv.', status: 'optimal', accent: 'emerald' },
    ],
  };
}
