import { useEffect, useRef } from 'react';
import { computeModel } from './model';

const PATHWAYS = ['SN1', 'SN2', 'E1', 'E2'];
const COLORS = ['#a78bfa', '#22d3ee', '#f472b6', '#f59e0b'];

export default function Canvas2D({
  params = {},
  isPlaying = true,
  speed = 1,
  language = 'en',
  resetTick = 0,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let frameId;
    let phase = 0;
    let previousTime = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = (time) => {
      if (isPlaying && previousTime) phase = (phase + (time - previousTime) * speed / 2600) % 1;
      previousTime = time;
      const isHindi = language === 'hi';
      const { derived } = computeModel(params, language);
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#090f1d';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#e2e8f0';
      context.font = 'bold 15px system-ui';
      context.fillText(
        isHindi ? 'SN1 / SN2 प्रतिस्थापन · E1 / E2 उन्मूलन' : 'SN1 / SN2 substitution · E1 / E2 elimination',
        20,
        28
      );

      const centerX = width * 0.32;
      const centerY = height * 0.49;
      const carbonRadius = Math.min(24, height * 0.075);
      const substrate = derived.substrate;
      const groupAngles = [-2.55, -0.5, 0.55];
      const groupCount = substrate + 1;
      context.strokeStyle = '#94a3b8';
      context.lineWidth = 3;
      for (let index = 0; index < groupCount; index += 1) {
        const angle = groupAngles[index];
        const x = centerX + Math.cos(angle) * 70;
        const y = centerY + Math.sin(angle) * 70;
        context.beginPath();
        context.moveTo(centerX, centerY);
        context.lineTo(x, y);
        context.stroke();
        context.fillStyle = '#34d399';
        context.beginPath();
        context.arc(x, y, 15, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = '#052e2b';
        context.font = 'bold 11px system-ui';
        context.textAlign = 'center';
        context.fillText('R', x, y + 4);
      }

      const leavingX = centerX;
      const leavingY = centerY - 76;
      context.strokeStyle = '#fb7185';
      context.beginPath();
      context.moveTo(centerX, centerY);
      context.lineTo(leavingX, leavingY);
      context.stroke();
      context.fillStyle = '#fb7185';
      context.beginPath();
      context.arc(leavingX, leavingY, 15, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#4c0519';
      context.font = 'bold 10px system-ui';
      context.fillText('LG', leavingX, leavingY + 4);

      context.fillStyle = '#f8fafc';
      context.beginPath();
      context.arc(centerX, centerY, carbonRadius, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#0f172a';
      context.font = 'bold 12px system-ui';
      context.fillText('C', centerX, centerY + 4);

      const approachStart = width * 0.08;
      const approachEnd = centerX - carbonRadius - 16;
      const nucleophileX = approachStart + (approachEnd - approachStart) * phase;
      const nucleophileY = centerY + Math.sin(phase * Math.PI * 2) * 8;
      context.strokeStyle = '#22d3ee';
      context.lineWidth = 2;
      context.setLineDash([6, 5]);
      context.beginPath();
      context.moveTo(approachStart, centerY);
      context.lineTo(approachEnd, centerY);
      context.stroke();
      context.setLineDash([]);
      context.fillStyle = '#22d3ee';
      context.beginPath();
      context.arc(nucleophileX, nucleophileY, 12, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#083344';
      context.font = 'bold 11px system-ui';
      context.fillText('Nu:', nucleophileX, nucleophileY + 4);

      const reagentLabels = isHindi
        ? ['कमज़ोर reagent', 'प्रबल nucleophile', 'प्रबल base']
        : ['Weak reagent', 'Strong nucleophile', 'Strong base'];
      const classLabels = isHindi
        ? ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)']
        : ['Primary (1°)', 'Secondary (2°)', 'Tertiary (3°)'];
      context.textAlign = 'left';
      context.fillStyle = '#cbd5e1';
      context.font = '12px system-ui';
      context.fillText(`${isHindi ? 'Substrate' : 'Substrate'}: ${classLabels[substrate]}`, 20, height - 42);
      context.fillText(`${isHindi ? 'Reagent' : 'Reagent'}: ${reagentLabels[derived.reagent]}`, 20, height - 22);

      const chartX = width * 0.62;
      const chartWidth = Math.max(70, width * 0.31);
      const chartTop = height * 0.26;
      const rowGap = Math.min(38, height * 0.085);
      context.fillStyle = '#cbd5e1';
      context.font = 'bold 12px system-ui';
      context.fillText(isHindi ? 'अपेक्षित pathway योगदान' : 'Relative pathway contribution', chartX, chartTop - 18);
      PATHWAYS.forEach((pathway, index) => {
        const y = chartTop + index * rowGap;
        const share = derived.shares[pathway];
        context.fillStyle = '#1e293b';
        context.fillRect(chartX, y, chartWidth, 14);
        context.fillStyle = COLORS[index];
        context.fillRect(chartX, y, chartWidth * share / 100, 14);
        context.fillStyle = '#e2e8f0';
        context.font = '11px system-ui';
        context.fillText(`${pathway}  ${Math.round(share)}%`, chartX, y + 30);
      });
      context.fillStyle = '#94a3b8';
      context.font = '10px system-ui';
      context.fillText(isHindi ? 'गुणात्मक तुलना · वास्तविक दर solvent और संरचना पर भी निर्भर है' : 'Qualitative comparison · actual rates also depend on solvent and structure', chartX, height - 18);

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [params.reagentRole, params.substrateClass, params.temperature, isPlaying, speed, language, resetTick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'कार्बनिक अभिक्रिया तंत्र का 2D दृश्य' : 'Organic reaction mechanism 2D visualization'} />;
}
