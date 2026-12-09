const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const temperature = Number(params.temperature ?? 450);
  const activationEnergy = Number(params.activationEnergy ?? 55);
  const concentration = Number(params.concentration ?? 1);
  const deltaH = Number(params.deltaH ?? -40);
  const gasConstant = 0.008314;
  const thermalDoublingFactor = Math.pow(2, (temperature - 450) / 30);
  const catalystFactor = Math.exp(
    ((55 - activationEnergy) / (gasConstant * temperature)) * 0.5
  );
  const reactionRate = clamp(25 * thermalDoublingFactor * catalystFactor * concentration, 0, 9999);
  const fractionAboveBarrier = Math.exp(
    -activationEnergy / (gasConstant * temperature)
  );
  const maxEnergy = Math.max(activationEnergy * 1.5, 90);
  const energyDistribution = Array.from({ length: 61 }, (_, index) => {
    const energy = (index / 60) * maxEnergy;
    const normalized = energy / (gasConstant * temperature);
    return {
      energy,
      density: normalized * Math.exp(1 - normalized),
    };
  });
  const rateByTemperature = Array.from({ length: 41 }, (_, index) => {
    const value = 250 + index * 10;
    return {
      temperature: value,
      rate: clamp(
        25 *
          Math.pow(2, (value - 450) / 30) *
          Math.exp(((55 - activationEnergy) / (gasConstant * value)) * 0.5) *
          concentration,
          0,
          9999
      ),
    };
  });
  const isHindi = language === 'hi';
  const rateStatus = reactionRate > 100 ? 'optimal' : reactionRate < 12 ? 'warning' : 'normal';

  return {
    derived: {
      temperature,
      activationEnergy,
      concentration,
      deltaH,
      reactionRate,
      fractionAboveBarrier,
      energyDistribution,
      rateByTemperature,
    },
    telemetry: [
      {
        id: 'rate',
        label: isHindi ? 'सापेक्ष अभिक्रिया दर' : 'Relative reaction rate',
        value: reactionRate.toFixed(1),
        unit: 'a.u.',
        status: rateStatus,
        accent: 'emerald',
      },
      {
        id: 'fraction',
        label: isHindi ? 'Ea पार करने वाला अंश' : 'Fraction crossing Ea',
        value: (fractionAboveBarrier * 100).toExponential(2),
        unit: '%',
        status: fractionAboveBarrier > 0.001 ? 'optimal' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'activation',
        label: isHindi ? 'सक्रियण ऊर्जा' : 'Activation energy',
        value: activationEnergy.toFixed(0),
        unit: 'kJ/mol',
        status: activationEnergy < 40 ? 'optimal' : 'normal',
        accent: 'amber',
      },
      {
        id: 'enthalpy',
        label: isHindi ? 'अभिक्रिया ΔH' : 'Reaction ΔH',
        value: deltaH > 0 ? `+${deltaH}` : `${deltaH}`,
        unit: 'kJ/mol',
        status: 'normal',
        accent: 'coral',
      },
    ],
  };
}
