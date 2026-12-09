export function computeModel(params, lang = 'en') {
  const substrate = Number(params.substrate ?? 40);
  const temp = Number(params.temperature ?? 37);
  const inhibitor = Number(params.inhibitor ?? 10);

  const km = 20;
  const ki = 25;
  const kmApp = Number((km * (1 + inhibitor / ki)).toFixed(1));

  const kineticBoost = Math.pow(1.75, (Math.min(temp, 45) - 37) / 10);
  const denaturationLoss = temp <= 43 ? 0 : 1 / (1 + Math.exp(-(temp - 52) / 2.6));
  const activeEnzymePct = Math.round((1 - denaturationLoss) * 100);

  const vMaxAtTemp = 100 * kineticBoost * (1 - denaturationLoss);
  const reactionRate = Number(((vMaxAtTemp * substrate) / (kmApp + substrate + 1e-6)).toFixed(1));

  const inhibitorBlockPct = Math.round(
    (activeEnzymePct * (inhibitor / ki)) / (1 + substrate / km + inhibitor / ki)
  );

  const isHi = lang === 'hi';

  return {
    derived: {
      substrate,
      temp,
      inhibitor,
      km,
      ki,
      kmApp,
      kineticBoost,
      denaturationLoss,
      activeEnzymePct,
      vMaxAtTemp,
      reactionRate,
      inhibitorBlockPct,
    },
    telemetry: [
      {
        id: 'v0',
        label: isHi ? 'अभिक्रिया वेग (V₀)' : 'Reaction Rate (V₀)',
        value: reactionRate.toFixed(1),
        unit: 'μmol/s',
        status: reactionRate < 15 ? 'critical' : reactionRate < 35 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'kmapp',
        label: isHi ? 'आभासी Km (Apparent Km)' : 'Apparent Km',
        value: kmApp.toFixed(1),
        unit: 'mM',
        status: kmApp > 55 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'intact',
        label: isHi ? 'सक्रिय एंजाइम (Intact)' : 'Active Intact Enzymes',
        value: `${activeEnzymePct}`,
        unit: '%',
        status: activeEnzymePct < 40 ? 'critical' : activeEnzymePct < 80 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'inhibited',
        label: isHi ? 'अवरुद्ध सक्रिय स्थल' : 'Sites Blocked by Inhibitor',
        value: `${inhibitorBlockPct}`,
        unit: '%',
        status: inhibitorBlockPct > 45 ? 'critical' : inhibitorBlockPct > 25 ? 'warning' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
