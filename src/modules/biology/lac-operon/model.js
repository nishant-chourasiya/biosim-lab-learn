export function computeModel(params, lang = 'en') {
  const lactose = Number(params.lactoseLevel ?? 75);
  const glucose = Number(params.glucoseLevel ?? 15);
  const repStrength = Number(params.repressorStrength ?? 80);

  // Repressor blocks operator if lactose is low AND repressor is strong
  const operatorOpen = Math.min(
    1,
    Math.max(0, (lactose / 55) * 0.85 + (1 - repStrength / 100) * 0.85)
  );
  // cAMP-CAP increases when glucose is low
  const campCapLevel = Math.round(Math.max(12, 100 - glucose * 0.88));
  const expressionPct = Math.round(operatorOpen * (0.15 + 0.85 * (campCapLevel / 100)) * 100);

  const isOn = expressionPct >= 30;
  const isHi = lang === 'hi';

  return {
    derived: {
      lactose,
      glucose,
      repStrength,
      operatorOpen,
      campCapLevel,
      expressionPct,
      isOn,
      repressorBound: operatorOpen < 0.45,
    },
    telemetry: [
      {
        id: 'state',
        label: isHi ? 'ओपेरॉन अवस्था' : 'Operon Switch State',
        value:
          expressionPct >= 65
            ? isHi
              ? 'अधिकतम चालू (ON)'
              : 'MAXIMAL ON'
            : isOn
            ? isHi
              ? 'कम चालू (Basal)'
              : 'BASAL ON'
            : isHi
            ? 'बंद (REPRESSED)'
            : 'OFF (Blocked)',
        unit: '',
        status: expressionPct >= 65 ? 'optimal' : isOn ? 'warning' : 'critical',
        accent: expressionPct >= 65 ? 'emerald' : isOn ? 'amber' : 'coral',
      },
      {
        id: 'lacz',
        label: isHi ? 'lacZ / Y / A अभिव्यक्ति' : 'lacZ/Y/A Expression',
        value: `${expressionPct}`,
        unit: '%',
        status: expressionPct >= 60 ? 'optimal' : expressionPct >= 25 ? 'warning' : 'critical',
        accent: 'cyan',
      },
      {
        id: 'camp',
        label: isHi ? 'cAMP-CAP सक्रियता' : 'cAMP-CAP Activator',
        value: `${campCapLevel}`,
        unit: '%',
        status: campCapLevel < 35 ? 'warning' : 'optimal',
        accent: 'amber',
      },
      {
        id: 'operator',
        label: isHi ? 'ऑपरेटर (Operator)' : 'Operator Site',
        value: operatorOpen >= 0.45 ? (isHi ? 'मुक्त (Free)' : 'Free') : isHi ? 'अवरुद्ध' : 'Bound by LacI',
        unit: '',
        status: operatorOpen >= 0.45 ? 'optimal' : 'critical',
        accent: 'emerald',
      },
    ],
  };
}
