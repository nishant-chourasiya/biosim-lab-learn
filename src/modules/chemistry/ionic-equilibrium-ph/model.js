const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function calculatePH(pKa, concentration, bufferLoad) {
  const capacity = Math.max(0.01, concentration * 100);
  const baseFraction = clamp(0.5 + bufferLoad / (2 * capacity), 0.01, 0.99);
  return clamp(
    pKa + Math.log10(baseFraction / (1 - baseFraction)),
    0,
    14
  );
}

export function computeModel(params = {}, language = 'en') {
  const pKa = clamp(Number(params.pKa ?? 4.76), 0, 14);
  const concentration = clamp(Number(params.concentration ?? 0.5), 0.01, 1);
  const bufferLoad = clamp(Number(params.bufferLoad ?? 0), -50, 50);
  const ka = Math.pow(10, -pKa);
  const hydrogenFromDissociation =
    (Math.sqrt(ka * ka + 4 * ka * concentration) - ka) / 2;
  const degreeIonization = clamp(hydrogenFromDissociation / concentration, 0, 1);
  const pH = calculatePH(pKa, concentration, bufferLoad);
  const hydrogenConcentration = Math.pow(10, -pH);
  const hydroxideConcentration = Math.pow(10, pH - 14);
  const baseFraction = clamp(
    0.5 + bufferLoad / (2 * Math.max(0.01, concentration * 100)),
    0.01,
    0.99
  );
  const bufferCapacity = 4 * concentration * baseFraction * (1 - baseFraction) * 1000;
  const titrationCurve = Array.from({ length: 41 }, (_, index) => {
    const load = -50 + index * 2.5;
    return { load, pH: calculatePH(pKa, concentration, load) };
  });
  const isHindi = language === 'hi';

  return {
    derived: {
      pKa,
      concentration,
      bufferLoad,
      ka,
      degreeIonization,
      pH,
      hydrogenConcentration,
      hydroxideConcentration,
      bufferCapacity,
      titrationCurve,
    },
    telemetry: [
      {
        id: 'ph',
        label: isHindi ? 'विलयन pH' : 'Solution pH',
        value: pH.toFixed(2),
        unit: 'pH',
        status: pH < 2 || pH > 12 ? 'critical' : pH < 4 || pH > 10 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'ionization',
        label: isHindi ? 'आयनीकरण अंश' : 'Degree ionized',
        value: (degreeIonization * 100).toFixed(1),
        unit: '%',
        status: degreeIonization > 0.7 ? 'optimal' : 'normal',
        accent: 'emerald',
      },
      {
        id: 'hydrogen',
        label: isHindi ? 'हाइड्रोजन आयन [H⁺]' : 'Hydrogen ions [H⁺]',
        value: hydrogenConcentration.toExponential(2),
        unit: 'M',
        status: 'normal',
        accent: 'coral',
      },
      {
        id: 'capacity',
        label: isHindi ? 'बफर क्षमता' : 'Buffer capacity',
        value: bufferCapacity.toFixed(1),
        unit: 'mM/pH',
        status: bufferCapacity > 200 ? 'optimal' : bufferCapacity > 60 ? 'normal' : 'warning',
        accent: 'amber',
      },
    ],
  };
}
