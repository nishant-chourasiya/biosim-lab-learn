import { useEffect, useRef } from 'react';
import { computeOsmosisModel } from '../../simulations/models';

export default function Osmosis2DCanvas({ params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    waterMols: Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    })),
    saltIons: Array.from({ length: 24 }, (_, i) => ({
      side: i < 8 ? 'in' : 'out',
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    })),
    currentVolume: 100,
    time: 0,
  });

  useEffect(() => {
    simRef.current.currentVolume = 100;
    simRef.current.time = 0;
  }, [resetTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
      const { derived } = computeOsmosisModel(p, lang);
      const sim = simRef.current;

      if (playing) {
        sim.time += dt * spd;
        // Smoothly approach equilibrium cell volume
        const rate = 1.6 * (derived.permeability / 65) * spd;
        sim.currentVolume += (derived.cellVolume - sim.currentVolume) * Math.min(1, dt * rate);

        const thermalSpeed = (0.5 + derived.temp / 35) * spd;
        const netBias = derived.waterFlux * 0.04; // + means inward (left->right or out->in)

        for (const w of sim.waterMols) {
          w.x += (w.vx * thermalSpeed - netBias * (derived.permeability / 100)) * dt;
          w.y += w.vy * thermalSpeed * dt;
          if (w.x < 0.03) w.x = 0.97;
          if (w.x > 0.97) w.x = 0.03;
          if (w.y < 0.06 || w.y > 0.94) {
            w.vy *= -1;
            w.y = Math.max(0.06, Math.min(0.94, w.y));
          }
        }

        for (const s of sim.saltIons) {
          s.x += s.vx * thermalSpeed * dt;
          s.y += s.vy * thermalSpeed * dt;
          // Keep salt ions trapped on their respective side of the membrane (x = 0.5)
          if (s.side === 'in') {
            if (s.x < 0.05 || s.x > 0.44) {
              s.vx *= -1;
              s.x = Math.max(0.05, Math.min(0.44, s.x));
            }
          } else {
            if (s.x < 0.56 || s.x > 0.95) {
              s.vx *= -1;
              s.x = Math.max(0.56, Math.min(0.95, s.x));
            }
          }
          if (s.y < 0.08 || s.y > 0.92) {
            s.vy *= -1;
            s.y = Math.max(0.08, Math.min(0.92, s.y));
          }
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#090F1D';
      ctx.fillRect(0, 0, W, H);

      // Split: Left 58% Lipid Bilayer & Molecular Flow, Right 42% RBC + Plant Cell Morph
      const splitX = W * 0.57;

      // === LEFT PANEL: LIPID BILAYER CROSS SECTION ===
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
      ctx.fill();
      ctx.stroke();

      const boxX = 14;
      const boxY = 38;
      const boxW = splitX - 24;
      const boxH = H - 56;
      const memX = boxX + boxW * 0.5;

      // Side headers
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(
        lang === 'hi' ? 'कोशिका के अंदर (0.9% NaCl)' : 'INSIDE CELL (0.9% NaCl)',
        boxX + boxW * 0.24,
        28
      );
      ctx.fillStyle = '#F59E0B';
      ctx.fillText(
        lang === 'hi'
          ? `बाहरी विलयन (${derived.externalSalt.toFixed(2)}%)`
          : `OUTSIDE (${derived.externalSalt.toFixed(2)}% NaCl)`,
        boxX + boxW * 0.76,
        28
      );

      // Draw Phospholipid Bilayer vertically at memX
      const aqCount = Math.max(1, Math.round((derived.permeability / 100) * 5));
      const aqPositions = Array.from({ length: aqCount }, (_, i) => (i + 1) / (aqCount + 1));

      for (let py = boxY + 8; py < boxY + boxH - 8; py += 14) {
        const normY = (py - boxY) / boxH;
        const isAquaporin = aqPositions.some((ap) => Math.abs(normY - ap) < 0.055);
        if (isAquaporin) continue;
        // Tails
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(memX - 9, py);
        ctx.lineTo(memX + 9, py);
        ctx.stroke();
        // Heads
        ctx.fillStyle = '#64748B';
        ctx.beginPath();
        ctx.arc(memX - 11, py, 3.8, 0, Math.PI * 2);
        ctx.arc(memX + 11, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Aquaporin Channels
      for (const ap of aqPositions) {
        const ay = boxY + ap * boxH;
        ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
        ctx.strokeStyle = '#06B6D4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(memX - 15, ay - 11, 30, 22, 5);
        ctx.fill();
        ctx.stroke();
      }

      // Draw Water Molecules (Blue)
      for (const w of sim.waterMols) {
        const wx = boxX + w.x * boxW;
        const wy = boxY + w.y * boxH;
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(wx, wy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Salt Ions (Amber, density on outside scales with externalSalt)
      const visibleExternalIons = Math.round((derived.externalSalt / 2.0) * 16);
      let extDrawn = 0;
      for (const s of sim.saltIons) {
        if (s.side === 'out') {
          if (extDrawn >= visibleExternalIons) continue;
          extDrawn++;
        }
        const sx = boxX + s.x * boxW;
        const sy = boxY + s.y * boxH;
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(sx, sy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Net Osmosis Directional Arrow
      if (Math.abs(derived.waterFlux) > 0.35) {
        const inward = derived.waterFlux > 0; // outside -> inside (right -> left)
        const dir = inward ? -1 : 1;
        const arrowY = boxY + boxH - 22;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(memX - 74, arrowY - 13, 148, 26, 13);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#6EE7B7';
        ctx.font = '700 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          inward
            ? lang === 'hi'
              ? '← शुद्ध जल प्रवेश (Influx)'
              : '← NET H₂O INFLUX'
            : lang === 'hi'
            ? 'शुद्ध जल निकास (Efflux) →'
            : 'NET H₂O EFFLUX →',
          memX,
          arrowY + 4
        );
        void dir;
      }

      // === RIGHT PANEL: RBC MORPHOLOGY + PLANT CELL ===
      const rX = splitX + 4;
      const rW = W - splitX - 14;
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(rX, 10, rW, H - 20, 8);
      ctx.fill();
      ctx.stroke();

      const cellCx = rX + rW * 0.5;
      const rbcCy = H * 0.38;

      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(
        lang === 'hi' ? 'लाल रक्त कोशिका (RBC)' : 'Red Blood Cell Response',
        cellCx,
        28
      );

      // Morph RBC shape based on sim.currentVolume (52..172)
      const volNorm = (sim.currentVolume - 52) / (172 - 52); // 0=crenated, ~0.4=isotonic(100), 1=lysing
      const baseR = Math.min(rW * 0.32, H * 0.21) * (0.65 + (sim.currentVolume / 100) * 0.36);

      ctx.save();
      ctx.translate(cellCx, rbcCy);
      if (derived.lysisRisk) {
        const shake = Math.sin(sim.time * 18) * 2.5;
        ctx.translate(shake, 0);
      }

      ctx.fillStyle = derived.lysisRisk
        ? 'rgba(244, 63, 94, 0.72)'
        : 'rgba(225, 29, 72, 0.82)';
      ctx.strokeStyle = derived.lysisRisk ? '#FDA4AF' : '#FB7185';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      const spikes = 14;
      const steps = 96;
      const crenationFactor = sim.currentVolume < 86 ? (86 - sim.currentVolume) / 34 : 0;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const spike = crenationFactor * 0.22 * Math.sin(a * spikes);
        const r = baseR * (1 + spike);
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r * (0.88 + volNorm * 0.12);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Biconcave dimple (fades when swollen, shrinks when crenated)
      if (sim.currentVolume < 130) {
        const dimpleAlpha = Math.max(0, 1 - Math.abs(sim.currentVolume - 100) / 35) * 0.45;
        ctx.fillStyle = `rgba(136, 19, 55, ${dimpleAlpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, baseR * 0.45, baseR * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (derived.lysisRisk) {
        ctx.fillStyle = '#FECDD3';
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillText(lang === 'hi' ? '⚠ फटने का खतरा!' : '⚠ HEMOLYSIS RISK!', 0, baseR + 18);
      } else if (derived.crenation) {
        ctx.fillStyle = '#FCD34D';
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillText(lang === 'hi' ? 'सिकुड़न (Crenation)' : 'CRENATED (Shrunk)', 0, baseR + 18);
      } else {
        ctx.fillStyle = '#6EE7B7';
        ctx.font = '600 11px JetBrains Mono, monospace';
        ctx.fillText(`${Math.round(sim.currentVolume)}% Vol`, 0, baseR + 18);
      }
      ctx.restore();

      // Mini Plant Cell Comparison at bottom right
      const plantCy = H * 0.78;
      const pw = Math.min(rW * 0.68, 120);
      const ph = 54;
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillText(
        lang === 'hi' ? 'पादप कोशिका (कोशिका भित्ति सहित)' : 'Plant Cell (Rigid Cell Wall)',
        cellCx,
        plantCy - ph * 0.5 - 8
      );

      // Cell wall
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(cellCx - pw * 0.5, plantCy - ph * 0.5, pw, ph, 8);
      ctx.stroke();

      // Vacuole / protoplast shrinks in hypertonic, fills wall in hypotonic (no bursting!)
      const shrink = sim.currentVolume < 95 ? (95 - sim.currentVolume) / 65 : 0;
      const inset = 4 + shrink * 14;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(
        cellCx - pw * 0.5 + inset,
        plantCy - ph * 0.5 + inset * 0.65,
        pw - inset * 2,
        ph - inset * 1.3,
        6
      );
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#A7F3D0';
      ctx.font = '600 10px Inter, sans-serif';
      const plantTag =
        derived.externalSalt < 0.78
          ? lang === 'hi'
            ? 'स्फीति (Turgid - सुरक्षित)'
            : 'Turgid (Safe)'
          : derived.externalSalt > 1.05
          ? lang === 'hi'
            ? 'जीवद्रव्यकुंचन (Plasmolysis)'
            : 'Plasmolyzed'
          : lang === 'hi'
          ? 'शिथिल (Flaccid)'
          : 'Flaccid';
      ctx.fillText(plantTag, cellCx, plantCy + 4);

      ctx.restore();
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
