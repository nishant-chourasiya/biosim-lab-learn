export function computeModel(params, lang = 'en') {
  const stimulus = Number(params.stimulus ?? 40);
  const myelination = Number(params.myelination ?? 80);
  const extraNa = Number(params.extracellularNa ?? 145);

  const restingPotential = -70;
  const threshold = -55;
  const firesAP = stimulus >= 15;

  const eNa = 61.5 * Math.log10(Math.max(20, extraNa) / 15);
  const peakPotential = firesAP
    ? Math.round(Math.min(52, Math.max(-10, eNa * 0.62 - 3)))
    : Math.round(restingPotential + stimulus * 0.85);

  const conductionVelocity = Number((1.5 + 118.5 * Math.pow(myelination / 100, 1.35)).toFixed(1));
  const firingFreq = firesAP ? Math.round(8 + ((stimulus - 15) / 85) * 92) : 0;
  const synapticRelease = firesAP
    ? Math.min(100, Math.round(35 + (firingFreq / 100) * 45 + ((extraNa - 80) / 120) * 20))
    : 0;

  const isHi = lang === 'hi';

  return {
    derived: {
      stimulus,
      myelination,
      extraNa,
      restingPotential,
      threshold,
      firesAP,
      eNa,
      peakPotential,
      conductionVelocity,
      firingFreq,
      synapticRelease,
    },
    telemetry: [
      {
        id: 'peak',
        label: isHi ? 'शिखर विभव (Peak Voltage)' : 'Peak Membrane Potential',
        value: `${peakPotential > 0 ? '+' : ''}${peakPotential}`,
        unit: 'mV',
        status: firesAP ? 'optimal' : 'warning',
        accent: 'cyan',
      },
      {
        id: 'velocity',
        label: isHi ? 'चालन वेग (Velocity)' : 'Conduction Velocity',
        value: `${conductionVelocity}`,
        unit: 'm/s',
        status: myelination >= 60 ? 'optimal' : myelination >= 25 ? 'normal' : 'warning',
        accent: 'emerald',
      },
      {
        id: 'freq',
        label: isHi ? 'फायरिंग आवृत्ति' : 'Action Potential Rate',
        value: `${firingFreq}`,
        unit: 'Hz',
        status: firesAP ? 'normal' : 'critical',
        accent: 'amber',
      },
      {
        id: 'synapse',
        label: isHi ? 'सिनेप्टिक न्यूरोट्रांसमीटर' : 'Neurotransmitter Release',
        value: `${synapticRelease}`,
        unit: '%',
        status: firesAP ? 'optimal' : 'critical',
        accent: 'coral',
      },
    ],
  };
}
