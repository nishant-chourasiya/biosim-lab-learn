import { useEffect, useRef } from 'react';

function drawPanel(ctx, x, y, width, height, title) {
  ctx.fillStyle = '#060B16';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 16, y + 24);
}

function drawAxes(ctx, x, y, width, height) {
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.42)';
  ctx.lineWidth = 1;
  for (let index = 0; index <= 4; index += 1) {
    const py = y + (height * index) / 4;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + width, py);
    ctx.stroke();
  }
}

function drawBar(ctx, x, y, width, height, fraction, color, label, value) {
  const barWidth = Math.max(4, width * Math.max(0, Math.min(1, fraction)));
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 5);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, barWidth, height, 5);
  ctx.fill();
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(label, x, y - 7);
  ctx.textAlign = 'right';
  ctx.fillText(value, x + width, y - 7);
}

function drawCaching(ctx, derived, x, y, width, height, isHindi) {
  drawPanel(ctx, x, y, width, height, isHindi ? 'अनुरोध प्रवाह और origin load' : 'Request flow & origin load');
  const innerX = x + 22;
  const innerWidth = width - 44;
  const maxTraffic = Math.max(1, derived.incomingTraffic, derived.backendCapacity);
  const barHeight = Math.min(20, Math.max(13, height * 0.075));
  const gap = Math.min(42, Math.max(29, height * 0.15));
  drawBar(ctx, innerX, y + 70, innerWidth, barHeight, derived.incomingTraffic / maxTraffic, '#38BDF8', isHindi ? 'आने वाले अनुरोध' : 'Incoming requests', `${derived.incomingTraffic.toFixed(0)}/s`);
  drawBar(ctx, innerX, y + 70 + gap, innerWidth, barHeight, derived.misses / maxTraffic, '#F97316', isHindi ? 'Origin तक cache miss' : 'Cache misses to origin', `${derived.misses.toFixed(0)}/s`);
  drawBar(ctx, innerX, y + 70 + gap * 2, innerWidth, barHeight, derived.backendCapacity / maxTraffic, '#34D399', isHindi ? 'Backend क्षमता' : 'Backend capacity', `${derived.backendCapacity.toFixed(0)}/s`);
  const flowY = y + height - 33;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(innerX, flowY);
  ctx.lineTo(x + width - 22, flowY);
  ctx.stroke();
  ctx.fillStyle = '#22D3EE';
  ctx.beginPath();
  ctx.arc(innerX + innerWidth * (derived.cacheHitRatio / 100), flowY, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isHindi ? `औसत latency ${derived.averageLatency.toFixed(1)} ms` : `Average latency ${derived.averageLatency.toFixed(1)} ms`, innerX, flowY + 18);
}

function drawIndex(ctx, derived, x, y, width, height, isHindi) {
  drawPanel(ctx, x, y, width, height, isHindi ? 'Full scan बनाम indexed lookup' : 'Full scan vs indexed lookup');
  const innerX = x + 22;
  const innerWidth = width - 44;
  const maxCost = Math.max(1, derived.scanLatency, derived.indexedLatency);
  const gap = Math.min(56, Math.max(40, height * 0.18));
  drawBar(ctx, innerX, y + 82, innerWidth, 20, derived.scanLatency / maxCost, '#F59E0B', isHindi ? 'टेबल स्कैन' : 'Table scan', `${derived.scanLatency.toFixed(1)} ms`);
  drawBar(ctx, innerX, y + 82 + gap, innerWidth, 20, derived.indexedLatency / maxCost, '#A78BFA', isHindi ? 'इंडेक्स lookup' : 'Indexed lookup', `${derived.indexedLatency.toFixed(1)} ms`);
  drawBar(ctx, innerX, y + 82 + gap * 2, innerWidth, 16, derived.writeOverhead / 100, '#FB7185', isHindi ? 'Write overhead' : 'Write overhead', `${derived.writeOverhead.toFixed(0)}%`);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isHindi ? `B-tree अनुमानित गहराई: ${derived.treeDepth}` : `Estimated B-tree depth: ${derived.treeDepth}`, innerX, y + height - 18);
}

function drawTransactions(ctx, derived, x, y, width, height, isHindi) {
  drawPanel(ctx, x, y, width, height, isHindi ? 'लॉक queue और throughput' : 'Lock queue & throughput');
  const innerX = x + 26;
  const plotY = y + 56;
  const plotWidth = width - 50;
  const plotHeight = Math.max(52, height * 0.43);
  drawAxes(ctx, innerX, plotY, plotWidth, plotHeight);
  ctx.beginPath();
  for (let index = 0; index <= 40; index += 1) {
    const contention = index / 40;
    const rate = (1000 / derived.lockHoldMs) * (1 - 0.75 * contention);
    const px = innerX + (index / 40) * plotWidth;
    const py = plotY + plotHeight - (rate / Math.max(1, 1000 / derived.lockHoldMs)) * plotHeight;
    if (index === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isHindi ? 'Throughput घटता है जब contention बढ़ता है →' : 'Throughput falls as contention rises →', innerX, plotY + plotHeight + 18);
  const queueY = plotY + plotHeight + 44;
  const columns = 10;
  const spacing = 5;
  const cellWidth = (plotWidth - spacing * (columns - 1)) / columns;
  for (let index = 0; index < columns; index += 1) {
    const active = index < Math.round(Math.min(columns, derived.queueLength / Math.max(1, derived.concurrentSessions) * columns));
    ctx.fillStyle = active ? '#FB7185' : '#1E293B';
    ctx.beginPath();
    ctx.roundRect(innerX + index * (cellWidth + spacing), queueY, cellWidth, 13, 3);
    ctx.fill();
  }
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'left';
  ctx.fillText(
    isHindi
      ? `प्रतीक्षा ${derived.queueLength.toFixed(0)} sessions · औसत ${derived.averageWait.toFixed(0)} ms`
      : `Waiting ${derived.queueLength.toFixed(0)} sessions · avg ${derived.averageWait.toFixed(0)} ms`,
    innerX,
    queueY + 31
  );
}

function drawOriginHealth(ctx, derived, x, y, width, height, isHindi) {
  drawPanel(ctx, x, y, width, height, isHindi ? 'कैश और backend स्वास्थ्य' : 'Cache & backend health');
  const innerX = x + 20;
  const innerWidth = width - 40;
  const maxLatency = Math.max(50, derived.originLatency * 1.15);
  const plotTop = y + 60;
  const plotHeight = Math.max(55, height * 0.4);
  drawAxes(ctx, innerX, plotTop, innerWidth, plotHeight);
  ctx.beginPath();
  for (let index = 0; index <= 40; index += 1) {
    const hitRatio = index / 40;
    const missRatio = 1 - hitRatio;
    const utilization = derived.incomingTraffic * missRatio / derived.backendCapacity;
    const overload = Math.max(0, utilization - 0.75);
    const latency = missRatio === 0 ? 4 : 4 * hitRatio + (18 + utilization * 22 + overload * overload * 120) * missRatio;
    const px = innerX + (index / 40) * innerWidth;
    const py = plotTop + plotHeight - Math.min(1, latency / maxLatency) * plotHeight;
    if (index === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#22D3EE';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const currentX = innerX + (derived.cacheHitRatio / 100) * innerWidth;
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(currentX, plotTop + plotHeight * (1 - Math.min(1, derived.averageLatency / maxLatency)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isHindi ? 'Hit ratio बढ़ने पर latency सामान्यतः घटती है →' : 'Latency generally falls as hit ratio rises →', innerX, plotTop + plotHeight + 18);
  drawBar(ctx, innerX, y + height - 33, innerWidth, 14, Math.min(1, derived.utilization), derived.utilization > 1 ? '#F97316' : '#34D399', isHindi ? 'Backend utilization' : 'Backend utilization', `${(derived.utilization * 100).toFixed(0)}%`);
}

function drawIndexTradeoff(ctx, derived, x, y, width, height, isHindi) {
  drawPanel(ctx, x, y, width, height, isHindi ? 'Index traversal और workload संतुलन' : 'Index traversal & workload trade-off');
  const centerX = x + width / 2;
  const top = y + 62;
  const levels = Math.max(2, Math.min(4, Math.ceil(derived.treeDepth / 4)));
  for (let level = 0; level < levels; level += 1) {
    const count = 2 ** level;
    const spacing = Math.min(34, (width - 54) / Math.max(1, count));
    for (let node = 0; node < count; node += 1) {
      const nx = centerX + (node - (count - 1) / 2) * spacing;
      const ny = top + level * 37;
      if (level > 0) {
        const parentX = centerX + (Math.floor(node / 2) - (2 ** (level - 1) - 1) / 2) * (spacing * 2);
        ctx.strokeStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(parentX, ny - 27);
        ctx.lineTo(nx, ny - 7);
        ctx.stroke();
      }
      ctx.fillStyle = level === levels - 1 ? (derived.indexCoverage > 50 ? '#8B5CF6' : '#64748B') : '#22D3EE';
      ctx.beginPath();
      ctx.roundRect(nx - 7, ny - 6, 14, 12, 3);
      ctx.fill();
    }
  }
  const footerY = y + height - 26;
  drawBar(ctx, x + 18, footerY - 30, width - 36, 12, derived.readRatio / 100, '#34D399', isHindi ? 'Read workload' : 'Read workload', `${derived.readRatio}%`);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isHindi ? `गहराई ~${derived.treeDepth} · Index कवरेज ${derived.indexCoverage}%` : `Depth ~${derived.treeDepth} · Index coverage ${derived.indexCoverage}%`, x + 18, footerY);
}

function render(ctx, kind, derived, width, height, isHindi) {
  ctx.fillStyle = '#090F1D';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px Inter, sans-serif';
  ctx.textAlign = 'left';
  const title = kind === 'caching'
    ? isHindi ? 'कैशिंग, CDN और लोड बैलेंसिंग' : 'Caching, CDN & load balancing'
    : kind === 'indexing'
      ? isHindi ? 'डेटाबेस इंडेक्स और क्वेरी निष्पादन' : 'Database indexing & query execution'
      : isHindi ? 'ट्रांज़ैक्शन, लॉक और समवर्तीता' : 'Transactions, locks & concurrency';
  ctx.fillText(title, 20, 25);
  const gap = 14;
  const margin = 18;
  const panelWidth = (width - margin * 2 - gap) / 2;
  const panelY = 40;
  const panelHeight = Math.max(100, height - 54);
  if (kind === 'caching') {
    drawCaching(ctx, derived, margin, panelY, panelWidth, panelHeight, isHindi);
    drawOriginHealth(ctx, derived, margin + panelWidth + gap, panelY, panelWidth, panelHeight, isHindi);
  } else if (kind === 'indexing') {
    drawIndex(ctx, derived, margin, panelY, panelWidth, panelHeight, isHindi);
    drawIndexTradeoff(ctx, derived, margin + panelWidth + gap, panelY, panelWidth, panelHeight, isHindi);
  } else {
    drawTransactions(ctx, derived, margin, panelY, panelWidth, panelHeight, isHindi);
    drawBar(
      ctx,
      margin + panelWidth + gap + 20,
      panelY + panelHeight * 0.42,
      panelWidth - 40,
      24,
      derived.contention / 100,
      '#FB7185',
      isHindi ? 'कंटेंशन स्तर' : 'Contention level',
      `${derived.contention}%`
    );
    drawBar(
      ctx,
      margin + panelWidth + gap + 20,
      panelY + panelHeight * 0.62,
      panelWidth - 40,
      24,
      derived.deadlockRisk / 100,
      '#F97316',
      isHindi ? 'Deadlock जोखिम' : 'Deadlock risk',
      `${derived.deadlockRisk.toFixed(1)}%`
    );
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      isHindi ? `${derived.concurrentSessions} sessions · lock ${derived.lockHoldMs} ms` : `${derived.concurrentSessions} sessions · lock ${derived.lockHoldMs} ms`,
      margin + panelWidth + gap + 20,
      panelY + panelHeight * 0.83
    );
  }
}

export default function SystemsCanvas2D({
  params,
  isPlaying,
  speed,
  language,
  resetTick,
  kind,
  computeModel,
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.parentElement.clientWidth * ratio);
      canvas.height = Math.floor(canvas.parentElement.clientHeight * ratio);
      canvas.style.width = `${canvas.parentElement.clientWidth}px`;
      canvas.style.height = `${canvas.parentElement.clientHeight}px`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const draw = (now) => {
      const current = stateRef.current;
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (current.isPlaying) elapsed += delta * current.speed;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / ratio;
      const height = canvas.height / ratio;
      const { derived } = computeModel(current.params);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      render(context, kind, derived, width, height, current.language === 'hi');
      if (current.isPlaying) {
        context.fillStyle = '#34D399';
        context.beginPath();
        context.arc(width - 22, 21, 4 + Math.sin(elapsed * 3) * 1.5, 0, Math.PI * 2);
        context.fill();
      }
      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [computeModel, kind, resetTick]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
