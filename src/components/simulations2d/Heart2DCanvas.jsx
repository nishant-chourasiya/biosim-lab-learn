import { useEffect, useRef } from 'react';
import { computeHeartModel } from '../../simulations/models';

// ECG waveform generator for phase in [0, 1)
function sampleECG(phase) {
  // P wave: 0.08 - 0.18
  // QRS complex: 0.22 - 0.34 (Q dip at 0.24, R spike at 0.28, S dip at 0.32)
  // T wave: 0.48 - 0.66
  let v = 0;
  // P wave
  v += 0.18 * Math.exp(-Math.pow((phase - 0.13) / 0.032, 2));
  // Q dip
  v -= 0.16 * Math.exp(-Math.pow((phase - 0.245) / 0.012, 2));
  // R spike
  v += 1.0 * Math.exp(-Math.pow((phase - 0.28) / 0.014, 2));
  // S dip
  v -= 0.28 * Math.exp(-Math.pow((phase - 0.315) / 0.013, 2));
  // T wave
  v += 0.3 * Math.exp(-Math.pow((phase - 0.57) / 0.052, 2));
  return v;
}

export default function Heart2DCanvas({ params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    phase: 0,
    ecgBuffer: new Array(260).fill(0),
    particlesBlue: Array.from({ length: 18 }, (_, i) => ({ t: i / 18 })),
    particlesRed: Array.from({ length: 18 }, (_, i) => ({ t: i / 18 })),
  });

  useEffect(() => {
    simRef.current.phase = 0;
    simRef.current.ecgBuffer.fill(0);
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
      const { derived } = computeHeartModel(p, lang);
      const sim = simRef.current;

      if (playing) {
        const cyclesPerSec = derived.hr / 60;
        sim.phase = (sim.phase + dt * cyclesPerSec * spd) % 1;

        const ecgSample = sampleECG(sim.phase);
        sim.ecgBuffer.push(ecgSample);
        if (sim.ecgBuffer.length > 260) sim.ecgBuffer.shift();

        const flowSpeed = (derived.cardiacOutput / 5.2) * 0.45 * spd * dt;
        for (const pt of sim.particlesBlue) pt.t = (pt.t + flowSpeed) % 1;
        for (const pt of sim.particlesRed) pt.t = (pt.t + flowSpeed) % 1;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.save();
      ctx.scale(dpr, dpr);

      // Background
      ctx.fillStyle = '#090F1D';
      ctx.fillRect(0, 0, W, H);

      const heartH = H * 0.62;
      const ecgTop = heartH + 6;
      const ecgH = H - ecgTop - 8;

      // Cardiac phase timings
      const ph = sim.phase;
      const atrialSystole = ph >= 0.08 && ph < 0.24;
      const ventSystole = ph >= 0.26 && ph < 0.52;
      const avOpen = !ventSystole; // Tricuspid & Mitral open during diastole & atrial systole
      const semilunarOpen = ph >= 0.28 && ph < 0.50; // Pulmonary & Aortic open during ejection

      const atrialContract = atrialSystole ? Math.sin(((ph - 0.08) / 0.16) * Math.PI) * 0.14 : 0;
      const ventContract = ventSystole ? Math.sin(((ph - 0.26) / 0.26) * Math.PI) * 0.18 : 0;

      // Oxygenated blood color shifts from deep crimson (#F43F5E) toward dusky purple at low SpO2
      const o2Norm = (derived.spo2 - 60) / 40;
      const redR = Math.round(145 + o2Norm * 105);
      const redG = Math.round(55 + o2Norm * 10);
      const redB = Math.round(140 - o2Norm * 50);
      const oxyColor = `rgb(${redR}, ${redG}, ${redB})`;
      const deoxyColor = '#38BDF8';

      // Center of heart diagram
      const cx = W * 0.5;
      const cy = heartH * 0.52;
      const scale = Math.min(W / 540, heartH / 280);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Vessel resistance constriction factor (0.5 -> wide, 2.5 -> narrow)
      const vesselWidthFactor = Math.max(0.55, 1.25 - (derived.res - 0.5) * 0.35);

      // Draw great vessels behind chambers
      // Vena Cava -> RA
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-140, -110);
      ctx.quadraticCurveTo(-110, -70, -75, -45);
      ctx.stroke();

      // Pulmonary Artery (from RV up and left)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.lineWidth = 18 * vesselWidthFactor;
      ctx.beginPath();
      ctx.moveTo(-35, 35);
      ctx.quadraticCurveTo(-15, -75, -145, -80);
      ctx.stroke();

      // Pulmonary Veins -> LA
      ctx.strokeStyle = oxyColor;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(150, -55);
      ctx.lineTo(80, -40);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Aortic Arch (from LV up and over)
      ctx.strokeStyle = oxyColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 22 * vesselWidthFactor;
      ctx.beginPath();
      ctx.moveTo(35, 35);
      ctx.bezierCurveTo(25, -110, 125, -115, 165, -20);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Heart Outer Pericardium Silhouette
      ctx.fillStyle = '#151E32';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -75);
      ctx.bezierCurveTo(-115, -90, -135, 25, 0, 118);
      ctx.bezierCurveTo(135, 25, 115, -90, 0, -75);
      ctx.fill();
      ctx.stroke();

      // 4 Chambers
      // Right Atrium (Viewer's left-top)
      const raScale = 1 - atrialContract;
      ctx.save();
      ctx.translate(-56, -34);
      ctx.scale(raScale, raScale);
      ctx.fillStyle = 'rgba(14, 116, 144, 0.55)';
      ctx.strokeStyle = deoxyColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Right Ventricle (Viewer's left-bottom)
      const rvScale = 1 - ventContract;
      ctx.save();
      ctx.translate(-44, 42);
      ctx.scale(rvScale, rvScale);
      ctx.fillStyle = 'rgba(14, 116, 144, 0.65)';
      ctx.strokeStyle = deoxyColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 42, 48, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Left Atrium (Viewer's right-top)
      ctx.save();
      ctx.translate(56, -34);
      ctx.scale(raScale, raScale);
      ctx.fillStyle = 'rgba(190, 18, 60, 0.45)';
      ctx.strokeStyle = oxyColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Left Ventricle (Viewer's right-bottom, thicker myocardium)
      ctx.save();
      ctx.translate(44, 44);
      ctx.scale(rvScale, rvScale);
      ctx.fillStyle = 'rgba(190, 18, 60, 0.58)';
      ctx.strokeStyle = oxyColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44, 50, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Interventricular Septum
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -55);
      ctx.lineTo(0, 102);
      ctx.stroke();

      // Animated Valves
      const drawValve = (vx, vy, isOpen, color, angle = 0) => {
        ctx.save();
        ctx.translate(vx, vy);
        ctx.rotate(angle);
        ctx.strokeStyle = isOpen ? '#10B981' : '#F59E0B';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        const gap = isOpen ? 0.58 : 0.05;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(-2, isOpen ? 10 * gap * 2 : 0);
        ctx.moveTo(14, 0);
        ctx.lineTo(2, isOpen ? 10 * gap * 2 : 0);
        ctx.stroke();

        // Status dot
        ctx.fillStyle = isOpen ? '#10B981' : '#F59E0B';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      // Tricuspid (RA -> RV)
      drawValve(-50, 0, avOpen, deoxyColor, 0.15);
      // Mitral/Bicuspid (LA -> LV)
      drawValve(50, 0, avOpen, oxyColor, -0.15);
      // Pulmonary Semilunar
      drawValve(-26, -12, semilunarOpen, deoxyColor, -0.8);
      // Aortic Semilunar
      drawValve(26, -12, semilunarOpen, oxyColor, 0.8);

      // Blood Flow Particles (Deoxygenated path: Vena Cava -> RA -> RV -> Pulm Artery)
      const sampleBluePath = (t) => {
        if (t < 0.3) {
          const u = t / 0.3;
          return { x: -135 + u * 75, y: -105 + u * 70 };
        }
        if (t < 0.65) {
          const u = (t - 0.3) / 0.35;
          return { x: -60 + u * 15, y: -35 + u * 75 };
        }
        const u = (t - 0.65) / 0.35;
        return { x: -45 - u * 95, y: 40 - u * 118 };
      };

      const sampleRedPath = (t) => {
        if (t < 0.3) {
          const u = t / 0.3;
          return { x: 145 - u * 85, y: -55 + u * 20 };
        }
        if (t < 0.62) {
          const u = (t - 0.3) / 0.32;
          return { x: 60 - u * 15, y: -35 + u * 80 };
        }
        const u = (t - 0.62) / 0.38;
        return {
          x: 45 + Math.sin(u * Math.PI * 0.7) * 85 + u * 35,
          y: 45 - Math.sin(u * Math.PI * 0.85) * 140,
        };
      };

      ctx.fillStyle = deoxyColor;
      for (const pt of sim.particlesBlue) {
        const pos = sampleBluePath(pt.t);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = oxyColor;
      for (const pt of sim.particlesRed) {
        const pos = sampleRedPath(pt.t);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Labels
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText('RA', -58, -32);
      ctx.fillText('RV', -44, 52);
      ctx.fillText('LA', 58, -32);
      ctx.fillText('LV', 44, 52);

      ctx.font = '500 10px Inter, sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(lang === 'hi' ? 'महाशिरा' : 'Vena Cava', -145, -118);
      ctx.fillText(lang === 'hi' ? 'फुफ्फुस धमनी' : 'Pulm. Artery', -145, -92);
      ctx.fillText(lang === 'hi' ? 'महाधमनी (Aorta)' : 'Aorta', 138, -88);

      // Valve & Sound Status Badges
      const isLub = ph >= 0.24 && ph < 0.34;
      const isDub = ph >= 0.49 && ph < 0.59;
      if (isLub || isDub) {
        ctx.fillStyle = isLub ? 'rgba(244, 63, 94, 0.22)' : 'rgba(6, 182, 212, 0.22)';
        ctx.strokeStyle = isLub ? '#F43F5E' : '#06B6D4';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-55, -125, 110, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isLub ? '#FDA4AF' : '#67E8F9';
        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillText(isLub ? '♪ LUB (S1) AV Shut' : '♪ DUB (S2) SL Shut', 0, -109);
      }

      ctx.restore();

      // Top-left & Top-right HUD tags
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = avOpen ? '#10B981' : '#F59E0B';
      ctx.fillText(
        `AV Valves: ${avOpen ? (lang === 'hi' ? 'खुले' : 'OPEN') : lang === 'hi' ? 'बंद' : 'CLOSED'}`,
        14,
        22
      );
      ctx.fillStyle = semilunarOpen ? '#10B981' : '#F59E0B';
      ctx.fillText(
        `Semilunar: ${semilunarOpen ? (lang === 'hi' ? 'खुले' : 'OPEN') : lang === 'hi' ? 'बंद' : 'CLOSED'}`,
        14,
        38
      );

      // Phase badge top right
      const phaseLabel = atrialSystole
        ? lang === 'hi'
          ? 'आलिंद संकुचन (P)'
          : 'Atrial Systole (P)'
        : ventSystole
        ? lang === 'hi'
          ? 'निलय संकुचन (QRS)'
          : 'Ventricular Systole (QRS)'
        : lang === 'hi'
        ? 'शिथिलन / भराव (T)'
        : 'Diastole / Filling (T)';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(phaseLabel, W - 14, 22);

      // === ECG WAVEFORM PANEL ===
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, ecgTop, W - 20, ecgH, 8);
      ctx.fill();
      ctx.stroke();

      // ECG Medical Grid
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 20; gx < W - 14; gx += 20) {
        ctx.beginPath();
        ctx.moveTo(gx, ecgTop + 4);
        ctx.lineTo(gx, ecgTop + ecgH - 4);
        ctx.stroke();
      }
      for (let gy = ecgTop + 14; gy < ecgTop + ecgH - 4; gy += 16) {
        ctx.beginPath();
        ctx.moveTo(14, gy);
        ctx.lineTo(W - 14, gy);
        ctx.stroke();
      }

      // ECG Line
      const baseline = ecgTop + ecgH * 0.66;
      const amp = ecgH * 0.52;
      const buf = sim.ecgBuffer;
      const plotW = W - 36;

      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = '#10B981';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < buf.length; i++) {
        const px = 18 + (i / (buf.length - 1)) * plotW;
        const py = baseline - buf[i] * amp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Glowing tip dot
      const lastVal = buf[buf.length - 1] || 0;
      ctx.fillStyle = '#6EE7B7';
      ctx.beginPath();
      ctx.arc(18 + plotW, baseline - lastVal * amp, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.font = '600 11px JetBrains Mono, monospace';
      ctx.fillStyle = '#10B981';
      ctx.fillText(
        lang === 'hi' ? 'लाइव ECG (P-QRS-T तरंग)' : 'LIVE ECG LEAD II (P-QRS-T)',
        20,
        ecgTop + 17
      );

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
