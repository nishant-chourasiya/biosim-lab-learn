const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const incomingTraffic = Number(params.incomingTraffic ?? 800);
  const cacheHitRatio = clamp(Number(params.cacheHitRatio ?? 70), 0, 100);
  const backendCapacity = Math.max(1, Number(params.backendCapacity ?? 1000));
  const hits = incomingTraffic * (cacheHitRatio / 100);
  const misses = incomingTraffic - hits;
  const utilization = misses / backendCapacity;
  const overload = Math.max(0, utilization - 0.75);
  const originLatency = 18 + utilization * 22 + overload * overload * 120;
  const averageLatency =
    (cacheHitRatio / 100) * 4 + (1 - cacheHitRatio / 100) * originLatency;
  const servedRequests = Math.min(
    incomingTraffic,
    backendCapacity / (1 + Math.max(0, utilization - 1) * 0.5) + hits
  );
  const isHindi = language === 'hi';

  return {
    derived: {
      incomingTraffic,
      cacheHitRatio,
      backendCapacity,
      hits,
      misses,
      utilization,
      originLatency,
      averageLatency,
      servedRequests,
    },
    telemetry: [
      {
        id: 'hit-rate',
        label: isHindi ? 'कैश हिट अनुपात' : 'Cache hit ratio',
        value: cacheHitRatio.toFixed(0),
        unit: '%',
        status: cacheHitRatio >= 80 ? 'optimal' : cacheHitRatio >= 50 ? 'normal' : 'warning',
        accent: 'emerald',
      },
      {
        id: 'origin-load',
        label: isHindi ? 'Origin अनुरोध' : 'Origin requests',
        value: misses.toFixed(0),
        unit: 'req/s',
        status: utilization > 1 ? 'critical' : utilization > 0.8 ? 'warning' : 'normal',
        accent: 'amber',
      },
      {
        id: 'latency',
        label: isHindi ? 'अनुमानित latency' : 'Estimated latency',
        value: averageLatency.toFixed(1),
        unit: 'ms',
        status: averageLatency > 80 ? 'critical' : averageLatency > 35 ? 'warning' : 'optimal',
        accent: 'cyan',
      },
      {
        id: 'backend',
        label: isHindi ? 'Backend उपयोग' : 'Backend utilization',
        value: (utilization * 100).toFixed(0),
        unit: '%',
        status: utilization > 1 ? 'critical' : utilization > 0.8 ? 'warning' : 'normal',
        accent: 'coral',
      },
    ],
  };
}
