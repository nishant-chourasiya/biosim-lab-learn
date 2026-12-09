export function computeModel(params, lang = 'en') {
  const externalSalt = Number(params.externalSalt ?? 0.9);
  const permeability = Number(params.permeability ?? 65);
  const temp = Number(params.temperature ?? 37);

  const internalSalt = 0.9;
  const osmolarityExt = Math.round((externalSalt / 0.9) * 300);
  const gradient = internalSalt - externalSalt;

  const thermalFactor = 0.55 + (temp / 37) * 0.45;
  const waterFlux = Number((gradient * (permeability / 100) * thermalFactor * 12).toFixed(2));

  let cellVolume = Math.round(100 + gradient * 72);
  cellVolume = Math.min(172, Math.max(52, cellVolume));

  const lysisRisk = cellVolume >= 145;
  const crenation = cellVolume <= 78;

  let tonicity = 'Isotonic';
  let tonicityHi = 'समपरासारी (Isotonic)';
  let tonicityStatus = 'optimal';
  if (externalSalt < 0.78) {
    tonicity = lysisRisk ? 'Hypotonic (Lysis!)' : 'Hypotonic';
    tonicityHi = lysisRisk ? 'अल्पपरासारी (कोशिका फटना!)' : 'अल्पपरासारी (Hypotonic)';
    tonicityStatus = lysisRisk ? 'critical' : 'warning';
  } else if (externalSalt > 1.02) {
    tonicity = crenation ? 'Hypertonic (Crenation)' : 'Hypertonic';
    tonicityHi = crenation ? 'अतिपरासारी (सिकुड़न)' : 'अतिपरासारी (Hypertonic)';
    tonicityStatus = crenation ? 'critical' : 'warning';
  }

  const isHi = lang === 'hi';

  return {
    derived: {
      externalSalt,
      internalSalt,
      permeability,
      temp,
      osmolarityExt,
      gradient,
      waterFlux,
      cellVolume,
      lysisRisk,
      crenation,
      tonicity,
    },
    telemetry: [
      {
        id: 'tonicity',
        label: isHi ? 'विलयन परासरण (Tonicity)' : 'Solution Tonicity',
        value: isHi ? tonicityHi : tonicity,
        unit: '',
        status: tonicityStatus,
        accent: tonicityStatus === 'optimal' ? 'emerald' : 'coral',
      },
      {
        id: 'volume',
        label: isHi ? 'कोशिका आयतन (Cell Volume)' : 'RBC Cell Volume',
        value: `${cellVolume}`,
        unit: '%',
        status:
          lysisRisk || crenation
            ? 'critical'
            : cellVolume >= 90 && cellVolume <= 110
            ? 'optimal'
            : 'warning',
        accent: 'cyan',
      },
      {
        id: 'flux',
        label: isHi ? 'शुद्ध जल प्रवाह (Water Flux)' : 'Net Water Flux',
        value: `${waterFlux > 0 ? '+' : ''}${waterFlux.toFixed(1)}`,
        unit:
          waterFlux > 0.2
            ? isHi
              ? 'अंदर की ओर'
              : 'Inward'
            : waterFlux < -0.2
            ? isHi
              ? 'बाहर की ओर'
              : 'Outward'
            : isHi
            ? 'संतुलित'
            : 'Equil.',
        status: Math.abs(waterFlux) < 1.2 ? 'optimal' : 'warning',
        accent: 'emerald',
      },
      {
        id: 'osmolarity',
        label: isHi ? 'बाहरी परासरण दाब' : 'External Osmolarity',
        value: `${osmolarityExt}`,
        unit: 'mOsm/L',
        status: osmolarityExt >= 260 && osmolarityExt <= 330 ? 'normal' : 'warning',
        accent: 'amber',
      },
    ],
  };
}
