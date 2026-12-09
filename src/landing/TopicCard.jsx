import { ArrowRight } from 'lucide-react';

export default function TopicCard({ topic, language, onLaunch }) {
  const isAvailable = topic.status === 'available';
  const parameters = topic.sliders?.length
    ? topic.sliders.map((slider) => slider.label?.[language] || slider.key)
    : (topic.keyParameters || []).map((parameter) => parameter[language]);
  const focus =
    topic.inBrief?.examTakeaway?.[language] ||
    topic.learningFocus?.[language] ||
    topic.description?.[language] ||
    '';

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`${language === 'en' ? (isAvailable ? 'Open in Lab' : 'Preview in Lab') : (isAvailable ? 'लैब में खोलें' : 'लैब में देखें')}: ${topic.title[language]}`}
      onClick={() => onLaunch(topic.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onLaunch(topic.id);
        }
      }}
      className="flex h-full min-w-0 cursor-pointer flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <span className="max-w-full break-words rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {topic.category?.[language] || topic.tier}
        </span>
        <span
          className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${
            isAvailable
              ? 'bg-emerald-500/10 text-emerald-300'
              : 'bg-amber-500/10 text-amber-300'
          }`}
        >
          {isAvailable
            ? language === 'en'
              ? 'Interactive'
              : 'इंटरैक्टिव'
            : language === 'en'
              ? 'Planned'
              : 'नियोजित'}
        </span>
      </div>

      <h4 className="min-w-0 break-words text-base font-bold leading-snug text-white">
        {topic.title[language]}
      </h4>

      <div className="mt-4">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
          {isAvailable
            ? language === 'en'
              ? 'Adjustable parameters'
              : 'समायोज्य पैरामीटर'
            : language === 'en'
              ? 'Planned parameters'
              : 'नियोजित पैरामीटर'}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {parameters.map((parameter) => (
            <span
              key={parameter}
              className="min-w-0 max-w-full break-words rounded-md border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300"
            >
              {parameter}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-slate-800 pt-3">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
          {language === 'en' ? 'NEET / Exam / Concept focus' : 'NEET / परीक्षा / अवधारणा'}
        </p>
        <p className="break-words text-xs leading-relaxed text-slate-400">{focus}</p>
      </div>

      <div className="mt-auto pt-4">
        <span
          aria-hidden="true"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
            isAvailable
              ? 'bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          {isAvailable ? (
            <>
              {language === 'en' ? 'Open in Lab' : 'लैब में खोलें'}
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              {language === 'en' ? 'Preview in Lab' : 'लैब में देखें'}
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </span>
      </div>
    </article>
  );
}
