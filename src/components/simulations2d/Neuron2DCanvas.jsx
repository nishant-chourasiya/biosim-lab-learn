import { useEffect, useRef } from 'react';
import { computeNeuronModel } from '../../simulations/models';

export default function Neuron2DCanvas({ params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    phase: 0,
    voltageBuffer: new Array(240).fill(-70),
    pulseX: 0,
    naIons: Array.from({ length: 18 }, (_, i) => ({
      x: (i % 6) * 14 - 35,
      y: -38 - Math.random() * 24,
      vy: 0,
    })),
    kIons: Array.from({ length: 14 }, (_, i) => ({
      x: (i % 5) * 14 - 28,
      y: 35 + Math.random() * 22,
      vy: 0,
    })),
  });

  useEffect(() => {
    simRef.current.phase = 0;
    simRef.current.voltageBuffer.fill(-70);
    simRef.current.pulseX = 0;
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
      const { derived } = computeNeuronModel(p, lang);
      const sim = simRef.current;

      const ph = sim.phase;
      // Determine current instantaneous membrane voltage
      let voltage = -70;
      let naGateOpen = false;
      let kGateOpen = false;
      let phaseName = lang === 'hi' ? 'विश्राम अवस्था (-70 mV)' : 'Resting State (-70 mV)';

      if (!derived.firesAP) {
        // Sub-threshold graded ripple
        const bump = derived.stimulus * 0.85 * Math.exp(-Math.pow((ph - 0.35) / 0.12, 2));
        voltage = -70 + bump;
        phaseName =
          lang === 'hi'
            ? 'थ्रेशोल्ड से कम (कोई एक्शन पोटेंशियल नहीं)'
            : 'Sub-threshold Graded Potential (No Spike)';
      } else {
        if (ph < 0.16) {
          voltage = -70 + (ph / 0.16) * 15; // reaching -55mV
          phaseName = lang === 'hi' ? 'थ्रेशोल्ड (-55 mV)' : 'Reaching Threshold (-55 mV)';
        } else if (ph < 0.34) {
          // Rapid Depolarization up to peakPotential
          const u = (ph - 0.16) / 0.18;
          voltage = -55 + u * (derived.peakPotential + 55);
          naGateOpen = true;
          phaseName = lang === 'hi' ? 'विध्रुवण (Na⁺ अंदर)' : 'Depolarization (Na⁺ Influx)';
        } else if (ph < 0.56) {
          // Repolarization down to -80mV
          const u = (ph - 0.34) / 0.22;
          voltage = derived.peakPotential - u * (derived.peakPotential + 80);
          kGateOpen = true;
          phaseName = lang === 'hi' ? 'पुनःध्रुवण (K⁺ बाहर)' : 'Repolarization (K⁺ Efflux)';
        } else if (ph < 0.78) {
          // Hyperpolarization recovery -80 -> -70
          const u = (ph - 0.56) / 0.22;
          voltage = -80 + u * 10;
          kGateOpen = u < 0.45;
          phaseName = lang === 'hi' ? 'अतिध्रुवण (-80 mV)' : 'Hyperpolarization (-80 mV)';
        } else {
          voltage = -70;
          phaseName = lang === 'hi' ? 'विश्राम अवस्था (-70 mV)' : 'Resting Potential (-70 mV)';
        }
      }

      if (playing) {
        const rate = derived.firesAP ? (0.45 + (derived.firingFreq / 100) * 0.75) : 0.45;
        sim.phase = (sim.phase + dt * rate * spd) % 1;
        sim.voltageBuffer.push(voltage);
        if (sim.voltageBuffer.length > 240) sim.voltageBuffer.shift();

        // Conduction pulse along mini-axon
        const pulseRate = derived.firesAP ? (0.18 + (derived.conductionVelocity / 120) * 1.1) : 0;
        sim.pulseX = derived.firesAP ? (sim.pulseX + dt * pulseRate * spd) % 1 : 0;

        // Animate Na+ ions
        for (const ion of sim.naIons) {
          if (naGateOpen) {
            ion.y += (85 + Math.random() * 40) * dt * spd;
            if (ion.y > 42) ion.y = -48;
          } else {
            // hover outside membrane
            ion.y += (-38 - ion.y) * 3 * dt + Math.sin(now * 0.005 + ion.x) * 0.3;
          }
        }
        // Animate K+ ions
        for (const ion of sim.kIons) {
          if (kGateOpen) {
            ion.y -= (85 + Math.random() * 35) * dt * spd;
            if (ion.y < -42) ion.y = 48;
          } else {
            // hover inside membrane
            ion.y += (38 - ion.y) * 3 * dt + Math.cos(now * 0.005 + ion.x) * 0.3;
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

      // === TOP: MEMBRANE POTENTIAL OSCILLOSCOPE ===
      const graphH = H * 0.52;
      const gX = 46;
      const gY = 26;
      const gW = W - gX - 16;
      const gH = graphH - gY - 12;

      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 8, W - 20, graphH - 12, 8);
      ctx.fill();
      ctx.stroke();

      const vToY = (mv) => {
        // range -90 to +55
        const norm = (mv - -90) / (55 - -90);
        return gY + gH - norm * gH;
      };

      // Reference lines
      const drawRefLine = (mv, label, color, dashed = true) => {
        const y = vToY(mv);
        ctx.save();
        if (dashed) ctx.setLineDash([4, 4]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gX, y);
        ctx.lineTo(gX + gW, y);
        ctx.stroke();
        ctx.restore();
        ctx.font = '500 10px JetBrains Mono, monospace';
        ctx.fillStyle = color;
        ctx.textAlign = 'right';
        ctx.fillText(label, gX - 6, y + 3);
      };

      drawRefLine(30, '+30mV', 'rgba(148, 163, 184, 0.35)');
      drawRefLine(0, '0mV', 'rgba(148, 163, 184, 0.35)');
      drawRefLine(-55, '-55mV', 'rgba(245, 158, 11, 0.75)');
      drawRefLine(-70, '-70mV', 'rgba(56, 189, 248, 0.55)');

      // Plot trace
      const buf = sim.voltageBuffer;
      ctx.strokeStyle = derived.firesAP ? '#06B6D4' : '#F59E0B';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = derived.firesAP ? '#06B6D4' : '#F59E0B';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < buf.length; i++) {
        const px = gX + (i / (buf.length - 1)) * gW;
        const py = vToY(buf[i]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Glowing tip
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.arc(gX + gW, vToY(buf[buf.length - 1] ?? -70), 4, 0, Math.PI * 2);
      ctx.fill();

      // Header text inside graph
      ctx.textAlign = 'left';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(phaseName, gX, 21);

      ctx.textAlign = 'right';
      ctx.font = '700 12px JetBrains Mono, monospace';
      ctx.fillStyle = voltage > -55 ? '#22D3EE' : '#94A3B8';
      ctx.fillText(`Vm: ${Math.round(voltage)} mV`, W - 20, 21);

      // === BOTTOM: ION CHANNEL BILAYER + SALTATORY BAR ===
      const botTop = graphH + 2;
      const botH = H - botTop - 8;
      const memCy = botTop + botH * 0.44;

      // Extracellular / Intracellular labels
      ctx.textAlign = 'left';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#64748B';
      ctx.fillText(
        lang === 'hi'
          ? `बाह्यकोशिकीय द्रव (Na⁺: ${derived.extraNa} mM)`
          : `EXTRACELLULAR FLUID (Na⁺: ${derived.extraNa} mM)`,
        18,
        botTop + 14
      );
      ctx.fillText(
        lang === 'hi' ? 'अंतःकोशिकीय कोशिका द्रव' : 'INTRACELLULAR AXOPLASM',
        18,
        botTop + botH - 36
      );

      // Phospholipid Bilayer
      const leftMem = 20;
      const rightMem = W - 20;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
      ctx.fillRect(leftMem, memCy - 12, rightMem - leftMem, 24);

      for (let mx = leftMem + 8; mx < rightMem - 8; mx += 14) {
        // leave gaps for channels
        const nearNa = Math.abs(mx - W * 0.34) < 26;
        const nearK = Math.abs(mx - W * 0.68) < 26;
        if (nearNa || nearK) continue;
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(mx, memCy - 10, 4, 0, Math.PI * 2);
        ctx.arc(mx, memCy + 10, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Voltage-Gated Na+ Channel
      const naX = W * 0.34;
      const naGap = naGateOpen ? 12 : 3;
      ctx.fillStyle = '#0891B2';
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(naX - 22, memCy - 20, 20 - naGap * 0.4, 40, 5);
      ctx.roundRect(naX + 2 + naGap * 0.4, memCy - 20, 20 - naGap * 0.4, 40, 5);
      ctx.fill();
      ctx.stroke();
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#67E8F9';
      ctx.fillText(
        `Na⁺ ${naGateOpen ? (lang === 'hi' ? '(खुला)' : '(OPEN)') : ''}`,
        naX,
        memCy + 32
      );

      // Draw Voltage-Gated K+ Channel
      const kX = W * 0.68;
      const kGap = kGateOpen ? 12 : 3;
      ctx.fillStyle = '#059669';
      ctx.strokeStyle = '#34D399';
      ctx.beginPath();
      ctx.roundRect(kX - 22, memCy - 20, 20 - kGap * 0.4, 40, 5);
      ctx.roundRect(kX + 2 + kGap * 0.4, memCy - 20, 20 - kGap * 0.4, 40, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6EE7B7';
      ctx.fillText(
        `K⁺ ${kGateOpen ? (lang === 'hi' ? '(खुला)' : '(OPEN)') : ''}`,
        kX,
        memCy + 32
      );

      // Draw Na+ Ions
      ctx.font = '700 9px JetBrains Mono, monospace';
      for (const ion of sim.naIons) {
        const ix = naX + ion.x * 0.5;
        const iy = memCy + ion.y;
        ctx.fillStyle = '#06B6D4';
        ctx.beginPath();
        ctx.arc(ix, iy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#083344';
        ctx.fillText('+', ix, iy + 3);
      }

      // Draw K+ Ions
      for (const ion of sim.kIons) {
        const ix = kX + ion.x * 0.5;
        const iy = memCy + ion.y;
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(ix, iy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#022C22';
        ctx.fillText('K', ix, iy + 3);
      }

      // Mini Saltatory Conduction Progress Strip at very bottom
      const stripY = H - 24;
      const stripX = 24;
      const stripW = W - 48;
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(stripX, stripY, stripW, 8, 4);
      ctx.fill();

      // Draw Myelin blocks along strip based on myelination %
      const segCount = 5;
      const segW = stripW / segCount;
      const myelinCov = (derived.myelination / 100) * 0.78;
      if (myelinCov > 0.05) {
        ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
        for (let s = 0; s < segCount; s++) {
          const sx = stripX + s * segW + segW * (1 - myelinCov) * 0.5;
          ctx.beginPath();
          ctx.roundRect(sx, stripY - 2, segW * myelinCov, 12, 3);
          ctx.fill();
        }
      }

      if (derived.firesAP) {
        // Saltatory jump if myelination > 50%
        let pulsePos = sim.pulseX;
        if (derived.myelination > 50) {
          const nodeIdx = Math.floor(sim.pulseX * segCount);
          const frac = (sim.pulseX * segCount) % 1;
          pulsePos = (nodeIdx + Math.pow(frac, 0.35)) / segCount;
        }
        const px = stripX + pulsePos * stripW;
        ctx.fillStyle = '#22D3EE';
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(px, stripY + 4, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.textAlign = 'right';
      ctx.font = '600 10px JetBrains Mono, monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(
        `${lang === 'hi' ? 'चालन वेग' : 'Axon Conduction'}: ${derived.conductionVelocity} m/s`,
        W - 24,
        stripY - 6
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
