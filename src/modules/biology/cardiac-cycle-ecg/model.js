export function computeModel(params, lang = 'en') {
  const hr = Number(params.heartRate ?? 72);
  const res = Number(params.resistance ?? 1.0);
  const o2In = Number(params.oxygenIntake ?? 98);

  const cycleSec = 60 / hr;
  const fillingPenalty = hr > 125 ? Math.max(0.55, 1 - (hr - 125) / 180) : 1;
  const afterloadFactor = Math.max(0.62, 1 - 0.18 * (res - 1.0));
  const strokeVolume = Math.round(74 * fillingPenalty * afterloadFactor);
  const cardiacOutput = Number(((hr * strokeVolume) / 1000).toFixed(2));

  const map = Math.round(cardiacOutput * 18.2 * res);
  const pulsePressure = Math.round(strokeVolume * 0.54 * (0.85 + 0.25 * res));
  const systolic = Math.min(225, Math.max(65, Math.round(map + pulsePressure * 0.62)));
  const diastolic = Math.min(140, Math.max(40, Math.round(map - pulsePressure * 0.38)));

  const extremeTachyPenalty = hr > 155 ? (hr - 155) * 0.12 : 0;
  const spo2 = Math.min(100, Math.max(60, Math.round(o2In - extremeTachyPenalty)));

  const hrStatus = hr < 50 || hr > 130 ? 'warning' : hr > 155 ? 'critical' : 'normal';
  const coStatus =
    cardiacOutput < 3.4 ? 'critical' : cardiacOutput < 4.2 || cardiacOutput > 10 ? 'warning' : 'optimal';
  const spo2Status = spo2 < 88 ? 'critical' : spo2 < 94 ? 'warning' : 'optimal';
  const bpStatus =
    systolic >= 145 || diastolic >= 95 || systolic < 85
      ? 'critical'
      : systolic >= 130
      ? 'warning'
      : 'normal';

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
