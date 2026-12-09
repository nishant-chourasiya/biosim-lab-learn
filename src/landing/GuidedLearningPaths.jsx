import { ArrowRight, Route } from 'lucide-react';
import { SUBJECTS } from '../data/subjects.js';
import { getTopicLevel } from '../data/catalogFilters.js';

const LEVELS = [
  { id: 'beginner', en: 'Beginner', hi: 'शुरुआती' },
  { id: 'intermediate', en: 'Intermediate', hi: 'मध्यम' },
  { id: 'advanced', en: 'Advanced', hi: 'उन्नत' },
];

export default function GuidedLearningPaths({ topics, language, onLaunchTopic }) {
  const isEnglish = language === 'en';
  const subjectsWithTopics = SUBJECTS.filter((subject) =>
    topics.some((topic) => topic.subjectId === subject.id)
  );

  return (
    <section
      id="guided-learning-paths"
      aria-labelledby="paths-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
          {isEnglish ? 'Section 4 · Build your foundations' : 'खंड 4 · बुनियाद से आगे बढ़ें'}
        </p>
        <h2 id="paths-heading" className="mt-2 text-3xl font-extrabold text-white">
          {isEnglish ? 'Guided Learning Paths' : 'मार्गदर्शित अध्ययन पथ'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {isEnglish
            ? 'Move from core concepts to deeper systems and applied labs at a pace that fits the subject.'
            : 'विषय के अनुसार मूल अवधारणाओं से गहरी प्रणालियों और व्यावहारिक लैब तक आगे बढ़ें।'}
        </p>
      </div>

      <div className="grid items-stretch gap-4 lg:grid-cols-2">
        {subjectsWithTopics.map((subject) => {
          const subjectTopics = topics.filter((topic) => topic.subjectId === subject.id);
          return (
            <article
              key={subject.id}
              className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
            >
              <div className="flex items-start gap-3">
                <span className="rounded-xl bg-emerald-400/10 p-2.5 text-emerald-300">
                  <Route className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-white">{subject.title[language]}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {subject.learningFocus[language]}
                  </p>
                </div>
              </div>
              <ol className="mt-5 space-y-3">
                {LEVELS.map((level, index) => {
                  const levelTopics = subjectTopics.filter(
                    (topic) => getTopicLevel(topic) === level.id
                  );
                  const recommended = levelTopics[0];
                  return (
                    <li
                      key={level.id}
                      role={recommended ? 'button' : undefined}
                      tabIndex={recommended ? 0 : undefined}
                      aria-label={
                        recommended
                          ? `${isEnglish ? 'Open' : 'खोलें'} ${recommended.title[language]}`
                          : undefined
                      }
                      onClick={() =>
                        recommended && onLaunchTopic(recommended.id)
                      }
                      onKeyDown={(event) => {
                        if (
                          recommended &&
                          (event.key === 'Enter' || event.key === ' ')
                        ) {
                          event.preventDefault();
                          onLaunchTopic(recommended.id);
                        }
                      }}
                      className={`flex min-w-0 items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3 ${
                        recommended
                          ? 'cursor-pointer transition hover:border-cyan-400/40 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70'
                          : ''
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-300">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-200">
                          {level[language]}
                        </p>
                        <p className="break-words text-[11px] text-slate-500">
                          {recommended
                            ? recommended.title[language]
                            : isEnglish
                              ? 'More lessons coming soon'
                              : 'और पाठ जल्द उपलब्ध होंगे'}
                        </p>
                      </div>
                      {recommended && (
                        <span aria-hidden="true" className="shrink-0 rounded-lg p-2 text-cyan-300">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })}
      </div>
    </section>
  );
}
