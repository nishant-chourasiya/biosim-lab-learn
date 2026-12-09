import { Sparkles } from 'lucide-react';

export default function PlannedTopicWorkspace({ topic, subject, language }) {
  const isEnglish = language === 'en';

  return (
    <div className="mx-auto max-w-5xl">
      <section className="overflow-hidden rounded-3xl border border-[#1E293B] bg-[#111827]">
        <div className="border-b border-[#1E293B] bg-gradient-to-r from-cyan-500/10 via-transparent to-emerald-500/10 p-5 sm:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
            {subject.title[language]} · {isEnglish ? 'Planned topic' : 'नियोजित विषय'}
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {topic.title[language]}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
            {topic.description[language]}
          </p>
        </div>

        <div className="grid gap-5 p-5 sm:p-8 md:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {isEnglish ? 'Exam / concept focus' : 'परीक्षा / अवधारणा'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {topic.learningFocus[language]}
            </p>

            <h2 className="mb-2 mt-6 text-xs font-bold uppercase tracking-wider text-cyan-300">
              {isEnglish ? 'Planned adjustable parameters' : 'नियोजित समायोज्य पैरामीटर'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {topic.keyParameters.map((parameter) => (
                <span
                  key={parameter.en}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                >
                  {parameter[language]}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 sm:p-5">
            <Sparkles className="mb-3 h-5 w-5 text-cyan-300" />
            <h2 className="font-bold text-white">
              {isEnglish ? 'Interactive module in preparation' : 'इंटरैक्टिव मॉड्यूल तैयार हो रहा है'}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {isEnglish
                ? 'This topic is selected in the lab curriculum. Its simulation, live controls, and telemetry will appear here when the subject module is implemented.'
                : 'यह विषय लैब पाठ्यक्रम में चुना गया है। विषय मॉड्यूल लागू होने पर इसका सिमुलेशन, लाइव नियंत्रण और टेलीमेट्री यहाँ दिखाई देंगे।'}
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
