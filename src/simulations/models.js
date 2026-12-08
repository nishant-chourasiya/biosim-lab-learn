// Pure physiological math models driving 2D Canvas, 3D Scenes, and Telemetry Cards

export function computeHeartModel(params, lang = 'en') {
  const hr = Number(params.heartRate ?? 72);
  const res = Number(params.resistance ?? 1.0); // 0.5 (Low) to 2.5 (High) PRU
  const o2In = Number(params.oxygenIntake ?? 98);

  // Cycle duration in seconds
  const cycleSec = 60 / hr;

  // Frank-Starling + afterload + tachycardia filling time penalty
  const fillingPenalty = hr > 125 ? Math.max(0.55, 1 - (hr - 125) / 180) : 1;
  const afterloadFactor = Math.max(0.62, 1 - 0.18 * (res - 1.0));
  const strokeVolume = Math.round(74 * fillingPenalty * afterloadFactor); // mL

  // Cardiac Output (L/min)
  const cardiacOutput = Number(((hr * strokeVolume) / 1000).toFixed(2));

  // Blood pressure (Systolic / Diastolic)
  const map = Math.round(cardiacOutput * 18.2 * res); // Mean Arterial Pressure
  const pulsePressure = Math.round(strokeVolume * 0.54 * (0.85 + 0.25 * res));
  const systolic = Math.min(225, Math.max(65, Math.round(map + pulsePressure * 0.62)));
  const diastolic = Math.min(140, Math.max(40, Math.round(map - pulsePressure * 0.38)));

  // SpO2 (%)
  const extremeTachyPenalty = hr > 155 ? (hr - 155) * 0.12 : 0;
  const spo2 = Math.min(100, Math.max(60, Math.round(o2In - extremeTachyPenalty)));

  const hrStatus = hr < 50 || hr > 130 ? 'warning' : hr > 155 ? 'critical' : 'normal';
  const coStatus = cardiacOutput < 3.4 ? 'critical' : cardiacOutput < 4.2 || cardiacOutput > 10 ? 'warning' : 'optimal';
  const spo2Status = spo2 < 88 ? 'critical' : spo2 < 94 ? 'warning' : 'optimal';
  const bpStatus = systolic >= 145 || diastolic >= 95 || systolic < 85 ? 'critical' : systolic >= 130 ? 'warning' : 'normal';

  const isHi = lang === 'hi';

  return {
    derived: {
      hr,
      res,
      o2In,
      cycleSec,
      strokeVolume,
      cardiacOutput,
      systolic,
      diastolic,
      map,
      spo2,
    },
    telemetry: [
      {
        id: 'hr',
        label: isHi ? 'हृदय गति (Heart Rate)' : 'Heart Rate',
        value: `${hr}`,
        unit: 'BPM',
        status: hrStatus,
        accent: 'coral',
      },
      {
        id: 'co',
        label: isHi ? 'कार्डियक आउटपुट' : 'Cardiac Output',
        value: cardiacOutput.toFixed(2),
        unit: 'L/min',
        status: coStatus,
        accent: 'cyan',
      },
      {
        id: 'spo2',
        label: isHi ? 'ऑक्सीजन संतृप्ति (SpO₂)' : 'Oxygen Saturation',
        value: `${spo2}`,
        unit: '%',
        status: spo2Status,
        accent: 'emerald',
      },
      {
        id: 'bp',
        label: isHi ? 'रक्तचाप (BP)' : 'Blood Pressure',
        value: `${systolic}/${diastolic}`,
        unit: 'mmHg',
        status: bpStatus,
        accent: 'amber',
      },
    ],
  };
}

export function computeNeuronModel(params, lang = 'en') {
  const stimulus = Number(params.stimulus ?? 40); // 0 to 100 mV
  const myelination = Number(params.myelination ?? 80); // 0 to 100%
  const extraNa = Number(params.extracellularNa ?? 145); // 60 to 200 mM

  // Resting = -70mV, Threshold = -55mV (requires >= 15 mV depolarization)
  const restingPotential = -70;
  const threshold = -55;
  const firesAP = stimulus >= 15;

  // Nernst equilibrium potential for Na+ (intracellular ~15 mM)
  const eNa = 61.5 * Math.log10(Math.max(20, extraNa) / 15);
  // Peak membrane potential during spike
  const peakPotential = firesAP
    ? Math.round(Math.min(52, Math.max(-10, eNa * 0.62 - 3)))
    : Math.round(restingPotential + stimulus * 0.85);

  // Conduction velocity (m/s): unmyelinated ~1.5 m/s, fully myelinated ~120 m/s
  const conductionVelocity = Number(
    (1.5 + 118.5 * Math.pow(myelination / 100, 1.35)).toFixed(1)
  );

  // Firing frequency (Hz) when above threshold
  const firingFreq = firesAP
    ? Math.round(8 + ((stimulus - 15) / 85) * 92)
    : 0;

  // Synaptic neurotransmitter release (%)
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

export function computeOsmosisModel(params, lang = 'en') {
  const externalSalt = Number(params.externalSalt ?? 0.9); // 0.0 to 2.0 % NaCl
  const permeability = Number(params.permeability ?? 65); // 10 to 100%
  const temp = Number(params.temperature ?? 37); // 5 to 45 C

  // Internal RBC physiological saline = 0.9% NaCl (~300 mOsm/L)
  const internalSalt = 0.9;
  const osmolarityExt = Math.round((externalSalt / 0.9) * 300); // mOsm/L
  const gradient = internalSalt - externalSalt; // + => water enters cell

  // Thermal kinetic multiplier
  const thermalFactor = 0.55 + (temp / 37) * 0.45;
  // Net water flux (arbitrary physiological units: + inward, - outward)
  const waterFlux = Number((gradient * (permeability / 100) * thermalFactor * 12).toFixed(2));

  // Equilibrium cell volume (%)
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
        status: lysisRisk || crenation ? 'critical' : cellVolume >= 90 && cellVolume <= 110 ? 'optimal' : 'warning',
        accent: 'cyan',
      },
      {
        id: 'flux',
        label: isHi ? 'शुद्ध जल प्रवाह (Water Flux)' : 'Net Water Flux',
        value: `${waterFlux > 0 ? '+' : ''}${waterFlux.toFixed(1)}`,
        unit: waterFlux > 0.2 ? (isHi ? 'अंदर की ओर' : 'Inward') : waterFlux < -0.2 ? (isHi ? 'बाहर की ओर' : 'Outward') : (isHi ? 'संतुलित' : 'Equil.'),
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

export function computeAlveoliModel(params, lang = 'en') {
  const breathingRate = Number(params.breathingRate ?? 14); // 6 to 40 breaths/min
  const surfaceArea = Number(params.surfaceArea ?? 95); // 20 to 100 %
  const inspiredO2 = Number(params.inspiredO2 ?? 21); // 10 to 100 %

  const tidalVolume = 0.5; // L
  const deadSpace = 0.15; // L
  const minuteVentilation = Number((breathingRate * tidalVolume).toFixed(1));
  const alveolarVentilation = Math.max(1.2, breathingRate * (tidalVolume - deadSpace));

  // Alveolar Gas Equation (simplified): PAO2 = FiO2 * (760 - 47) - PaCO2 / 0.8
  // Arterial PaCO2 inversely scales with alveolar ventilation and surface area
  const effectiveVent = alveolarVentilation * (0.35 + 0.65 * (surfaceArea / 100));
  const paCO2 = Math.min(85, Math.max(18, Math.round((4.9 / effectiveVent) * 40)));

  const pIO2 = (inspiredO2 / 100) * 713;
  const pAO2 = Math.max(30, Math.round(pIO2 - paCO2 / 0.8));

  // Diffusion barrier efficiency depends on surfaceArea
  const diffusionEfficiency = 0.35 + 0.65 * (surfaceArea / 100);
  const paO2 = Math.max(25, Math.round(pAO2 * diffusionEfficiency - (1 - surfaceArea / 100) * 18));

  // Hill equation for Hemoglobin SpO2 (%)
  const n = 2.7;
  const p50 = 26.8;
  const spo2 = Math.min(
    100,
    Math.max(40, Math.round((Math.pow(paO2, n) / (Math.pow(paO2, n) + Math.pow(p50, n))) * 100))
  );

  const isHi = lang === 'hi';

  return {
    derived: {
      breathingRate,
      surfaceArea,
      inspiredO2,
      minuteVentilation,
      paO2,
      pAO2,
      paCO2,
      spo2,
      diffusionEfficiency,
    },
    telemetry: [
      {
        id: 'vent',
        label: isHi ? 'मिनट वेंटिलेशन' : 'Minute Ventilation',
        value: minuteVentilation.toFixed(1),
        unit: 'L/min',
        status: minuteVentilation < 4 || minuteVentilation > 14 ? 'warning' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'pao2',
        label: isHi ? 'धमनी O₂ दाब (PaO₂)' : 'Arterial PaO₂',
        value: `${paO2}`,
        unit: 'mmHg',
        status: paO2 < 60 ? 'critical' : paO2 < 80 ? 'warning' : 'optimal',
        accent: 'emerald',
      },
      {
        id: 'paco2',
        label: isHi ? 'धमनी CO₂ दाब (PaCO₂)' : 'Arterial PaCO₂',
        value: `${paCO2}`,
        unit: 'mmHg',
        status: paCO2 > 50 || paCO2 < 28 ? 'critical' : paCO2 > 45 || paCO2 < 35 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'spo2',
        label: isHi ? 'रक्त SpO₂ स्तर' : 'Hemoglobin SpO₂',
        value: `${spo2}`,
        unit: '%',
        status: spo2 < 88 ? 'critical' : spo2 < 94 ? 'warning' : 'optimal',
        accent: 'coral',
      },
    ],
  };
}

export function computeEnzymeModel(params, lang = 'en') {
  const substrate = Number(params.substrate ?? 40); // 0 to 100 mM
  const temp = Number(params.temperature ?? 37); // 10 to 70 °C
  const inhibitor = Number(params.inhibitor ?? 10); // 0 to 100 mM

  const km = 20; // mM
  const ki = 25; // mM
  const kmApp = Number((km * (1 + inhibitor / ki)).toFixed(1));

  // Temperature kinetics: Q10 boost up to ~40°C, sharp denaturation drop above 45°C
  const kineticBoost = Math.pow(1.75, (Math.min(temp, 45) - 37) / 10);
  // Sigmoidal denaturation factor above 44°C
  const denaturationLoss = temp <= 43 ? 0 : 1 / (1 + Math.exp(-(temp - 52) / 2.6));
  const activeEnzymePct = Math.round((1 - denaturationLoss) * 100);

  const vMaxAtTemp = 100 * kineticBoost * (1 - denaturationLoss);
  const reactionRate = Number(
    ((vMaxAtTemp * substrate) / (kmApp + substrate + 1e-6)).toFixed(1)
  );

  // Active site occupancy breakdown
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

export function computeModuleModel(moduleId, params, lang = 'en') {
  switch (moduleId) {
    case 'heart':
      return computeHeartModel(params, lang);
    case 'neuron':
      return computeNeuronModel(params, lang);
    case 'osmosis':
      return computeOsmosisModel(params, lang);
    case 'alveoli':
      return computeAlveoliModel(params, lang);
    case 'enzyme':
      return computeEnzymeModel(params, lang);
    default:
      return computeHeartModel(params, lang);
  }
}
