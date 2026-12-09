const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function computeModel(params = {}, language = 'en') {
  const threadCount = clamp(Math.round(Number(params.threadCount ?? 4)), 2, 8);
  const lockOrder = clamp(Math.round(Number(params.lockOrder ?? 0)), 0, 2);
  const timeoutMode = clamp(Math.round(Number(params.timeoutMode ?? 0)), 0, 2);
  const deadlockRisk = lockOrder === 0 && timeoutMode === 0;
  const blockedThreads = deadlockRisk ? Math.max(2, Math.ceil(threadCount * 0.65)) : timeoutMode === 1 ? Math.max(1, Math.floor(threadCount * 0.2)) : 0;
  const progress = threadCount - blockedThreads;
  const isHindi = language === 'hi';
  const orderLabels = isHindi ? ['असंगत क्रम', 'Global क्रम', 'एक lock'] : ['Inconsistent order', 'Global order', 'Single lock'];
  const modeLabels = isHindi ? ['नहीं', 'Timeout', 'रोकथाम'] : ['None', 'Timeout', 'Prevention'];

  return {
    derived: {
      threadCount,
      lockOrder,
      timeoutMode,
      deadlockRisk,
      blockedThreads,
      progress,
      currentValue: deadlockRisk ? (isHindi ? 'चक्र संभव' : 'Cycle possible') : (isHindi ? 'प्रगति सुरक्षित' : 'Progress enabled'),
      direction: deadlockRisk
        ? isHindi ? 'Threads circular wait में फँस सकते हैं' : 'Threads may form a circular wait'
        : isHindi ? 'नीति प्रतीक्षा को सीमित करती है' : 'Policy bounds or prevents waiting',
      orderLabel: orderLabels[lockOrder],
      modeLabel: modeLabels[timeoutMode],
      progressPercent: (progress / threadCount) * 100,
    },
    telemetry: [
      { id: 'threads', label: isHindi ? 'प्रतिस्पर्धी threads' : 'Competing threads', value: `${threadCount}`, unit: '', status: 'normal', accent: 'cyan' },
      { id: 'blocked', label: isHindi ? 'अवरुद्ध threads (अनुमान)' : 'Blocked threads (model)', value: `${blockedThreads}`, unit: '', status: deadlockRisk ? 'warning' : 'normal', accent: 'rose' },
      { id: 'progress', label: isHindi ? 'प्रगति कर रहे threads' : 'Threads progressing', value: `${progress}`, unit: '', status: progress > 0 ? 'optimal' : 'warning', accent: 'emerald' },
      { id: 'policy', label: isHindi ? 'वर्तमान नीति' : 'Active policy', value: `${orderLabels[lockOrder]} · ${modeLabels[timeoutMode]}`, unit: '', status: deadlockRisk ? 'warning' : 'normal', accent: 'violet' },
    ],
  };
}
