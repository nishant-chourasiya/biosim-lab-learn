const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const temperature = Number(params.temperature ?? 100);
  const concentrationShift = Number(params.concentrationShift ?? 0);
  const pressureVolume = Number(params.pressureVolume ?? 0);
  const heatDirection = Number(params.heatDirection ?? -1);
  const gasMoleDelta = Number(params.gasMoleDelta ?? 1);
  const catalyst = Number(params.catalyst ?? 0);

  const temperatureEffect =
    clamp((temperature - 100) / 150, -1, 1) * heatDirection * 0.62;
  const concentrationEffect = clamp(concentrationShift / 100, -1, 1) * 0.52;
  const pressureEffect =
    clamp(pressureVolume / 100, -1, 1) * -Math.sign(gasMoleDelta) * 0.5;
  const shift = temperatureEffect + concentrationEffect + pressureEffect;
  const productFraction = 1 / (1 + Math.exp(-2.8 * shift));
  const rateMultiplier = 1 + Math.abs(temperature - 100) / 180 + catalyst * 0.8;
  const equilibriumRate = 50 * rateMultiplier;

  const trajectory = Array.from({ length: 41 }, (_, index) => {
    const time = index / 2;
    const progress = 1 - Math.exp(-time * (0.16 + catalyst * 0.12));
    const fraction = 0.5 + (productFraction - 0.5) * progress;
    const disequilibrium = productFraction - fraction;
    return {
      time,
      reactant: 1 - fraction,
      product: fraction,
      forward: equilibriumRate + disequilibrium * 45,
      reverse: equilibriumRate - disequilibrium * 45,
    };
  });

  const direction =
    shift > 0.12 ? 'products' : shift < -0.12 ? 'reactants' : 'balanced';
  const isHindi = language === 'hi';

  return {
    derived: {
      temperature,
      concentrationShift,
      pressureVolume,
      catalyst,
      shift,
      direction,
      productFraction,
      forwardRate: equilibriumRate,
      reverseRate: equilibriumRate,
      trajectory,
    },
    telemetry: [
      {
        id: 'products',
        label: isHindi ? 'साम्य पर उत्पाद' : 'Products at equilibrium',
        value: (productFraction * 100).toFixed(0),
        unit: '%',
        status: productFraction > 0.72 ? 'optimal' : productFraction < 0.28 ? 'warning' : 'normal',
        accent: 'emerald',
      },
      {
        id: 'forward',
        label: isHindi ? 'अग्र दर' : 'Forward rate',
        value: equilibriumRate.toFixed(1),
        unit: 'a.u.',
        status: 'normal',
        accent: 'cyan',
      },
      {
        id: 'reverse',
        label: isHindi ? 'पश्च दर' : 'Reverse rate',
        value: equilibriumRate.toFixed(1),
        unit: 'a.u.',
        status: 'normal',
        accent: 'amber',
      },
      {
        id: 'shift',
        label: isHindi ? 'ले शातेलिए विस्थापन' : 'Le Chatelier shift',
        value: isHindi
          ? direction === 'products'
            ? 'उत्पाद'
            : direction === 'reactants'
              ? 'अभिकारक'
              : 'संतुलित'
          : direction === 'products'
            ? 'Products'
            : direction === 'reactants'
              ? 'Reactants'
              : 'Balanced',
        unit: '',
        status: direction === 'balanced' ? 'normal' : 'optimal',
        accent: 'coral',
      },
    ],
  };
}
