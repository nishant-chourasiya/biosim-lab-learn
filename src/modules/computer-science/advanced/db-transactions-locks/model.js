const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const concurrentSessions = clamp(Number(params.concurrentSessions ?? 50), 1, 200);
  const lockHoldMs = clamp(Number(params.lockHoldMs ?? 200), 20, 1000);
  const contention = clamp(Number(params.contention ?? 35), 0, 100);
  const contentionFraction = contention / 100;
  const lockCapacity = 1000 / lockHoldMs;
  const throughput = lockCapacity * (1 - 0.75 * contentionFraction);
  const queueLength = Math.max(0, concurrentSessions * contentionFraction);
  const averageWait = lockHoldMs * contentionFraction * Math.min(concurrentSessions / 10, 4) * 0.5;
  const deadlockRisk = clamp(
    contentionFraction * contentionFraction * (concurrentSessions / 100) * 40,
    0,
    95
  );
  const isHindi = language === 'hi';

  return {
    derived: {
      concurrentSessions,
      lockHoldMs,
      contention,
      contentionFraction,
      lockCapacity,
      throughput,
      queueLength,
      averageWait,
      deadlockRisk,
      activeSessions: Math.max(1, concurrentSessions - Math.round(queueLength)),
    },
    telemetry: [
      {
        id: 'throughput',
        label: isHindi ? 'अनुमानित throughput' : 'Estimated throughput',
        value: throughput.toFixed(1),
        unit: 'tx/s',
        status: throughput < 2 ? 'warning' : 'normal',
        accent: 'emerald',
      },
      {
        id: 'wait',
        label: isHindi ? 'औसत lock wait' : 'Average lock wait',
        value: averageWait.toFixed(0),
        unit: 'ms',
        status: averageWait > 500 ? 'critical' : averageWait > 150 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'queue',
        label: isHindi ? 'प्रतीक्षा queue' : 'Waiting queue',
        value: queueLength.toFixed(0),
        unit: 'sessions',
        status: queueLength > 50 ? 'critical' : queueLength > 15 ? 'warning' : 'normal',
        accent: 'cyan',
      },
      {
        id: 'deadlock',
        label: isHindi ? 'Deadlock जोखिम' : 'Deadlock risk',
        value: deadlockRisk.toFixed(1),
        unit: '%',
        status: deadlockRisk > 35 ? 'critical' : deadlockRisk > 12 ? 'warning' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
