import { ArrowRight, Boxes } from 'lucide-react';

export default function InteractiveShowcase({ topics, language, onLaunchTopic }) {
  const isEnglish = language === 'en';
  const showcaseTopics = topics.slice(0, 3);

  return (
    <section
      id="interactive-simulations"
      aria-labelledby="interactive-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
          {isEnglish ? 'Section 3 · Explore by doing' : 'खंड 3 · करके सीखें'}
        </p>
        <h2 id="interactive-heading" className="mt-2 text-3xl font-extrabold text-white">
          {isEnglish ? 'Interactive Simulations' : 'इंटरैक्टिव सिमुलेशन'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {isEnglish
            ? 'Change a parameter, watch the model respond, and compare the result with an exam-focused takeaway.'
            : 'पैरामीटर बदलें, मॉडल की प्रतिक्रिया देखें और परिणाम को परीक्षा-केंद्रित निष्कर्ष से जोड़ें।'}
        </p>
      </div>

      <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {showcaseTopics.map((topic) => (
          <article
            key={topic.id}
            role="button"
            tabIndex={0}
            aria-label={`${isEnglish ? 'Open interactive lab' : 'इंटरैक्टिव लैब खोलें'}: ${topic.title[language]}`}
            onClick={() => onLaunchTopic(topic.id)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onLaunchTopic(topic.id);
              }
            }}
            className="flex h-full min-w-0 cursor-pointer flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <Boxes className="h-5 w-5" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              {topic.category?.[language]}
            </p>
            <h3 className="mt-1 break-words text-lg font-bold text-white">
              {topic.title[language]}
            </h3>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">
              {topic.description[language]}
            </p>
            <span
              aria-hidden="true"
              className="mt-auto inline-flex w-full items-center justify-center gap-2 pt-4 text-sm font-bold text-cyan-200 hover:text-cyan-100"
            >
              {isEnglish ? 'Open interactive lab' : 'इंटरैक्टिव लैब खोलें'}
              <ArrowRight className="h-4 w-4" />
            </span>
          </article>
        ))}
        {showcaseTopics.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-700 p-5 text-sm text-slate-400 md:col-span-2 lg:col-span-3">
            {isEnglish
              ? 'Clear or adjust the catalog filters to see matching interactive labs.'
              : 'मिलते-जुलते इंटरैक्टिव लैब देखने के लिए कैटलॉग फ़िल्टर साफ़ करें या बदलें।'}
          </p>
        )}
      </div>
    </section>
  );
}
