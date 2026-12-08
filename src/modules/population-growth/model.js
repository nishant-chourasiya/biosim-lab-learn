export function computeModel(params, lang = 'en') {
  const b = Number(params.birthRate ?? 0.45);
  const d = Number(params.deathRate ?? 0.15);
  const K = Number(params.carryingCapacity ?? 250);

  const r = Number((b - d).toFixed(2));
  const peakGrowthRate = r > 0 ? Number(((r * K) / 4).toFixed(1)) : 0;
  const inflectionN = Math.round(K / 2);
  const doublingTime = r > 0 ? Number((Math.LN2 / r).toFixed(1)) : null;

  const isHi = lang === 'hi';

  return {
    derived: {
      b,
      d,
      K,
      r,
      peakGrowthRate,
      inflectionN,
      doublingTime,
    },
    telemetry: [
      {
        id: 'r',
        label: isHi ? 'आंतरिक वृद्धि दर (r = b-d)' : 'Intrinsic Rate (r = b - d)',
        value: `${r > 0 ? '+' : ''}${r.toFixed(2)}`,
        unit: '/yr',
        status: r < 0 ? 'critical' : r < 0.12 ? 'warning' : 'optimal',
        accent: r < 0 ? 'coral' : 'emerald',
      },
      {
        id: 'k',
        label: isHi ? 'वहन क्षमता (K)' : 'Carrying Capacity (K)',
        value: `${K}`,
        unit: isHi ? 'जीव' : 'ind.',
        status: 'normal',
        accent: 'cyan',
      },
      {
        id: 'peak',
        label: isHi ? 'अधिकतम dN/dt (K/2 पर)' : 'Max dN/dt (at K/2)',
        value: `${peakGrowthRate}`,
        unit: '/yr',
        status: r <= 0 ? 'critical' : 'optimal',
        accent: 'amber',
      },
      {
        id: 'double',
        label: isHi ? 'दोगुना समय (Doubling Time)' : 'Log-Phase Doubling',
        value: doublingTime ? `${doublingTime}` : isHi ? 'घटाव' : 'Declining',
        unit: doublingTime ? 'yrs' : '',
        status: r <= 0 ? 'critical' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
