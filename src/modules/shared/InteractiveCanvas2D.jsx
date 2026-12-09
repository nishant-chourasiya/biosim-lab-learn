import { useEffect, useRef } from 'react';
import { computeInteractiveModel } from './computeInteractiveModel.js';

const TITLES = {
  'html-playground': ['HTML semantic DOM outline', 'HTML semantic DOM outline'],
  'css-sandbox': ['CSS layout & box model', 'CSS layout और box model'],
  'javascript-practice': ['JavaScript call stack & event loop', 'JavaScript call stack और event loop'],
  'react-component-builder': ['React component and state flow', 'React component और state flow'],
  'api-integration-lab': ['API request / response sequence', 'API request / response क्रम'],
  'authentication-simulator': ['Authentication and authorization flow', 'Authentication और authorization flow'],
  'mern-stack-project-lab': ['MERN full-stack request pipeline', 'MERN full-stack request pipeline'],
  'docker-deployment-lab': ['Docker build layers & replicas', 'Docker build layers और replicas'],
  'cicd-pipeline-simulator': ['CI/CD validation and rollout stages', 'CI/CD validation और rollout stages'],
  'system-design-playground': ['Distributed system topology', 'Distributed system topology'],
  'acid-base-titration': ['Acid-base titration curve', 'अम्ल-क्षार अनुमापन वक्र'],
  'organic-compound-id': ['Qualitative identification bench', 'गुणात्मक पहचान परीक्षण'],
  'chemical-reaction-predictor': ['Reaction pathway & product yield', 'अभिक्रिया पथ और उत्पाद उपज'],
  'electrochemistry-lab': ['Galvanic cell & Nernst response', 'गैल्वैनिक सेल और नर्न्स्ट प्रतिक्रिया'],
  'spectroscopy-ir-nmr-uv': ['Interactive spectrum', 'इंटरैक्टिव स्पेक्ट्रम'],
  'data-structures-visualizer': ['Data structure step trace', 'डेटा संरचना चरण-ट्रेस'],
  'os-scheduler-memory': ['CPU schedule & memory timeline', 'CPU शेड्यूल और मेमोरी टाइमलाइन'],
  'networking-packet-flow': ['TCP/IP packet route', 'TCP/IP पैकेट मार्ग'],
  'database-query-practice': ['SQL query execution plan', 'SQL क्वेरी निष्पादन योजना'],
  'compiler-design-simulator': ['Compiler transformation pipeline', 'कंपाइलर रूपांतरण पाइपलाइन'],
  'ai-ml-playground': ['Training loss response', 'प्रशिक्षण लॉस प्रतिक्रिया'],
};

function drawText(ctx, text, x, y, color = '#CBD5E1', size = 10, weight = 500) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Inter, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(text, x, y);
}

function drawBox(ctx, x, y, width, height, color = '#111827') {
  ctx.fillStyle = color;
  ctx.strokeStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 8);
  ctx.fill();
  ctx.stroke();
}

function drawArrow(ctx, x1, y1, x2, y2, color = '#22D3EE') {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 8 * Math.cos(angle - 0.45), y2 - 8 * Math.sin(angle - 0.45));
  ctx.lineTo(x2 - 8 * Math.cos(angle + 0.45), y2 - 8 * Math.sin(angle + 0.45));
  ctx.closePath();
  ctx.fill();
}

function drawSpecialized(ctx, moduleId, derived, params, width, y, height, elapsed, isHindi) {
  const x = 24;
  const w = Math.max(30, width - 48);
  drawBox(ctx, x, y, w, height, '#060B16');
  const cx = x + w / 2;
  const cy = y + height / 2;

  if (moduleId === 'html-playground') {
    const labels = isHindi
      ? ['document', 'header', 'nav', 'main', 'footer', 'article', 'h1']
      : ['document', 'header', 'nav', 'main', 'footer', 'article', 'h1'];
    const rootY = y + 42;
    const branchY = y + 94;
    const leafY = y + height - 24;
    drawText(ctx, isHindi ? 'Semantic landmarks और DOM hierarchy' : 'Semantic landmarks & DOM hierarchy', x + 12, y + 20);
    drawBox(ctx, cx - 58, rootY - 15, 116, 28, '#164E63');
    drawText(ctx, labels[0], cx - 34, rootY + 3, '#E0F2FE', 9, 700);
    const branches = [
      { label: labels[1], px: x + w * 0.2 },
      { label: labels[2], px: x + w * 0.4 },
      { label: labels[3], px: x + w * 0.62 },
      { label: labels[4], px: x + w * 0.82 },
    ];
    branches.forEach((branch, index) => {
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(cx, rootY + 14);
      ctx.lineTo(branch.px, branchY - 5);
      ctx.stroke();
      drawBox(ctx, branch.px - 37, branchY - 14, 74, 26, index === 2 ? '#0E7490' : '#111827');
      drawText(ctx, branch.label, branch.px - 25, branchY + 3, '#E2E8F0', 8, 600);
    });
    const mainX = branches[2].px;
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(mainX, branchY + 12);
    ctx.lineTo(mainX, leafY - 19);
    ctx.stroke();
    drawBox(ctx, mainX - 43, leafY - 14, 86, 24, '#172554');
    drawText(ctx, labels[5], mainX - 28, leafY + 2, '#C4B5FD', 8, 600);
    drawText(ctx, `${derived.values[2]} · ${derived.values[3]}`, x + 14, y + height - 4, '#A5F3FC', 8);
    return true;
  }
  if (moduleId === 'css-sandbox') {
    const boxX = x + 18;
    const boxY = y + 43;
    const boxWidth = w * 0.42;
    const boxHeight = height - 66;
    const spacing = Math.max(5, Number(params.spacing) / 5);
    drawText(ctx, isHindi ? 'Margin → border → padding → content' : 'Margin → border → padding → content', x + 12, y + 20);
    ctx.fillStyle = '#312E81';
    ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
    ctx.strokeStyle = '#818CF8';
    ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);
    drawText(ctx, 'margin', boxX + 6, boxY + 13, '#C4B5FD', 8);
    ctx.fillStyle = '#78350F';
    ctx.fillRect(boxX + 22, boxY + 22, boxWidth - 44, boxHeight - 42);
    ctx.strokeStyle = '#FBBF24';
    ctx.strokeRect(boxX + 22, boxY + 22, boxWidth - 44, boxHeight - 42);
    ctx.fillStyle = '#164E63';
    ctx.fillRect(boxX + 34, boxY + 34, boxWidth - 68, boxHeight - 66);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(boxX + 47, boxY + 47, boxWidth - 94, boxHeight - 92);
    drawText(ctx, 'content', boxX + 52, boxY + 64, '#E0F2FE', 8);
    const previewX = x + w * 0.55;
    const previewWidth = w * 0.4;
    drawText(ctx, `${derived.values[0]} · ${derived.values[2]}`, previewX, y + 42, '#A5F3FC', 9);
    const columns = Math.max(1, Math.min(4, derived.columns));
    const itemGap = Math.max(3, spacing);
    const itemWidth = (previewWidth - itemGap * (columns + 1)) / columns;
    for (let index = 0; index < Math.min(8, columns * 2); index += 1) {
      const col = index % columns;
      const row = Math.floor(index / columns);
      drawBox(ctx, previewX + itemGap + col * (itemWidth + itemGap), y + 64 + row * 50, itemWidth, 38, index === 0 ? '#164E63' : '#111827');
      drawText(ctx, `Item ${index + 1}`, previewX + itemGap + col * (itemWidth + itemGap) + 5, y + 86 + row * 50, '#E2E8F0', 8);
    }
    return true;
  }
  if (moduleId === 'javascript-practice') {
    const stackX = x + w * 0.23;
    const queueX = x + w * 0.7;
    drawText(ctx, isHindi ? 'Call stack और event loop क्रम' : 'Call stack & event-loop order', x + 12, y + 20);
    drawText(ctx, isHindi ? 'Call stack' : 'Call stack', stackX - 28, y + 47, '#A5F3FC', 9, 700);
    drawText(ctx, isHindi ? 'Task queues' : 'Task queues', queueX - 30, y + 47, '#C4B5FD', 9, 700);
    const stackLabels = ['main()', 'handler()', 'callback'];
    stackLabels.forEach((label, index) => {
      drawBox(ctx, stackX - 53, y + height - 40 - index * 42, 106, 31, index === 2 ? '#164E63' : '#111827');
      drawText(ctx, label, stackX - 26, y + height - 20 - index * 42, '#E2E8F0', 9);
    });
    const queueLabels = ['sync done', 'Promise.then', 'setTimeout'];
    queueLabels.forEach((label, index) => {
      const qY = y + 62 + index * 42;
      drawBox(ctx, queueX - 62, qY, 124, 29, index === Math.floor(elapsed * 2) % 3 ? '#4C1D95' : '#111827');
      drawText(ctx, label, queueX - 43, qY + 19, '#EDE9FE', 9);
      if (index < 2) drawArrow(ctx, queueX, qY + 30, queueX, qY + 40, '#8B5CF6');
    });
    drawText(ctx, `${derived.values[1]} · ${derived.values[2]}`, x + 14, y + height - 4, '#A5F3FC', 8);
    return true;
  }
  if (moduleId === 'react-component-builder') {
    const top = { x: cx, y: y + 48 };
    const children = [
      { x: x + w * 0.25, y: y + 112, label: 'Header' },
      { x: x + w * 0.5, y: y + 112, label: 'Counter' },
      { x: x + w * 0.75, y: y + 112, label: 'List' },
    ];
    drawText(ctx, isHindi ? 'Props नीचे · state update से render' : 'Props flow down · state schedules render', x + 12, y + 20);
    drawBox(ctx, top.x - 55, top.y - 14, 110, 28, '#164E63');
    drawText(ctx, 'App · props', top.x - 33, top.y + 3, '#E0F2FE', 9, 700);
    children.forEach((child, index) => {
      drawArrow(ctx, top.x, top.y + 15, child.x, child.y - 12);
      drawBox(ctx, child.x - 42, child.y - 12, 84, 26, index === 1 ? '#4C1D95' : '#111827');
      drawText(ctx, child.label, child.x - 24, child.y + 5, '#E2E8F0', 8, 600);
    });
    drawText(ctx, `${derived.values[1]} · ${derived.values[3]}`, x + 14, y + height - 4, '#C4B5FD', 8);
    return true;
  }
  if (moduleId === 'api-integration-lab') {
    const labels = isHindi ? ['Client', 'Gateway', 'Service', 'Response'] : ['Client', 'Gateway', 'Service', 'Response'];
    const spacing = w / (labels.length + 1);
    drawText(ctx, isHindi ? 'Request → response sequence' : 'Request → response sequence', x + 12, y + 20);
    labels.forEach((label, index) => {
      const nodeX = x + spacing * (index + 1);
      const nodeY = index === 1 || index === 2 ? y + 104 : y + 68;
      if (index > 0) {
        const previousX = x + spacing * index;
        const previousY = index === 2 || index === 3 ? y + 104 : y + 68;
        drawArrow(ctx, previousX + 32, previousY + 2, nodeX - 32, nodeY + 2, '#22D3EE');
      }
      drawBox(ctx, nodeX - 34, nodeY - 15, 68, 34, index === 2 ? '#164E63' : '#111827');
      drawText(ctx, label, nodeX - 22, nodeY + 5, '#E0F2FE', 8, 700);
    });
    const packetX = x + 20 + ((elapsed * 50) % Math.max(1, w - 40));
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(packetX, y + height - 23, 5, 0, Math.PI * 2);
    ctx.fill();
    drawText(ctx, `${derived.values[0]} · ${derived.values[2]}`, x + 14, y + height - 4, '#A5F3FC', 8);
    return true;
  }
  if (moduleId === 'authentication-simulator') {
    const labels = ['Identity', 'Issue token', 'Authorize', 'Resource'];
    const spacing = w / (labels.length + 1);
    drawText(ctx, isHindi ? 'पहचान सत्यापन ≠ अनुमति' : 'Identity verification ≠ authorization', x + 12, y + 20);
    labels.forEach((label, index) => {
      const nodeX = x + spacing * (index + 1);
      const nodeY = cy + 5;
      if (index > 0) drawArrow(ctx, x + spacing * index + 31, nodeY, nodeX - 31, nodeY, index === 2 ? '#FBBF24' : '#22D3EE');
      drawBox(ctx, nodeX - 37, nodeY - 17, 74, 34, index === 2 ? '#78350F' : '#111827');
      drawText(ctx, label, nodeX - 27, nodeY + 4, '#E2E8F0', 8, 600);
    });
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#FBBF24';
    ctx.strokeRect(x + spacing * 2.5 - 42, y + 43, spacing, height - 67);
    ctx.setLineDash([]);
    drawText(ctx, `${derived.values[0]} · ${derived.values[3]}`, x + 14, y + height - 4, '#FDE68A', 8);
    return true;
  }
  if (moduleId === 'mern-stack-project-lab') {
    const boxes = [
      { label: 'React client', x: x + w * 0.16, color: '#164E63' },
      { label: 'Express / Node', x: x + w * 0.5, color: '#14532D' },
      { label: 'MongoDB', x: x + w * 0.84, color: '#4C1D95' },
    ];
    drawText(ctx, isHindi ? 'Full-stack request और data response' : 'Full-stack request and data response', x + 12, y + 20);
    boxes.forEach((box, index) => {
      if (index > 0) drawArrow(ctx, boxes[index - 1].x + 48, cy, box.x - 48, cy);
      drawBox(ctx, box.x - 51, cy - 20, 102, 40, box.color);
      drawText(ctx, box.label, box.x - 41, cy + 4, '#F8FAFC', 8, 700);
    });
    drawText(ctx, `${derived.values[1]} · ${derived.values[3]}`, x + 14, y + height - 15, '#A7F3D0', 9);
    drawText(ctx, isHindi ? 'API validation · query/index' : 'API validation · query/index', x + 14, y + height - 2, '#94A3B8', 8);
    return true;
  }
  if (moduleId === 'docker-deployment-lab') {
    const layerX = x + w * 0.27;
    const replicaX = x + w * 0.7;
    const layerCount = Math.max(3, Math.min(7, Math.round(derived.metrics[0] / 4)));
    drawText(ctx, isHindi ? 'Image layers → चल रहे containers' : 'Image layers → running containers', x + 12, y + 20);
    for (let index = 0; index < layerCount; index += 1) {
      const layerY = y + height - 29 - index * 23;
      drawBox(ctx, layerX - 60, layerY - 14, 120, 19, index < Math.round(layerCount * Number(params.cacheReuse) / 100) ? '#164E63' : '#1E293B');
      drawText(ctx, `Layer ${index + 1}`, layerX - 42, layerY, '#E2E8F0', 8);
    }
    drawArrow(ctx, layerX + 70, cy, replicaX - 70, cy, '#34D399');
    const replicas = Math.max(1, Math.min(6, Math.round(derived.metrics[2] / 3)));
    for (let index = 0; index < replicas; index += 1) {
      const col = index % 3;
      const row = Math.floor(index / 3);
      drawBox(ctx, replicaX - 60 + col * 45, y + 62 + row * 58, 38, 42, '#14532D');
      drawText(ctx, 'ctr', replicaX - 51 + col * 45, y + 86 + row * 58, '#D1FAE5', 8, 700);
    }
    drawText(ctx, `${derived.values[1]} · ${derived.values[2]}`, x + 14, y + height - 4, '#A5F3FC', 8);
    return true;
  }
  if (moduleId === 'cicd-pipeline-simulator') {
    const labels = ['Commit', 'Test', 'Build', 'Canary', 'Promote'];
    const spacing = w / (labels.length + 1);
    const active = Math.floor(elapsed * 1.2) % labels.length;
    drawText(ctx, isHindi ? 'Quality gates से staged rollout' : 'Quality gates to staged rollout', x + 12, y + 20);
    labels.forEach((label, index) => {
      const nodeX = x + spacing * (index + 1);
      const nodeY = cy;
      if (index > 0) drawArrow(ctx, x + spacing * index + 22, nodeY, nodeX - 22, nodeY);
      drawBox(ctx, nodeX - 27, nodeY - 19, 54, 38, index === active ? '#164E63' : '#111827');
      drawText(ctx, label, nodeX - 20, nodeY + 4, '#E2E8F0', 8, 600);
      if (index >= 3) {
        ctx.fillStyle = index === 3 ? '#FBBF24' : '#34D399';
        ctx.beginPath();
        ctx.arc(nodeX, nodeY + 36, 4 + index, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    drawText(ctx, `${derived.values[1]} · ${derived.values[3]}`, x + 14, y + height - 4, '#C4B5FD', 8);
    return true;
  }
  if (moduleId === 'system-design-playground') {
    const nodes = [
      { label: 'Client', x: x + w * 0.12, y: cy },
      { label: 'Cache', x: x + w * 0.35, y: y + 65 },
      { label: 'Queue', x: x + w * 0.55, y: y + height - 45 },
      { label: 'Service', x: x + w * 0.65, y: cy },
      { label: 'Replicas / DB', x: x + w * 0.88, y: cy },
    ];
    drawText(ctx, isHindi ? 'Traffic · cache · queue · replicas' : 'Traffic · cache · queue · replicas', x + 12, y + 20);
    [[0, 1], [0, 3], [1, 3], [3, 2], [3, 4]].forEach(([from, to], index) => {
      drawArrow(ctx, nodes[from].x + 24, nodes[from].y, nodes[to].x - 24, nodes[to].y, index === 2 ? '#FBBF24' : '#22D3EE');
    });
    nodes.forEach((node, index) => {
      drawBox(ctx, node.x - 39, node.y - 16, 78, 32, index === 3 ? '#14532D' : '#111827');
      drawText(ctx, node.label, node.x - 30, node.y + 4, '#E2E8F0', 8, 600);
    });
    const trafficX = x + 26 + ((elapsed * 48) % Math.max(1, w - 52));
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(trafficX, cy - 27, 4, 0, Math.PI * 2);
    ctx.fill();
    drawText(ctx, `${derived.values[0]} · ${derived.values[3]}`, x + 14, y + height - 4, '#FDE68A', 8);
    return true;
  }
  if (moduleId === 'acid-base-titration') {
    const graphWidth = w * 0.62;
    drawText(ctx, isHindi ? 'pH बनाम अनुमापक आयतन' : 'pH vs titrant volume', x + 12, y + 20);
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    derived.series.forEach((point, index) => {
      const px = x + 16 + (index / (derived.series.length - 1)) * (graphWidth - 28);
      const py = y + height - 18 - (point.y / 14) * (height - 50);
      if (!index) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    const flaskX = x + graphWidth + w * 0.13;
    const liquid = { red: '#F87171', yellow: '#FBBF24', green: '#34D399', pink: '#F472B6' }[derived.indicatorColor] || '#34D399';
    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(flaskX + 16, y + 38);
    ctx.lineTo(flaskX + 16, y + 66);
    ctx.moveTo(flaskX + 4, y + 38);
    ctx.lineTo(flaskX + 28, y + 38);
    ctx.stroke();
    ctx.fillStyle = `${liquid}55`;
    ctx.beginPath();
    ctx.moveTo(flaskX + 7, y + 102);
    ctx.lineTo(flaskX + 44, y + 102);
    ctx.lineTo(flaskX + 58, y + height - 18);
    ctx.lineTo(flaskX - 7, y + height - 18);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#7DD3FC';
    ctx.stroke();
    drawText(ctx, isHindi ? 'ब्यूरेट → फ्लास्क' : 'Burette → flask', flaskX - 2, y + height - 4, '#94A3B8', 9);
    drawText(ctx, `${isHindi ? 'सूचक' : 'Indicator'}: ${derived.indicatorColor}`, flaskX - 2, y + height - 20, liquid, 9);
    return true;
  }
  if (moduleId === 'organic-compound-id') {
    const reagents = isHindi
      ? ['ब्रोमीन जल', '2,4-DNP', 'टॉलेंस', 'FeCl₃', 'NaHCO₃']
      : ['Bromine water', '2,4-DNP', 'Tollens', 'FeCl₃', 'NaHCO₃'];
    drawText(ctx, isHindi ? 'गुणात्मक परीक्षण मैट्रिक्स · रंग / अवक्षेप' : 'Qualitative test matrix · color / precipitate', x + 12, y + 20);
    const rowHeight = Math.min(25, (height - 37) / reagents.length);
    reagents.forEach((reagent, index) => {
      const rowY = y + 28 + index * rowHeight;
      const selected = index === Math.round(derived.metrics[0]);
      ctx.fillStyle = selected ? '#164E63' : index % 2 ? '#0B1120' : '#111827';
      ctx.fillRect(x + 10, rowY, w - 20, rowHeight - 2);
      drawText(ctx, reagent, x + 18, rowY + rowHeight * 0.65, selected ? '#E0F2FE' : '#94A3B8', 9, selected ? 700 : 500);
      ctx.fillStyle = ['#FBBF24', '#FB923C', '#E2E8F0', '#C084FC', '#F87171'][index];
      ctx.beginPath();
      ctx.arc(x + w * 0.56, rowY + rowHeight / 2, 5, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, selected ? derived.values[3].split(' · ')[1] : (isHindi ? 'तुलना करें' : 'compare'), x + w * 0.62, rowY + rowHeight * 0.65, selected ? '#FDE68A' : '#64748B', 9);
    });
    return true;
  }
  if (moduleId === 'data-structures-visualizer') {
    const levels = 4;
    const levelCounts = [1, 2, 4, 8];
    const positions = [];
    drawText(ctx, isHindi ? 'ट्री / नोड-एज ऑपरेशन ट्रेस' : 'Tree / node-edge operation trace', x + 12, y + 20);
    levelCounts.forEach((count, level) => {
      for (let index = 0; index < count; index += 1) {
        positions.push({ level, index, count, px: cx + (index - (count - 1) / 2) * Math.min(42, (w - 40) / count), py: y + 42 + (level * (height - 58)) / (levels - 1) });
      }
    });
    positions.forEach((node) => {
      if (node.level === 0) return;
      const parent = positions.find((item) => item.level === node.level - 1 && item.index === Math.floor(node.index / 2));
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(parent.px, parent.py + 6);
      ctx.lineTo(node.px, node.py - 6);
      ctx.stroke();
    });
    const activeNode = Math.floor((elapsed * 2) % positions.length);
    positions.forEach((node, index) => {
      ctx.fillStyle = index === activeNode ? '#FBBF24' : node.level === levels - 1 ? '#8B5CF6' : '#22D3EE';
      ctx.beginPath();
      ctx.arc(node.px, node.py, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    return true;
  }
  if (moduleId === 'os-scheduler-memory') {
    drawText(ctx, isHindi ? 'CPU Gantt शेड्यूल' : 'CPU Gantt schedule', x + 12, y + 20);
    const barX = x + 14;
    const barY = y + 38;
    const barWidth = w - 28;
    const colors = ['#22D3EE', '#34D399', '#A78BFA', '#FBBF24', '#FB7185', '#60A5FA'];
    colors.forEach((color, index) => {
      const segment = barWidth / colors.length;
      ctx.fillStyle = color;
      ctx.fillRect(barX + segment * index, barY, segment - 2, 30);
      drawText(ctx, `P${index + 1}`, barX + segment * index + 5, barY + 19, '#07111E', 9, 700);
    });
    drawText(ctx, isHindi ? 'RAM page frames / fault दबाव' : 'RAM page frames / fault pressure', x + 12, barY + 55, '#94A3B8', 9);
    const frameCount = Math.max(4, Math.min(16, Math.round(derived.metrics[2])));
    const frameWidth = (barWidth - (frameCount - 1) * 4) / frameCount;
    for (let index = 0; index < frameCount; index += 1) {
      ctx.fillStyle = index < derived.metrics[3] / 8 ? '#F97316' : '#0E7490';
      ctx.fillRect(barX + index * (frameWidth + 4), barY + 66, frameWidth, 20);
    }
    return true;
  }
  if (moduleId === 'networking-packet-flow') {
    const labels = ['DNS', 'TCP', 'IP', 'HTTP', 'Host'];
    const spacing = (w - 60) / (labels.length - 1);
    drawText(ctx, isHindi ? 'DNS → TCP/IP → HTTP पैकेट प्रवाह' : 'DNS → TCP/IP → HTTP packet flow', x + 12, y + 20);
    labels.forEach((name, index) => {
      const nx = x + 30 + spacing * index;
      if (index < labels.length - 1) {
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(nx + 10, cy);
        ctx.lineTo(nx + spacing - 10, cy);
        ctx.stroke();
      }
      ctx.fillStyle = '#0E7490';
      ctx.beginPath();
      ctx.arc(nx, cy, 15, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, name, nx - 12, cy + 4, '#E0F2FE', 8, 700);
      drawText(ctx, `${index + 1}`, nx - 2, cy + 34, '#64748B', 8);
    });
    const packetX = x + 30 + ((elapsed * 55) % Math.max(1, w - 60));
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(packetX, cy - 25, 5, 0, Math.PI * 2);
    ctx.fill();
    return true;
  }
  if (moduleId === 'database-query-practice') {
    const labels = ['SQL', derived.queryType || 'WHERE', derived.direction.includes('Index') ? 'B-tree' : 'Scan', 'Rows'];
    const boxWidth = Math.min(112, (w - 72) / labels.length);
    const gap = (w - boxWidth * labels.length) / (labels.length + 1);
    drawText(ctx, isHindi ? 'क्वेरी योजना · scan बनाम index लागत' : 'Query plan · scan vs index cost', x + 12, y + 20);
    labels.forEach((name, index) => {
      const bx = x + gap + index * (boxWidth + gap);
      drawBox(ctx, bx, cy - 20, boxWidth, 40, index === 2 ? '#172554' : '#111827');
      drawText(ctx, name, bx + 8, cy + 4, index === 2 ? '#C4B5FD' : '#E2E8F0', 9, 700);
      if (index < labels.length - 1) {
        ctx.strokeStyle = '#22D3EE';
        ctx.beginPath();
        ctx.moveTo(bx + boxWidth, cy);
        ctx.lineTo(bx + boxWidth + gap, cy);
        ctx.stroke();
      }
    });
    drawText(ctx, `${isHindi ? 'अनुमानित lookup लागत' : 'Estimated lookup cost'}: ${derived.values[3]}`, x + 14, y + height - 16, '#A5B4FC');
    return true;
  }
  if (moduleId === 'compiler-design-simulator') {
    const stages = ['Lexer', 'Parser / AST', 'IR', 'Optimize', 'Machine code'];
    const gap = 8;
    const boxWidth = (w - 24 - gap * (stages.length - 1)) / stages.length;
    drawText(ctx, isHindi ? 'स्रोत से मशीन कोड तक' : 'Source to machine code', x + 12, y + 20);
    stages.forEach((stage, index) => {
      const bx = x + 12 + index * (boxWidth + gap);
      drawBox(ctx, bx, cy - 23, boxWidth, 46, index === Math.min(4, Math.round(elapsed) % 5) ? '#164E63' : '#111827');
      drawText(ctx, stage, bx + 5, cy + 3, '#E2E8F0', 8, 600);
      if (index < stages.length - 1) {
        ctx.strokeStyle = '#22D3EE';
        ctx.beginPath();
        ctx.moveTo(bx + boxWidth, cy);
        ctx.lineTo(bx + boxWidth + gap, cy);
        ctx.stroke();
      }
    });
    return true;
  }
  if (moduleId === 'ai-ml-playground') {
    const gridSize = 6;
    drawText(ctx, isHindi ? 'Feature space · decision boundary' : 'Feature space · decision boundary', x + 12, y + 20);
    for (let row = 0; row < gridSize; row += 1) {
      for (let col = 0; col < gridSize; col += 1) {
        const px = x + 26 + (col * (w * 0.48)) / (gridSize - 1);
        const py = y + 43 + (row * (height - 58)) / (gridSize - 1);
        const groupA = col + row > gridSize - 2;
        ctx.fillStyle = groupA ? '#34D399' : '#A78BFA';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const chartX = x + w * 0.6;
    const chartW = w * 0.33;
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(chartX, y + height - 20);
    ctx.lineTo(chartX, y + 40);
    ctx.lineTo(chartX + chartW, y + 40);
    ctx.stroke();
    ctx.beginPath();
    for (let index = 0; index < 24; index += 1) {
      const px = chartX + (index / 23) * chartW;
      const py = y + 48 + ((index / 23) ** 1.4) * (height - 72);
      if (!index) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawText(ctx, isHindi ? 'Loss' : 'Loss', chartX, y + 34, '#FBBF24', 9);
    return true;
  }
  if (moduleId === 'chemical-reaction-predictor') {
    drawText(ctx, isHindi ? 'ऊर्जा प्रोफ़ाइल · सक्रियण अवरोध' : 'Energy profile · activation barrier', x + 12, y + 20);
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(x + 18, y + height - 20);
    ctx.lineTo(x + w - 18, y + height - 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 24, y + height - 24);
    ctx.bezierCurveTo(cx - 65, y + height - 25, cx - 60, y + 42, cx, y + 55);
    ctx.bezierCurveTo(cx + 45, y + 65, cx + 35, y + height - 70, x + w - 24, y + height - 60);
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    drawText(ctx, `${isHindi ? 'अनुमानित उपज' : 'Estimated yield'} ${derived.metrics[3].toFixed(1)}% · ${isHindi ? 'सापेक्ष दर' : 'relative rate'} ${derived.relativeRate.toFixed(1)}x`, x + 18, y + height - 8, '#A7F3D0', 9);
    return true;
  }
  if (moduleId === 'electrochemistry-lab') {
    const left = x + w * 0.27;
    const right = x + w * 0.68;
    const top = y + 42;
    const beakerHeight = height - 65;
    drawText(ctx, isHindi ? 'एनोड (−) → e⁻ → कैथोड (+)' : 'Anode (−) → e⁻ → Cathode (+)', x + 12, y + 20);
    [left, right].forEach((bx, index) => {
      ctx.fillStyle = index ? '#2563EB66' : '#F9731666';
      ctx.fillRect(bx - 24, top + beakerHeight * 0.45, 48, beakerHeight * 0.45);
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx - 28, top + beakerHeight * 0.3, 56, beakerHeight * 0.65);
      ctx.fillStyle = index ? '#CBD5E1' : '#FBBF24';
      ctx.fillRect(bx - 4, top + 8, 8, beakerHeight * 0.53);
      drawText(ctx, index ? 'Cathode' : 'Anode', bx - 25, top + beakerHeight + 20, '#CBD5E1', 9);
    });
    ctx.strokeStyle = '#FBBF24';
    ctx.beginPath();
    ctx.moveTo(left, top + 8);
    ctx.lineTo(left, top - 4);
    ctx.lineTo(right, top - 4);
    ctx.lineTo(right, top + 8);
    ctx.stroke();
    ctx.strokeStyle = '#22D3EE';
    ctx.beginPath();
    ctx.moveTo(left + 18, top + beakerHeight * 0.4);
    ctx.quadraticCurveTo(cx, top + beakerHeight * 0.7, right - 18, top + beakerHeight * 0.4);
    ctx.stroke();
    drawText(ctx, isHindi ? 'लवण सेतु · आयन प्रवास' : 'Salt bridge · ion migration', cx - 66, top + beakerHeight * 0.72, '#67E8F9', 8);
    return true;
  }
  if (moduleId === 'spectroscopy-ir-nmr-uv') {
    drawText(ctx, `${derived.values[0]} · ${isHindi ? 'पीक / बैंड पहचान' : 'peak / band assignment'}`, x + 12, y + 20);
    const baseY = y + height - 23;
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(x + 16, baseY);
    ctx.lineTo(x + w - 16, baseY);
    ctx.stroke();
    const peaks = derived.series;
    const maxPeak = Math.max(1, ...peaks.map((point) => point.y));
    ctx.beginPath();
    peaks.forEach((point, index) => {
      const px = x + 16 + (index / (peaks.length - 1)) * (w - 32);
      const py = baseY - (point.y / maxPeak) * (height - 55);
      if (!index) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = '#A78BFA';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    peaks.forEach((point, index) => {
      if (point.y > maxPeak * 0.6) {
        const px = x + 16 + (index / (peaks.length - 1)) * (w - 32);
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.arc(px, baseY - (point.y / maxPeak) * (height - 55), 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    drawText(ctx, isHindi ? 'स्थिति के लिए सहायक समूह / peak regions' : 'Peak regions guide tentative assignments', x + 14, y + height - 6, '#94A3B8', 8);
    return true;
  }
  return false;
}

export default function InteractiveCanvas2D({ moduleId, params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;
    let frame = 0;
    let elapsed = 0;
    let last = performance.now();
    const resize = () => {
      const bounds = canvas.parentElement?.getBoundingClientRect();
      if (!bounds) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(bounds.width * dpr);
      canvas.height = Math.floor(bounds.height * dpr);
      canvas.style.width = `${bounds.width}px`;
      canvas.style.height = `${bounds.height}px`;
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const current = stateRef.current;
      if (current.isPlaying) elapsed += dt * current.speed;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const { derived } = computeInteractiveModel(moduleId, current.params, current.language);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = '#090F1D';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#E2E8F0';
      context.font = '600 13px Inter, sans-serif';
      context.fillText(TITLES[moduleId]?.[current.language === 'hi' ? 1 : 0] || moduleId, 20, 27);
      context.fillStyle = '#94A3B8';
      context.font = '11px Inter, sans-serif';
      context.fillText(derived.direction, 20, 47);

      const margin = 24;
      const plotX = margin;
      const plotY = 76;
      const plotWidth = Math.max(20, width - margin * 2);
      const plotHeight = Math.max(100, height * 0.47);
      const isHindi = current.language === 'hi';
      const hasSpecializedView = drawSpecialized(
        context,
        moduleId,
        derived,
        current.params,
        width,
        plotY,
        plotHeight,
        elapsed,
        isHindi
      );
      if (!hasSpecializedView) {
        context.fillStyle = '#060B16';
        context.strokeStyle = '#1E293B';
        context.beginPath();
        context.roundRect(plotX, plotY, plotWidth, plotHeight, 10);
        context.fill();
        context.stroke();
        context.strokeStyle = 'rgba(71,85,105,0.42)';
        for (let i = 1; i < 5; i += 1) {
          const y = plotY + (plotHeight * i) / 5;
          context.beginPath();
          context.moveTo(plotX + 16, y);
          context.lineTo(plotX + plotWidth - 16, y);
          context.stroke();
        }
        const points = derived.series;
        const max = Math.max(1, ...points.map((point) => point.y));
        context.beginPath();
        points.forEach((point, index) => {
          const px = plotX + 16 + (index / Math.max(1, points.length - 1)) * (plotWidth - 32);
          const py = plotY + plotHeight - 16 - (point.y / max) * (plotHeight - 32);
          if (index === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        });
        context.strokeStyle = '#22D3EE';
        context.lineWidth = 2.5;
        context.stroke();
      }

      const cardY = plotY + plotHeight + 20;
      const gap = 10;
      const cardWidth = (width - margin * 2 - gap * 3) / 4;
      derived.values.forEach((value, index) => {
        const x = margin + index * (cardWidth + gap);
        context.fillStyle = '#111827';
        context.strokeStyle = '#1E293B';
        context.beginPath();
        context.roundRect(x, cardY, cardWidth, 58, 8);
        context.fill();
        context.stroke();
        context.fillStyle = '#94A3B8';
        context.font = '10px Inter, sans-serif';
        context.fillText(derived.stages[index % derived.stages.length], x + 8, cardY + 18, cardWidth - 16);
        context.fillStyle = '#F8FAFC';
        context.font = '600 11px Inter, sans-serif';
        context.fillText(String(value), x + 8, cardY + 40, cardWidth - 16);
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [moduleId, resetTick]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
}
