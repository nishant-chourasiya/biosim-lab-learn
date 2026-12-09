import { useEffect, useRef } from 'react';

function panel(ctx, x, y, width, height) {
  ctx.fillStyle = '#060B16';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 10);
  ctx.fill();
  ctx.stroke();
}

function label(ctx, text, x, y, color = '#CBD5E1', size = 11, align = 'left') {
  ctx.fillStyle = color;
  ctx.font = `600 ${size}px Inter, sans-serif`;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function drawAxes(ctx, x, y, width, height, horizontal = 4, vertical = 4) {
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.42)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= vertical; i += 1) {
    const py = y + (height * i) / vertical;
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + width, py);
    ctx.stroke();
  }
  for (let i = 0; i <= horizontal; i += 1) {
    const px = x + (width * i) / horizontal;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + height);
    ctx.stroke();
  }
}

function drawLine(ctx, points, x, y, width, height, min, max, color, valueKey) {
  if (!points.length) return;
  const range = Math.max(0.0001, max - min);
  ctx.beginPath();
  points.forEach((point, index) => {
    const value = point[valueKey];
    const px = x + (index / Math.max(1, points.length - 1)) * width;
    const py = y + height - ((value - min) / range) * height;
    if (index === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function drawEquilibrium(ctx, derived, width, height, isHindi) {
  const margin = 20;
  const gap = 14;
  const panelWidth = (width - margin * 2 - gap) / 2;
  panel(ctx, margin, 42, panelWidth, height - 58);
  panel(ctx, margin + panelWidth + gap, 42, panelWidth, height - 58);
  label(ctx, isHindi ? 'सांद्रता बनाम समय' : 'Concentration vs. time', margin + 14, 64);
  label(
    ctx,
    isHindi ? 'अग्र और पश्च अभिक्रिया दर' : 'Forward and reverse rates',
    margin + panelWidth + gap + 14,
    64
  );

  const plotY = 82;
  const plotHeight = Math.max(100, height - 150);
  const plotWidth = panelWidth - 54;
  const leftX = margin + 38;
  const rightX = margin + panelWidth + gap + 38;
  drawAxes(ctx, leftX, plotY, plotWidth, plotHeight, 4, 4);
  drawAxes(ctx, rightX, plotY, plotWidth, plotHeight, 4, 4);
  drawLine(ctx, derived.trajectory, leftX, plotY, plotWidth, plotHeight, 0, 1, '#22D3EE', 'reactant');
  drawLine(ctx, derived.trajectory, leftX, plotY, plotWidth, plotHeight, 0, 1, '#34D399', 'product');
  const rateMax = Math.max(1, derived.forwardRate, derived.reverseRate) * 1.5;
  drawLine(ctx, derived.trajectory, rightX, plotY, plotWidth, plotHeight, 0, rateMax, '#22D3EE', 'forward');
  drawLine(ctx, derived.trajectory, rightX, plotY, plotWidth, plotHeight, 0, rateMax, '#FBBF24', 'reverse');

  const leftFooter = isHindi ? 'अभिकारक' : 'Reactants';
  const productFooter = isHindi ? 'उत्पाद' : 'Products';
  label(ctx, `● ${leftFooter}`, margin + 14, height - 26, '#22D3EE', 10);
  label(ctx, `● ${productFooter}`, margin + 120, height - 26, '#34D399', 10);
  label(ctx, isHindi ? 'समय →' : 'Time →', margin + panelWidth - 22, height - 26, '#94A3B8', 10, 'right');
  label(ctx, `● ${isHindi ? 'अग्र' : 'Forward'}`, rightX - 20, height - 26, '#22D3EE', 10);
  label(ctx, `● ${isHindi ? 'पश्च' : 'Reverse'}`, rightX + 84, height - 26, '#FBBF24', 10);
  const shiftText =
    derived.direction === 'products'
      ? isHindi ? 'उत्पादों की ओर ←' : 'Shift toward products ←'
      : derived.direction === 'reactants'
        ? isHindi ? 'अभिकारकों की ओर →' : 'Shift toward reactants →'
        : isHindi ? 'गतिशील साम्य' : 'Dynamic equilibrium';
  label(ctx, shiftText, width - margin - 10, 25, '#A7F3D0', 13, 'right');
  label(
    ctx,
    isHindi
      ? `उत्पाद अंश ${(derived.productFraction * 100).toFixed(0)}% · उत्प्रेरक केवल दर बदलता है`
      : `Product fraction ${(derived.productFraction * 100).toFixed(0)}% · catalyst changes rate only`,
    width / 2,
    height - 4,
    '#94A3B8',
    10,
    'center'
  );
}

function drawKinetics(ctx, derived, width, height, isHindi) {
  const margin = 20;
  const gap = 14;
  const panelWidth = (width - margin * 2 - gap) / 2;
  panel(ctx, margin, 42, panelWidth, height - 58);
  panel(ctx, margin + panelWidth + gap, 42, panelWidth, height - 58);
  label(ctx, isHindi ? 'मैक्सवेल-बोल्ट्ज़मान ऊर्जा वितरण' : 'Maxwell–Boltzmann energy distribution', margin + 14, 64);
  label(ctx, isHindi ? 'तापमान के साथ दर' : 'Rate vs. temperature', margin + panelWidth + gap + 14, 64);

  const plotY = 88;
  const plotHeight = Math.max(100, height - 160);
  const plotWidth = panelWidth - 54;
  const leftX = margin + 38;
  const rightX = margin + panelWidth + gap + 38;
  drawAxes(ctx, leftX, plotY, plotWidth, plotHeight, 4, 4);
  drawAxes(ctx, rightX, plotY, plotWidth, plotHeight, 4, 4);
  drawLine(ctx, derived.energyDistribution, leftX, plotY, plotWidth, plotHeight, 0, 1, '#22D3EE', 'density');
  const barrierX =
    leftX +
    (derived.activationEnergy / derived.energyDistribution[derived.energyDistribution.length - 1].energy) *
      plotWidth;
  ctx.strokeStyle = '#F43F5E';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(Math.min(leftX + plotWidth, barrierX), plotY);
  ctx.lineTo(Math.min(leftX + plotWidth, barrierX), plotY + plotHeight);
  ctx.stroke();
  ctx.setLineDash([]);
  label(ctx, 'Ea', Math.min(leftX + plotWidth - 4, barrierX + 4), plotY + 13, '#FDA4AF', 10);

  const maxRate = Math.max(10, ...derived.rateByTemperature.map((point) => point.rate));
  drawLine(ctx, derived.rateByTemperature, rightX, plotY, plotWidth, plotHeight, 0, maxRate, '#34D399', 'rate');
  const currentX =
    rightX + ((derived.temperature - 250) / 400) * plotWidth;
  ctx.strokeStyle = '#FBBF24';
  ctx.beginPath();
  ctx.moveTo(currentX, plotY);
  ctx.lineTo(currentX, plotY + plotHeight);
  ctx.stroke();
  label(ctx, isHindi ? 'ऊर्जा (kJ/mol) →' : 'Energy (kJ/mol) →', margin + panelWidth / 2, height - 22, '#94A3B8', 10, 'center');
  label(ctx, isHindi ? 'तापमान (K) →' : 'Temperature (K) →', margin + panelWidth + gap + panelWidth / 2, height - 22, '#94A3B8', 10, 'center');
  label(
    ctx,
    isHindi
      ? `दर ${derived.reactionRate.toFixed(1)} · ΔH ${derived.deltaH} kJ/mol`
      : `Rate ${derived.reactionRate.toFixed(1)} · ΔH ${derived.deltaH} kJ/mol`,
    width / 2,
    height - 4,
    '#CBD5E1',
    10,
    'center'
  );
}

function drawIonic(ctx, derived, width, height, isHindi) {
  const margin = 20;
  const gap = 14;
  const panelWidth = (width - margin * 2 - gap) / 2;
  panel(ctx, margin, 42, panelWidth, height - 58);
  panel(ctx, margin + panelWidth + gap, 42, panelWidth, height - 58);
  label(ctx, isHindi ? 'बफर टाइट्रेशन वक्र' : 'Buffer / titration curve', margin + 14, 64);
  label(ctx, isHindi ? 'H⁺ / OH⁻ संतुलन' : 'H⁺ / OH⁻ balance', margin + panelWidth + gap + 14, 64);

  const plotY = 88;
  const plotHeight = Math.max(100, height - 160);
  const plotWidth = panelWidth - 54;
  const leftX = margin + 38;
  const rightX = margin + panelWidth + gap + 24;
  drawAxes(ctx, leftX, plotY, plotWidth, plotHeight, 4, 4);
  drawLine(ctx, derived.titrationCurve, leftX, plotY, plotWidth, plotHeight, 0, 14, '#34D399', 'pH');
  const currentX = leftX + ((derived.bufferLoad + 50) / 100) * plotWidth;
  ctx.strokeStyle = '#FBBF24';
  ctx.beginPath();
  ctx.moveTo(currentX, plotY);
  ctx.lineTo(currentX, plotY + plotHeight);
  ctx.stroke();
  label(ctx, 'pH 7', leftX - 8, plotY + plotHeight * 0.5, '#64748B', 9, 'right');

  const balanceWidth = panelWidth - 56;
  const balanceY = plotY + plotHeight * 0.45;
  const hFraction =
    derived.hydrogenConcentration /
    (derived.hydrogenConcentration + derived.hydroxideConcentration + 1e-14);
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.roundRect(rightX, balanceY, balanceWidth, 20, 8);
  ctx.fill();
  ctx.fillStyle = '#F87171';
  ctx.beginPath();
  ctx.roundRect(rightX, balanceY, balanceWidth * hFraction, 20, 8);
  ctx.fill();
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.roundRect(rightX + balanceWidth * hFraction, balanceY, balanceWidth * (1 - hFraction), 20, 8);
  ctx.fill();
  label(ctx, `pH ${derived.pH.toFixed(2)}`, rightX, balanceY - 20, '#F8FAFC', 15);
  label(ctx, `H⁺ ${derived.hydrogenConcentration.toExponential(1)} M`, rightX, balanceY + 48, '#FCA5A5', 10);
  label(ctx, `OH⁻ ${derived.hydroxideConcentration.toExponential(1)} M`, rightX, balanceY + 66, '#7DD3FC', 10);
  label(
    ctx,
    `${isHindi ? 'आयनीकरण' : 'Ionized'} ${(derived.degreeIonization * 100).toFixed(1)}% · ${isHindi ? 'बफर क्षमता' : 'buffer capacity'} ${derived.bufferCapacity.toFixed(0)} mM/pH`,
    width / 2,
    height - 4,
    '#CBD5E1',
    10,
    'center'
  );
  label(ctx, isHindi ? 'अम्ल  ←     भार     →  क्षार' : 'Acid  ←     load     →  Base', leftX + plotWidth / 2, height - 22, '#94A3B8', 10, 'center');
}

export default function ChemistryCanvas2D({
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
    let animationId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const draw = (now) => {
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const current = stateRef.current;
      if (current.isPlaying) elapsed += delta * current.speed;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const { derived } = computeModel(current.params);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = '#090F1D';
      context.fillRect(0, 0, width, height);
      label(
        context,
        kind === 'equilibrium'
          ? current.language === 'hi' ? 'रासायनिक साम्य' : 'Chemical equilibrium'
          : kind === 'kinetics'
            ? current.language === 'hi' ? 'अभिक्रिया गतिकी' : 'Chemical kinetics'
            : current.language === 'hi' ? 'आयनिक साम्य और बफर' : 'Ionic equilibrium and buffers',
        20,
        25,
        '#E2E8F0',
        12
      );
      if (kind === 'equilibrium') drawEquilibrium(context, derived, width, height, current.language === 'hi');
      else if (kind === 'kinetics') drawKinetics(context, derived, width, height, current.language === 'hi');
      else drawIonic(context, derived, width, height, current.language === 'hi');

      if (current.isPlaying) {
        context.fillStyle = '#34D399';
        context.beginPath();
        context.arc(width - 22, 21, 4 + Math.sin(elapsed * 3) * 1.5, 0, Math.PI * 2);
        context.fill();
      }
      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [computeModel, kind, resetTick]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
