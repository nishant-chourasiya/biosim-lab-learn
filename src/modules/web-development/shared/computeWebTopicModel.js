const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const read = (params, key, fallback) => Number(params[key] ?? fallback);

function calculate(id, params, language) {
  const isHindi = language === 'hi';
  if (id === 'html-playground') {
    const landmarks = clamp(read(params, 'landmarks', 5), 1, 8);
    const nestingDepth = clamp(read(params, 'nestingDepth', 4), 1, 12);
    const accessibility = clamp(read(params, 'accessibility', 75), 0, 100);
    const outlineScore = clamp(accessibility + landmarks * 2 - nestingDepth * 3, 0, 100);
    return {
      metrics: [landmarks, nestingDepth, accessibility, outlineScore],
      values: [`${landmarks} ${isHindi ? 'landmarks' : 'landmarks'}`, `${nestingDepth} ${isHindi ? 'स्तर' : 'levels'}`, `${accessibility}% ${isHindi ? 'coverage' : 'coverage'}`, `${outlineScore.toFixed(0)}% ${isHindi ? 'outline score' : 'outline score'}`],
      direction: outlineScore >= 70
        ? isHindi ? 'Semantic outline नेविगेट करना आसान है' : 'Semantic outline is easy to navigate'
        : isHindi ? 'Landmarks और heading क्रम की समीक्षा करें' : 'Review landmarks and heading order',
      stages: ['Landmarks', 'DOM nesting', 'Accessibility checks'],
    };
  }
  if (id === 'css-sandbox') {
    const layoutMode = Math.round(clamp(read(params, 'layoutMode', 1), 0, 2));
    const spacing = clamp(read(params, 'spacing', 24), 0, 64);
    const viewportWidth = clamp(read(params, 'viewportWidth', 960), 320, 1440);
    const columns = layoutMode === 0 ? Math.max(1, Math.floor((viewportWidth + spacing) / 220)) : Math.max(1, Math.floor((viewportWidth + spacing) / 260));
    const overflowRisk = clamp((spacing * 1.4 + (layoutMode === 1 ? 18 : 0) - viewportWidth / 18), 0, 100);
    return {
      metrics: [layoutMode, spacing, viewportWidth, overflowRisk],
      values: [['Flexbox', 'Grid', 'Responsive'][layoutMode], `${spacing} px gap`, `${viewportWidth} px viewport`, `${overflowRisk.toFixed(0)}% overflow risk`],
      direction: overflowRisk > 45
        ? isHindi ? 'Wrapping और min-width constraints जाँचें' : 'Check wrapping and min-width constraints'
        : isHindi ? `वर्तमान viewport में ${columns} columns फिट हैं` : `${columns} columns fit the current viewport`,
      columns,
      layoutMode,
      stages: ['Display mode', 'Box spacing', 'Viewport fit'],
    };
  }
  if (id === 'javascript-practice') {
    const asyncTasks = clamp(read(params, 'asyncTasks', 5), 1, 12);
    const closureDepth = clamp(read(params, 'closureDepth', 3), 0, 10);
    const eventHandlers = clamp(read(params, 'eventHandlers', 6), 1, 20);
    const queuePressure = clamp(asyncTasks * 5 + eventHandlers * 1.5, 0, 100);
    return {
      metrics: [asyncTasks, closureDepth, eventHandlers, queuePressure],
      values: [`${asyncTasks} queued tasks`, `${closureDepth} scope levels`, `${eventHandlers} handlers`, `${queuePressure.toFixed(0)}% queue pressure`],
      direction: asyncTasks > 7
        ? isHindi ? 'अगले timer task से पहले microtasks चलाएँ' : 'Drain microtasks before the next timer task'
        : isHindi ? 'पहले synchronous stack पूरा होता है' : 'Synchronous stack completes first',
      stages: ['Call stack', 'Microtask queue', 'Timer / event tasks'],
    };
  }
  if (id === 'react-component-builder') {
    const componentCount = clamp(read(params, 'componentCount', 10), 1, 30);
    const stateUpdates = clamp(read(params, 'stateUpdates', 8), 0, 30);
    const memoization = clamp(read(params, 'memoization', 50), 0, 100);
    const renders = Math.max(1, stateUpdates * (1 - memoization / 125));
    const renderCost = renders * componentCount * 0.18;
    return {
      metrics: [componentCount, stateUpdates, memoization, renderCost],
      values: [`${componentCount} components`, `${stateUpdates} updates`, `${memoization}% stable props`, `${renderCost.toFixed(1)} render units`],
      direction: renderCost > 30
        ? isHindi ? 'State स्थानीय करें या व्यापक updates profile करें' : 'Localize state or profile broad updates'
        : isHindi ? 'Render work सीमित है' : 'Render work is contained',
      stages: ['Props flow', 'State update', 'Render affected tree'],
    };
  }
  if (id === 'api-integration-lab') {
    const requestRate = clamp(read(params, 'requestRate', 240), 1, 1000);
    const payloadSize = clamp(read(params, 'payloadSize', 80), 1, 500);
    const latency = clamp(read(params, 'latency', 180), 10, 1000);
    const throughput = requestRate * payloadSize / 1000;
    const retryPressure = clamp((latency / 12) + (requestRate / 35), 0, 100);
    return {
      metrics: [requestRate, payloadSize, latency, retryPressure],
      values: [`${requestRate} req/s`, `${payloadSize} KB payload`, `${latency} ms latency`, `${retryPressure.toFixed(0)}% retry pressure`],
      direction: latency > 600
        ? isHindi ? 'Deadline रखें और retries सीमित करें' : 'Set a deadline and cap retries'
        : isHindi ? 'Status और response body validate करें' : 'Validate status and response body',
      throughput,
      stages: ['Client request', 'Gateway / service', 'Response and retry policy'],
    };
  }
  if (id === 'authentication-simulator') {
    const tokenTTL = clamp(read(params, 'tokenTTL', 30), 1, 240);
    const refreshRotation = clamp(read(params, 'refreshRotation', 80), 0, 100);
    const accessControl = clamp(read(params, 'accessControl', 75), 0, 100);
    const exposure = clamp(tokenTTL / 2.4 + (100 - refreshRotation) * 0.35, 0, 100);
    return {
      metrics: [tokenTTL, refreshRotation, accessControl, exposure],
      values: [`${tokenTTL} min token`, `${refreshRotation}% rotation`, `${accessControl}% access checks`, `${exposure.toFixed(0)}% exposure risk`],
      direction: accessControl < 50
        ? isHindi ? 'Authorization boundary की समीक्षा करें' : 'Authorization boundary needs review'
        : isHindi ? 'पहचान सत्यापित करें, फिर हर action authorize करें' : 'Verify identity, then authorize each action',
      stages: ['Authenticate', 'Issue / rotate token', 'Authorize resource'],
    };
  }
  if (id === 'mern-stack-project-lab') {
    const clientLoad = clamp(read(params, 'clientLoad', 45), 1, 100);
    const apiThroughput = clamp(read(params, 'apiThroughput', 1200), 50, 3000);
    const dbReadWrite = clamp(read(params, 'dbReadWrite', 70), 0, 100);
    const demand = clientLoad * 32;
    const apiUtilization = demand / apiThroughput * 100;
    const dbPressure = clamp((100 - dbReadWrite) * 0.5 + demand / 25, 0, 100);
    return {
      metrics: [clientLoad, apiUtilization, dbReadWrite, dbPressure],
      values: [`${clientLoad}% client load`, `${apiUtilization.toFixed(0)}% API utilization`, `${dbReadWrite}% reads`, `${dbPressure.toFixed(0)}% DB pressure`],
      direction: apiUtilization > 85
        ? isHindi ? 'Express/API tier saturated है' : 'Express/API tier is saturated'
        : dbPressure > 70
          ? isHindi ? 'Database writes और indexes देखें' : 'Inspect database writes and indexes'
          : isHindi ? 'सभी tiers में request trace करें' : 'Trace the request across all tiers',
      stages: ['React client', 'Express / Node API', 'MongoDB query'],
    };
  }
  if (id === 'docker-deployment-lab') {
    const buildLayers = clamp(read(params, 'buildLayers', 12), 1, 30);
    const cacheReuse = clamp(read(params, 'cacheReuse', 70), 0, 100);
    const replicas = clamp(read(params, 'replicas', 4), 1, 20);
    const rebuildWork = buildLayers * (1 - cacheReuse / 100);
    const capacity = replicas * 100;
    return {
      metrics: [buildLayers, cacheReuse, replicas, rebuildWork],
      values: [`${buildLayers} image layers`, `${cacheReuse}% cache reuse`, `${replicas} replicas`, `${rebuildWork.toFixed(1)} rebuild units`],
      direction: cacheReuse < 35
        ? isHindi ? 'Cache reuse सुधारने के लिए stable layers का क्रम बदलें' : 'Reorder stable layers to improve cache reuse'
        : isHindi ? `${capacity}% सापेक्ष replica capacity` : `${capacity}% relative replica capacity`,
      capacity,
      stages: ['Build layers', 'Cache / image', 'Container replicas'],
    };
  }
  if (id === 'cicd-pipeline-simulator') {
    const commitFrequency = clamp(read(params, 'commitFrequency', 20), 1, 100);
    const stageDuration = clamp(read(params, 'stageDuration', 18), 1, 60);
    const rolloutSafety = clamp(read(params, 'rolloutSafety', 80), 0, 100);
    const pipelineLoad = commitFrequency * stageDuration / 20;
    const risk = clamp((100 - rolloutSafety) * 0.6 + pipelineLoad * 0.35, 0, 100);
    return {
      metrics: [commitFrequency, stageDuration, rolloutSafety, risk],
      values: [`${commitFrequency} commits/day`, `${stageDuration} min stage`, `${rolloutSafety}% rollout safety`, `${risk.toFixed(0)}% release risk`],
      direction: rolloutSafety < 40
        ? isHindi ? 'Canary के लिए health gates और rollback criteria चाहिए' : 'Canary needs health gates and rollback criteria'
        : isHindi ? 'Observable checks सफल होने पर ही promote करें' : 'Promote only after observable checks pass',
      stages: ['Commit / tests', 'Build artifact', 'Canary / rollout'],
    };
  }
  if (id === 'rest-vs-websockets-lab') {
    const updateFrequency = clamp(read(params, 'updateFrequency', 5), 1, 30);
    const activeClients = clamp(read(params, 'activeClients', 100), 1, 1000);
    const payloadKB = clamp(read(params, 'payloadKB', 12), 1, 256);
    const pollingRequests = updateFrequency * activeClients;
    const pollingWait = 500 / updateFrequency;
    const socketLatency = 45 + payloadKB * 0.35;
    const pollingTraffic = pollingRequests * payloadKB / 1024;
    const socketTraffic = updateFrequency * activeClients * payloadKB / 1024;
    const overhead = pollingTraffic + activeClients * 0.004;
    return {
      metrics: [pollingRequests, activeClients, pollingWait, overhead],
      values: [
        `${pollingRequests.toLocaleString()} req/s polling`,
        `${activeClients.toLocaleString()} open clients`,
        `${pollingWait.toFixed(0)} ms avg poll wait`,
        `${socketLatency.toFixed(0)} ms push estimate · ${socketTraffic.toFixed(1)} MB/s`,
      ],
      direction: overhead > 250
        ? isHindi ? 'Polling request overhead अधिक है; connection capacity भी जाँचें' : 'Polling overhead is high; also check connection capacity'
        : isHindi ? 'Update आवश्यकता के अनुसार protocol चुनें' : 'Choose the protocol to match update needs',
      pollingRequests,
      pollingWait,
      socketLatency,
      pollingTraffic,
      socketTraffic,
      stages: ['Client update need', 'HTTP polling / socket', 'Service fan-out'],
    };
  }
  if (id === 'web-security-cors-csrf') {
    const originPolicy = Math.round(clamp(read(params, 'originPolicy', 1), 0, 2));
    const csrfChecks = clamp(read(params, 'csrfChecks', 85), 0, 100);
    const requestBurst = clamp(read(params, 'requestBurst', 60), 1, 200);
    const csrfRisk = 100 - csrfChecks;
    const rateLimitCapacity = 80;
    const excessRequests = Math.max(0, requestBurst - rateLimitCapacity);
    const policyLabels = isHindi
      ? ['Wildcard policy', 'Allowlist', 'केवल same-origin']
      : ['Wildcard policy', 'Allowlist', 'Same-origin only'];
    const outcome = originPolicy === 0
      ? isHindi ? 'समीक्षा: wildcard बहुत व्यापक है' : 'Review: wildcard is broad'
      : isHindi ? 'स्पष्ट origin policy' : 'Explicit origin policy';
    const risk = clamp(csrfRisk * 0.65 + excessRequests * 0.45 + (originPolicy === 0 ? 20 : 0), 0, 100);
    return {
      metrics: [originPolicy, csrfChecks, requestBurst, risk],
      values: [
        policyLabels[originPolicy],
        `${csrfChecks}% request-intent checks`,
        `${requestBurst} req/s · ${excessRequests} above modeled limit`,
        `${risk.toFixed(0)}% control review score`,
      ],
      direction: risk > 55
        ? isHindi ? 'CSRF coverage, origin scope और burst response की समीक्षा करें' : 'Review CSRF coverage, origin scope, and burst handling'
        : isHindi ? 'अलग-अलग सुरक्षा controls सक्रिय हैं' : 'Distinct defensive controls are in place',
      originPolicy,
      csrfChecks,
      csrfRisk,
      requestBurst,
      rateLimitCapacity,
      excessRequests,
      risk,
      policyLabels,
      stages: ['Origin response policy', 'Request intent check', 'Rate-limit decision'],
    };
  }

  if (id !== 'system-design-playground') {
    throw new Error(`Unknown Web Development module: ${id}`);
  }

  const qps = clamp(read(params, 'qps', 18000), 100, 100000);
  const readRatio = clamp(read(params, 'readRatio', 80), 0, 100);
  const resilience = clamp(read(params, 'resilience', 70), 0, 100);
  const effectiveLoad = qps * (1 - resilience / 150);
  const bottleneck = clamp(effectiveLoad / 1200 + (100 - readRatio) * 0.25, 0, 100);
  return {
    metrics: [qps, readRatio, resilience, bottleneck],
    values: [`${qps.toLocaleString()} QPS`, `${readRatio}% reads`, `${resilience}% resilience`, `${bottleneck.toFixed(0)}% bottleneck pressure`],
    direction: bottleneck > 75
      ? isHindi ? 'Saturated service या queue age देखें' : 'Inspect saturated service or queue age'
      : isHindi ? 'Cache, queue और replica trade-offs trace करें' : 'Trace cache, queue, and replica trade-offs',
    effectiveLoad,
    stages: ['Client / edge', 'Services / queue', 'Cache / replicas / data'],
  };
}

export function computeWebTopicModel(id, params = {}, language = 'en') {
  const result = calculate(id, params, language);
  const labels = language === 'hi'
    ? ['मुख्य संकेतक', 'इनपुट स्थिति', 'प्रणाली स्थिति', 'परिणाम']
    : ['Primary readout', 'Input state', 'System condition', 'Outcome'];
  return {
    derived: {
      ...result,
      currentValue: result.values[0],
      progress: clamp(result.metrics[result.metrics.length - 1], 0, 100),
    },
    telemetry: result.values.map((value, index) => ({
      id: `${id}-metric-${index}`,
      label: labels[index],
      value,
      unit: '',
      status: index === 3 && result.metrics[3] > 80 ? 'warning' : 'normal',
      accent: ['cyan', 'emerald', 'amber', 'violet'][index],
    })),
  };
}
