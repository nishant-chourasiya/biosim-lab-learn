const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const stimulus = clamp(Number(params.stimulus ?? 65), 0, 100);
  const myelination = clamp(Number(params.myelination ?? 75), 0, 100);
  const releaseProbability = clamp(Number(params.releaseProbability ?? 70), 0, 100);
  const fires = stimulus >= 20;
  const conductionVelocity = fires ? 1 + myelination * 0.9 : 0;
  const effectiveRelease = fires ? releaseProbability : 0;
  const isHindi = language === 'hi';

  return {
    derived: {
      stimulus,
      myelination,
      releaseProbability,
      fires,
      conductionVelocity,
      effectiveRelease,
      direction: fires
        ? isHindi ? 'आवेग synapse तक पहुँचता है' : 'Impulse reaches the synapse'
        : isHindi ? 'Threshold से नीचे: कोई spike नहीं' : 'Below threshold: no spike',
      currentValue: fires ? `${conductionVelocity.toFixed(0)} m/s` : isHindi ? 'कोई spike नहीं' : 'No spike',
      progress: fires ? effectiveRelease : 0,
    },
    telemetry: [
      { id: 'threshold', label: isHindi ? 'Threshold स्थिति' : 'Threshold status', value: fires ? isHindi ? 'पार' : 'Crossed' : isHindi ? 'कम' : 'Below', unit: '', status: fires ? 'optimal' : 'warning', accent: 'cyan' },
      { id: 'velocity', label: isHindi ? 'चालन गति' : 'Conduction speed', value: conductionVelocity.toFixed(0), unit: 'm/s', status: conductionVelocity > 55 ? 'optimal' : 'normal', accent: 'emerald' },
      { id: 'myelin', label: isHindi ? 'माइलिन आवरण' : 'Myelin insulation', value: myelination.toFixed(0), unit: '%', status: myelination < 25 ? 'warning' : 'normal', accent: 'violet' },
      { id: 'release', label: isHindi ? 'प्रभावी transmitter release' : 'Effective transmitter release', value: effectiveRelease.toFixed(0), unit: '%', status: effectiveRelease < 30 ? 'warning' : 'normal', accent: 'amber' },
    ],
  };
}
