import { BookOpenText, Boxes, FlaskConical, ListChecks } from 'lucide-react';

const PILLARS = [
  {
    icon: Boxes,
    title: { en: '2D + 3D cause and effect', hi: '2D + 3D कारण और प्रभाव' },
    description: {
      en: 'See how changing a parameter changes the system, graph, or model.',
      hi: 'पैरामीटर बदलने से सिस्टम, ग्राफ़ या मॉडल पर पड़ने वाला असर देखें।',
    },
    color: 'text-cyan-300 bg-cyan-400/10',
  },
  {
    icon: FlaskConical,
    title: { en: 'Scenario and trap presets', hi: 'परिदृश्य और ट्रैप प्रीसेट' },
    description: {
      en: 'Compare normal, extreme, and exam-trap conditions side by side.',
      hi: 'सामान्य, चरम और परीक्षा के ट्रैप वाली स्थितियों की तुलना करें।',
    },
    color: 'text-amber-300 bg-amber-400/10',
  },
  {
    icon: BookOpenText,
    title: { en: 'Concise In Brief revision', hi: 'संक्षिप्त In Brief दोहराव' },
    description: {
      en: 'Review what happens, why it matters, and the exam takeaway.',
      hi: 'क्या होता है, यह क्यों ज़रूरी है और परीक्षा का मुख्य बिंदु दोहराएँ।',
    },
    color: 'text-emerald-300 bg-emerald-400/10',
  },
  {
    icon: ListChecks,
    title: { en: 'Self-check MCQs', hi: 'स्व-जाँच MCQ' },
    description: {
      en: 'Test understanding with explanations and track completed Biology modules.',
      hi: 'व्याख्या सहित प्रश्नों से समझ जाँचें और पूरे किए गए Biology मॉड्यूल देखें।',
    },
    color: 'text-violet-300 bg-violet-400/10',
  },
];

export default function LearningPillars({ language }) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-[#101827] p-5 sm:p-8">
      <div className="mb-6 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
          {language === 'en' ? 'Learn actively' : 'सक्रिय रूप से सीखें'}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {language === 'en'
            ? 'Why this helps exam and concept mastery'
            : 'यह परीक्षा और अवधारणाओं में महारत कैसे दिलाता है'}
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, description, color }) => (
          <article
            key={title.en}
            className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
          >
            <div className={`mb-4 inline-flex rounded-xl p-2.5 ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-slate-100">{title[language]}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {description[language]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
