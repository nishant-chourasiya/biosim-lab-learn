const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const PATHWAYS = ['SN1', 'SN2', 'E1', 'E2'];

export function computeModel(params = {}, language = 'en') {
  const substrate = Math.round(clamp(Number(params.substrateClass ?? 1), 0, 2));
  const reagent = Math.round(clamp(Number(params.reagentRole ?? 1), 0, 2));
  const temperature = clamp(Number(params.temperature ?? 300), 250, 400);
  const heat = (temperature - 250) / 150;
  const isHindi = language === 'hi';

  const rawScores = {
    SN1: (18 + substrate * 24) * [1, 0.7, 0.45][reagent] * (1 - 0.15 * heat),
    SN2: [24, 72, 38][reagent] * (1 - substrate * 0.34) * (1 - 0.2 * heat),
    E1: (10 + substrate * 20) * [1, 0.55, 0.35][reagent] * (0.4 + 0.6 * heat),
    E2: (16 + substrate * 18) * [0.25, 0.45, 1][reagent] * (0.5 + 0.5 * heat),
  };
  const total = Object.values(rawScores).reduce((sum, score) => sum + score, 0);
  const shares = Object.fromEntries(PATHWAYS.map((pathway) => [pathway, (rawScores[pathway] / total) * 100]));
  const favored = PATHWAYS.reduce((best, pathway) => shares[pathway] > shares[best] ? pathway : best, PATHWAYS[0]);
  const substitutionShare = shares.SN1 + shares.SN2;
  const eliminationShare = shares.E1 + shares.E2;
  const stereo = favored === 'SN2'
    ? isHindi ? 'पीछे से आक्रमण · inversion' : 'Backside attack · inversion'
    : favored === 'SN1'
      ? isHindi ? 'Carbocation · racemization की प्रवृत्ति' : 'Carbocation · racemization tendency'
      : isHindi ? 'Alkene · elimination geometry महत्त्वपूर्ण' : 'Alkene · elimination geometry matters';

  return {
    derived: {
      substrate,
      reagent,
      temperature,
      heat,
      shares,
      favored,
      substitutionShare,
      eliminationShare,
      stereochemistry: stereo,
    },
    telemetry: [
      {
        id: 'favored-pathway',
        label: isHindi ? 'सबसे अनुकूल pathway' : 'Favored pathway',
        value: `${favored} · ${Math.round(shares[favored])}`,
        unit: '%',
        status: 'optimal',
        accent: 'amber',
      },
      {
        id: 'substitution-share',
        label: isHindi ? 'Substitution उत्पाद हिस्सा' : 'Substitution product share',
        value: `${Math.round(substitutionShare)}`,
        unit: '%',
        status: substitutionShare >= 60 ? 'optimal' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'elimination-share',
        label: isHindi ? 'Elimination उत्पाद हिस्सा' : 'Elimination product share',
        value: `${Math.round(eliminationShare)}`,
        unit: '%',
        status: eliminationShare >= 60 ? 'warning' : 'normal',
        accent: 'violet',
      },
      {
        id: 'stereochemistry',
        label: isHindi ? 'मुख्य stereochemical संकेत' : 'Main stereochemical cue',
        value: stereo,
        unit: '',
        status: 'normal',
        accent: 'emerald',
      },
    ],
  };
}
