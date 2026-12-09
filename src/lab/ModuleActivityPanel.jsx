import { useMemo, useState } from 'react';
import { CheckCircle2, Clipboard, Download, Lightbulb, Play, Sparkles } from 'lucide-react';
import { computeModuleModel } from '../modules/registry';
import WebDevelopmentPractice from './WebDevelopmentPractice.jsx';

const EXECUTION_TRACES = {
  'data-structures-visualizer': ['read operation', 'compare node key', 'follow edge / update node'],
  'os-scheduler-memory': ['enqueue process', 'select policy / quantum', 'allocate page frame'],
  'networking-packet-flow': ['DNS lookup', 'TCP handshake', 'HTTP request → response'],
  'database-query-practice': ['parse SELECT / JOIN / WHERE', 'choose scan or B-tree', 'read matching blocks'],
  'compiler-design-simulator': ['source → tokens', 'tokens → AST → IR', 'optimize → target code'],
  'ai-ml-playground': ['predict from features', 'measure loss / gradient', 'update model parameters'],
};

export default function ModuleActivityPanel({
  topic,
  params,
  language,
  onComplete,
}) {
  const isEnglish = language === 'en';
  const [stepIndex, setStepIndex] = useState(0);
  const [prediction, setPrediction] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [notice, setNotice] = useState('');
  const model = useMemo(
    () => computeModuleModel(topic.id, params, language),
    [topic.id, params, language]
  );
  const activity = topic.activity;
  const isWebDevelopment = topic.subjectId === 'web-development';
  const steps = activity.steps[language];
  const executionTrace = activity.mode === 'practice'
    ? EXECUTION_TRACES[topic.id]
    : null;
  const modelDirection =
    model.derived.direction ||
    (model.derived.pH !== undefined
      ? `${isEnglish ? 'Solution pH' : 'विलयन pH'} ${model.derived.pH.toFixed(2)}`
      : model.telemetry[0]?.value || '');
  const primaryValue =
    model.derived.currentValue || model.telemetry[0]?.value || '';
  const report = [
    `${topic.title[language]} — ${isEnglish ? 'Lab report' : 'प्रयोगशाला रिपोर्ट'}`,
    activity.reportSummary[language],
    `${isEnglish ? 'Activity steps' : 'गतिविधि चरण'}:`,
    ...steps.map((step, index) => `${index + 1}. ${step}`),
    `${isEnglish ? 'Model readout' : 'मॉडल परिणाम'}: ${modelDirection}; ${primaryValue}`,
    `${isEnglish ? 'Telemetry' : 'टेलीमेट्री'}: ${model.telemetry.map(({ label, value }) => `${label} ${value}`).join(' | ')}`,
    `${isEnglish ? 'Prediction' : 'पूर्वानुमान'}: ${prediction.trim() || (isEnglish ? 'Not recorded' : 'दर्ज नहीं')}`,
  ].join('\n');

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setNotice(isEnglish ? 'Lab report copied.' : 'प्रयोगशाला रिपोर्ट कॉपी हुई।');
    } catch (error) {
      console.error('Unable to copy lab report', error);
      setNotice(isEnglish ? 'Copy failed. Use Download report instead.' : 'कॉपी विफल। रिपोर्ट डाउनलोड करें।');
    }
  };

  const downloadReport = () => {
    const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${topic.id}-lab-report.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice(isEnglish ? 'Lab report downloaded.' : 'प्रयोगशाला रिपोर्ट डाउनलोड हुई।');
  };

  const finishActivity = () => {
    onComplete();
    setNotice(isEnglish ? 'Activity complete. The self-check quiz is unlocked.' : 'गतिविधि पूरी। स्व-जाँच क्विज़ खुल गया।');
  };

  return (
    <section className="mt-5 rounded-2xl border border-cyan-500/20 bg-[#111827] p-4 sm:p-5" aria-labelledby="guided-activity-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-cyan-200">
            <Sparkles className="h-4 w-4" />
            <h2 id="guided-activity-title" className="text-sm font-bold">
              {activity.mode === 'practice'
                ? isEnglish ? 'Interactive code & logic practice' : 'इंटरैक्टिव कोड और लॉजिक अभ्यास'
                : isEnglish ? 'Guided virtual experiment' : 'मार्गदर्शित आभासी प्रयोग'}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {isEnglish
              ? 'Run the steps, make a prediction, then compare it with the live model.'
              : 'चरण चलाएँ, पूर्वानुमान दें और उसे लाइव मॉडल से तुलना करें।'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={copyReport} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50">
            <Clipboard className="h-3.5 w-3.5" />{isEnglish ? 'Copy report' : 'रिपोर्ट कॉपी'}
          </button>
          <button type="button" onClick={downloadReport} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50">
            <Download className="h-3.5 w-3.5" />{isEnglish ? 'Download report' : 'रिपोर्ट डाउनलोड'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          {isWebDevelopment && (
            <WebDevelopmentPractice
              topic={topic}
              derived={model.derived}
              language={language}
            />
          )}
          {executionTrace && (
            <div className="mb-3 rounded-xl border border-violet-500/20 bg-slate-950/70 p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                {isEnglish ? 'Step execution trace' : 'चरण निष्पादन ट्रेस'}
              </p>
              <pre className="overflow-x-auto text-xs leading-6 text-slate-300">
                {executionTrace.map((line, index) => (
                  <span key={line} className={`block rounded px-2 ${index === Math.min(stepIndex, executionTrace.length - 1) ? 'bg-violet-500/15 text-violet-100' : ''}`}>
                    {`${index + 1}  ${line}`}
                  </span>
                ))}
              </pre>
            </div>
          )}
          <ol className="space-y-2">
            {steps.map((step, index) => (
              <li key={step} className={`flex items-start gap-3 rounded-xl border p-3 text-xs ${index < stepIndex ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-100' : index === stepIndex ? 'border-cyan-500/40 bg-cyan-500/5 text-slate-100' : 'border-slate-800 bg-slate-950/40 text-slate-400'}`}>
                <span className="mt-0.5 shrink-0">
                  {index < stepIndex ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <span className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-600 text-[9px]">{index + 1}</span>}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          {stepIndex < steps.length ? (
            <button type="button" onClick={() => setStepIndex((index) => index + 1)} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300">
              <Play className="h-3.5 w-3.5" />{isEnglish ? 'Run next step' : 'अगला चरण चलाएँ'}
            </button>
          ) : (
            <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs text-emerald-200">
              <p className="font-semibold">{activity.challenge[language]}</p>
              <textarea value={prediction} onChange={(event) => setPrediction(event.target.value)} rows={2} placeholder={isEnglish ? 'Write your prediction or reasoning…' : 'अपना पूर्वानुमान या तर्क लिखें…'} className="mt-2 w-full resize-y rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-slate-100 outline-none focus:border-emerald-400/60" />
              <button type="button" disabled={!prediction.trim()} onClick={() => setShowResult(true)} className="mt-2 rounded-lg border border-emerald-500/40 px-3 py-2 text-xs font-bold text-emerald-100 disabled:cursor-not-allowed disabled:opacity-50">
                {isEnglish ? 'Compare with model' : 'मॉडल से तुलना करें'}
              </button>
              {showResult && (
                <p className="mt-2 rounded-lg bg-slate-950/70 p-2 leading-relaxed text-slate-200" aria-live="polite">
                  {isEnglish ? 'Model result' : 'मॉडल परिणाम'}: <strong>{modelDirection}</strong> · {primaryValue}. {activity.tutorHint[language]}
                </p>
              )}
              {showResult && <button type="button" onClick={finishActivity} className="mt-3 rounded-lg bg-emerald-400 px-3 py-2 text-xs font-bold text-slate-950">{isEnglish ? 'Finish activity & unlock quiz' : 'गतिविधि पूरी करें और क्विज़ खोलें'}</button>}
            </div>
          )}
        </div>

        <aside className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5">
          <div className="flex items-center gap-2 text-amber-200">
            <Lightbulb className="h-4 w-4" />
            <h3 className="text-xs font-bold">
              {isWebDevelopment
                ? isEnglish ? 'AI code / architecture review' : 'AI कोड / आर्किटेक्चर समीक्षा'
                : isEnglish ? 'AI tutor tip' : 'AI tutor सुझाव'}
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">{activity.tutorHint[language]}</p>
          <p className="mt-4 text-[10px] leading-relaxed text-slate-500">
            {isEnglish
              ? 'This is an in-app, rule-based learning hint; no external AI service is connected.'
              : 'यह ऐप के भीतर नियम-आधारित अध्ययन संकेत है; कोई बाहरी AI सेवा जुड़ी नहीं है।'}
          </p>
          {notice && <p role="status" className="mt-3 text-xs text-cyan-200">{notice}</p>}
        </aside>
      </div>
    </section>
  );
}
