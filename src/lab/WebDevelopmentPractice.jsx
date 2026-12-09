import { useState } from 'react';
import { CheckCircle2, Code2, MonitorPlay, Play, RotateCcw } from 'lucide-react';

const PREVIEW_NODES = {
  'html-playground': ['header', 'nav', 'main', 'article', 'footer'],
  'react-component-builder': ['App', 'Header', 'Counter', 'List'],
  'api-integration-lab': ['Client', 'Gateway', 'Service', 'Response'],
  'authentication-simulator': ['Identity', 'Token', 'Authorize', 'Resource'],
  'mern-stack-project-lab': ['React', 'Express / Node', 'MongoDB'],
  'docker-deployment-lab': ['Build', 'Image', 'Container'],
  'cicd-pipeline-simulator': ['Commit', 'Test', 'Build', 'Canary', 'Promote'],
  'system-design-playground': ['Client', 'Cache', 'Queue', 'Service', 'Replicas'],
  'rest-vs-websockets-lab': ['Client', 'Polling / Socket', 'Update Service', 'Clients'],
  'web-security-cors-csrf': ['Origin policy', 'CSRF check', 'Rate limiter', 'Resource'],
};

const CODE_CHECKS = {
  'html-playground': [/<main\b/i, /<h1\b/i, /aria-|<nav\b/i],
  'css-sandbox': [/display\s*:\s*(grid|flex)/i, /gap\s*:/i, /min-width|auto-fit|minmax/i],
  'javascript-practice': [/Promise/i, /setTimeout/i, /\b(const|let)\b/i],
  'react-component-builder': [/useState/i, /setCount/i, /props|label/i],
  'api-integration-lab': [/fetch|request/i, /response\.ok|status/i, /signal|timeout|retry/i],
  'authentication-simulator': [/authenticate|login/i, /verifyToken|validateToken/i, /canAccess|authorize/i],
  'mern-stack-project-lab': [/React/i, /Express/i, /MongoDB/i],
  'docker-deployment-lab': [/^\s*FROM\s/m, /^\s*COPY\s/m, /HEALTHCHECK|^\s*CMD\s/m],
  'cicd-pipeline-simulator': [/test/i, /build/i, /canary|rollback/i],
  'system-design-playground': [/cache/i, /queue/i, /replica|failure/i],
  'rest-vs-websockets-lab': [/polling/i, /websocket/i, /backpressure|authenticate/i],
  'web-security-cors-csrf': [/allowedOrigin/i, /validRequestIntent/i, /exceedsRateLimit|429/i],
};

function Preview({ topic, derived, language, codeLines }) {
  const isEnglish = language === 'en';
  const nodes = PREVIEW_NODES[topic.id];
  const labels = derived.values;

  if (topic.id === 'css-sandbox') {
    const columns = Math.max(1, Math.min(4, derived.columns));
    const display = derived.layoutMode === 0 ? 'flex' : 'grid';
    return (
      <div>
        <p className="mb-2 text-[10px] text-slate-400">
          {isEnglish ? 'Responsive card layout' : 'Responsive card layout'} · {labels[2]}
        </p>
        <div
          className="grid gap-2 rounded-lg border border-slate-700 bg-slate-950 p-3"
          style={{
            display,
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: `${Math.min(derived.metrics[1], 32) / 4}px`,
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="rounded border border-cyan-500/30 bg-cyan-500/10 p-2 text-center text-[10px] text-cyan-100">
              {isEnglish ? 'Card' : 'Card'} {item}
            </div>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-slate-400">
          {isEnglish ? 'Box model depth' : 'Box model depth'}: margin → border → padding → content
        </p>
      </div>
    );
  }

  if (topic.id === 'javascript-practice') {
    return (
      <div className="space-y-2">
        {(isEnglish ? ['Synchronous stack', 'Promise microtasks', 'Timer tasks'] : ['Synchronous stack', 'Promise microtasks', 'Timer tasks']).map((item, index) => (
          <div key={item} className={`rounded-lg border p-2 text-xs ${index === 0 ? 'border-cyan-500/30 bg-cyan-500/10' : 'border-violet-500/20 bg-violet-500/5'}`}>
            <span className="font-semibold text-slate-100">{item}</span>
            <span className="ml-2 text-slate-400">{index === 0 ? labels[2] : labels[0]}</span>
          </div>
        ))}
        <p className="text-[10px] text-slate-400">{isEnglish ? 'Closure scopes retained' : 'सुरक्षित closure scopes'}: {labels[1]}</p>
      </div>
    );
  }

  if (topic.id === 'html-playground') {
    return (
      <div className="space-y-1.5">
        {nodes.map((node, index) => (
          <div key={node} className="rounded border border-cyan-500/20 bg-slate-950 px-2 py-1 text-[10px] text-cyan-100" style={{ marginLeft: `${index * 10}px` }}>
            &lt;{node}&gt; {index === 0 ? `· ${labels[0]}` : ''}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-32 flex-wrap items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-950 p-3">
      {nodes.map((node, index) => (
        <div key={node} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-center text-[10px] font-semibold text-emerald-100">
          {node}
          <span className="mt-1 block text-[9px] font-normal text-slate-400">
            {index === 0 ? labels[0] : index === nodes.length - 1 ? labels[3] : labels[1]}
          </span>
        </div>
      ))}
      <p className="basis-full text-center text-[10px] text-slate-500">
        {isEnglish ? 'Preview uses the live model; draft lines' : 'Preview live model उपयोग करता है; draft पंक्तियाँ'}: {codeLines}
      </p>
    </div>
  );
}

export default function WebDevelopmentPractice({ topic, derived, language }) {
  const isEnglish = language === 'en';
  const activity = topic.activity;
  const [code, setCode] = useState(activity.starterCode);
  const [checked, setChecked] = useState([]);
  const [checkResults, setCheckResults] = useState(null);
  const checks = activity.projectChecks[language];
  const codeLines = code.split(/\r?\n/).length;

  const runChecks = () => {
    setCheckResults(CODE_CHECKS[topic.id].map((pattern) => pattern.test(code)));
  };

  const toggleCheck = (index) => {
    setChecked((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
    setCheckResults(null);
  };

  return (
    <section className="mb-4 rounded-xl border border-violet-500/20 bg-slate-950/50 p-3" aria-label={isEnglish ? 'Web development code practice' : 'वेब डेवलपमेंट कोड अभ्यास'}>
      <div className="mb-3 flex items-center gap-2 text-violet-200">
        <Code2 className="h-4 w-4" />
        <h3 className="text-xs font-bold">{isEnglish ? 'Code practice & live preview' : 'कोड अभ्यास और live preview'}</h3>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`web-code-${topic.id}`} className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {isEnglish ? 'Editable starter' : 'बदलने योग्य starter'}
          </label>
          <textarea
            id={`web-code-${topic.id}`}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={7}
            spellCheck={false}
            className="w-full resize-y rounded-lg border border-slate-700 bg-[#070B14] p-3 font-mono text-[11px] leading-5 text-emerald-100 outline-none focus:border-violet-400/60"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={runChecks} className="inline-flex items-center gap-1.5 rounded-lg bg-violet-400 px-3 py-2 text-[10px] font-bold text-slate-950 hover:bg-violet-300">
              <Play className="h-3 w-3" />{isEnglish ? 'Run lab checks' : 'लैब जाँच चलाएँ'}
            </button>
            <button type="button" onClick={() => { setCode(activity.starterCode); setCheckResults(null); }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-[10px] font-semibold text-slate-300 hover:border-slate-500">
              <RotateCcw className="h-3 w-3" />{isEnglish ? 'Reset starter' : 'Starter रीसेट'}
            </button>
          </div>
          <p className="mt-2 text-[10px] text-slate-500">
            {isEnglish ? 'This safe practice panel simulates checks; it does not execute submitted code.' : 'यह सुरक्षित अभ्यास panel checks simulate करता है; जमा किया गया code execute नहीं करता।'}
          </p>
        </div>
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <MonitorPlay className="h-3.5 w-3.5" />{isEnglish ? 'Live model preview' : 'Live model preview'}
          </div>
          <Preview topic={topic} derived={derived} language={language} codeLines={codeLines} />
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/60 p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
            {isEnglish ? 'Project / assignment checks' : 'प्रोजेक्ट / असाइनमेंट जाँच'}
          </h4>
          <span className="text-[10px] text-cyan-200">
            {checked.length} / {checks.length} {isEnglish ? 'requirements reviewed' : 'आवश्यकताएँ जाँची गईं'}
          </span>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {checks.map((check, index) => (
            <label key={check} className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-2 text-[10px] leading-relaxed text-slate-300">
              <input type="checkbox" checked={checked.includes(index)} onChange={() => toggleCheck(index)} className="mt-0.5 accent-emerald-400" />
              <span>{checked.includes(index) && <CheckCircle2 className="mr-1 inline h-3 w-3 text-emerald-300" />}{check}</span>
            </label>
          ))}
        </div>
        {checkResults && (
          <div className="mt-3 space-y-1" role="status" aria-live="polite">
            {checkResults.map((passed, index) => (
              <p key={index} className={`text-[10px] ${passed ? 'text-emerald-300' : 'text-amber-300'}`}>
                {passed ? '✓' : '•'} {isEnglish ? `Code check ${index + 1}` : `कोड जाँच ${index + 1}`}: {checks[index]}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
