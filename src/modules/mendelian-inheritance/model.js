export function computeModel(params, lang = 'en') {
  const rf = Number(params.recombinationFreq ?? 18);
  const dom = Number(params.dominanceClarity ?? 100);
  const N = Number(params.sampleSize ?? 400);

  const parentalPct = 100 - rf;
  const recombinantPct = rf;

  const countAB = Math.round((N * parentalPct) / 200);
  const countab = Math.round((N * parentalPct) / 200);
  const countAb = Math.round((N * recombinantPct) / 200);
  const countaB = Math.max(0, N - countAB - countab - countAb);

  const isHi = lang === 'hi';
  const linkageStrength =
    rf <= 15
      ? isHi
        ? 'प्रबल सहलग्नता'
        : 'Tight Linkage'
      : rf < 45
      ? isHi
        ? 'आंशिक सहलग्नता'
        : 'Partial Linkage'
      : isHi
      ? 'स्वतंत्र अपव्यूहन'
      : 'Independent Assort.';

  return {
    derived: {
      rf,
      dom,
      N,
      parentalPct,
      recombinantPct,
      countAB,
      countab,
      countAb,
      countaB,
      linkageStrength,
    },
    telemetry: [
      {
        id: 'parental',
        label: isHi ? 'पैतृक संतति (Parental)' : 'Parental Offspring',
        value: `${parentalPct}%`,
        unit: `(${countAB + countab})`,
        status: 'normal',
        accent: 'cyan',
      },
      {
        id: 'recomb',
        label: isHi ? 'पुनर्योजी (Recombinant)' : 'Recombinant Progeny',
        value: `${recombinantPct}%`,
        unit: `(${countAb + countaB})`,
        status: rf >= 45 ? 'optimal' : 'warning',
        accent: 'emerald',
      },
      {
        id: 'distance',
        label: isHi ? 'जीन मानचित्र दूरी' : 'Genetic Map Distance',
        value: `${rf}`,
        unit: 'cM',
        status: 'normal',
        accent: 'amber',
      },
      {
        id: 'linkage',
        label: isHi ? 'वंशागति पैटर्न' : 'Inheritance Pattern',
        value: linkageStrength,
        unit: '',
        status: rf >= 45 ? 'optimal' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
