import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };
  const phaseRef = useRef(0);

  useEffect(() => {
    phaseRef.current = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, width, height, delta) => {
    const { params: currentParams, isPlaying: playing, speed: rate, language: lang } = stateRef.current;
    const { derived } = computeModel(currentParams, lang);
    if (playing) phaseRef.current = (phaseRef.current + delta * (0.22 + derived.aerobicFlux / 170) * rate) % 1;
    const phase = phaseRef.current;
    const hindi = lang === 'hi';

    ctx.fillStyle = '#090f1d';
    ctx.fillRect(0, 0, width, height);
    ctx.textAlign = 'left';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(hindi ? 'कोशिकीय श्वसन: Glycolysis → Krebs → ETS' : 'Cellular respiration: Glycolysis → Krebs → ETS', 18, 24);

    const baseline = height * 0.57;
    const glycolysisX = width * 0.14;
    const mitoX = width * 0.64;
    const mitoWidth = Math.min(width * 0.65, 430);
    const ringRadius = Math.min(height * 0.18, 82);

    ctx.fillStyle = 'rgba(16, 185, 129, 0.07)';
    ctx.strokeStyle = '#047857';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(mitoX, height * 0.53, mitoWidth * 0.52, height * 0.37, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#6ee7b7';
    ctx.fillText(hindi ? 'माइटोकॉन्ड्रिया' : 'Mitochondrion', mitoX - 42, height * 0.19);

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.roundRect(glycolysisX - 52, baseline - 26, 104, 52, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'center';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText('Glycolysis', glycolysisX, baseline - 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText(hindi ? 'Cytosol · net 2 ATP' : 'Cytosol · net 2 ATP', glycolysisX, baseline + 12);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(glycolysisX + 58, baseline);
    ctx.lineTo(mitoX - ringRadius - 16, baseline);
    ctx.stroke();
    const pyruvateX = glycolysisX + 58 + ((phase * 2) % 1) * (mitoX - glycolysisX - ringRadius - 74);
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(pyruvateX, baseline, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'left';
    ctx.fillText('Pyruvate → Acetyl-CoA', glycolysisX + 14, baseline + 37);

    const ringX = mitoX - width * 0.08;
    const ringY = height * 0.48;
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(ringX, ringY, ringRadius, 0.15, Math.PI * 2 + 0.15);
    ctx.stroke();
    for (let index = 0; index < 6; index += 1) {
      const angle = index * Math.PI / 3 + phase * Math.PI * 2;
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath();
      ctx.arc(ringX + Math.cos(angle) * ringRadius, ringY + Math.sin(angle) * ringRadius, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#a5f3fc';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText(hindi ? 'Krebs चक्र' : 'Krebs cycle', ringX, ringY + 4);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px Inter, sans-serif';
    ctx.fillText('CO₂ + NADH + FADH₂', ringX, ringY + ringRadius + 18);

    const chainLeft = mitoX + width * 0.12;
    const chainRight = Math.min(width - 24, mitoX + width * 0.36);
    const chainY = height * 0.43;
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(chainLeft, chainY);
    ctx.lineTo(chainRight, chainY);
    ctx.stroke();
    for (let index = 0; index < 5; index += 1) {
      const x = chainLeft + (chainRight - chainLeft) * index / 4;
      ctx.fillStyle = index === 4 ? '#38bdf8' : '#8b5cf6';
      ctx.beginPath();
      ctx.arc(x, chainY, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    const electronX = chainLeft + ((phase * 2) % 1) * (chainRight - chainLeft);
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(electronX, chainY - 15, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ddd6fe';
    ctx.font = '700 10px Inter, sans-serif';
    ctx.fillText(hindi ? 'ETS · आंतरिक झिल्ली' : 'ETS · inner membrane', (chainLeft + chainRight) / 2, chainY - 24);
    ctx.fillStyle = '#bae6fd';
    ctx.fillText('O₂ → H₂O', chainRight - 10, chainY + 25);

    const atpCount = Math.max(1, Math.round(derived.aerobicFlux / 10));
    for (let index = 0; index < atpCount; index += 1) {
      const progress = (phase + index / atpCount) % 1;
      const x = chainRight - 8 + progress * 35;
      const y = chainY + 52 + Math.sin(progress * Math.PI * 2) * 5;
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#a7f3d0';
    ctx.fillText(hindi ? 'H⁺ gradient → ATP synthase → ATP' : 'H⁺ gradient → ATP synthase → ATP', (chainLeft + chainRight) / 2, chainY + 76);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(`${hindi ? 'सीमित चरण' : 'Limiting stage'}: ${derived.limitingStage}`, 20, height - 20);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#67e8f9';
    ctx.fillText(`ATP / glucose ≈ ${derived.atpPerGlucose.toFixed(1)}`, width - 18, height - 20);
  });

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'कोशिकीय श्वसन का 2D दृश्य' : 'Cellular respiration 2D visualization'} />;
}
