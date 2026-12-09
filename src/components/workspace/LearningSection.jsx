import { useEffect, useState } from 'react';
import {
  BookOpen,
  Lightbulb,
  Scale,
  GraduationCap,
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { UI_STRINGS } from '../../data/uiStrings';

export default function LearningSection({
  topic,
  language,
  isCompleted,
  onMarkCompleted,
  activityComplete = true,
}) {
  const t = UI_STRINGS[language];
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [warningMsg, setWarningMsg] = useState('');

  // Reset local quiz state when switching topics
  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setWarningMsg('');
  }, [topic.id]);

  const handleSelect = (qIdx, optIdx) => {
    if (submitted) return;
    setWarningMsg('');
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheck = () => {
    if (Object.keys(answers).length < topic.quiz.length) {
      setWarningMsg(t.selectAllPrompt);
      return;
    }
    setSubmitted(true);
    setWarningMsg('');

    const correctCount = topic.quiz.reduce(
      (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    if (correctCount >= 2) {
      onMarkCompleted(topic.id);
    }
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setWarningMsg('');
  };

  const score = submitted
    ? topic.quiz.reduce(
        (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
        0
      )
    : 0;
  const quizLocked = Boolean(topic.activity) && !activityComplete;
  const realLifeExample =
    topic.realLifeExample?.[language] || topic.analogy?.[language] || '';

  const briefCards = [
    {
      key: 'whatHappens',
      title: t.whatHappens,
      text: topic.inBrief.whatHappens[language],
      icon: BookOpen,
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    },
    {
      key: 'whyItMatters',
      title: t.whyItMatters,
      text: topic.inBrief.whyItMatters[language],
      icon: Lightbulb,
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    },
    {
      key: 'homeostasis',
      title: t.homeostasis,
      text: topic.inBrief.homeostasis[language],
      icon: Scale,
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    },
    {
      key: 'examTakeaway',
      title: t.examTakeaway,
      text: topic.inBrief.examTakeaway[language],
      icon: GraduationCap,
      color: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    },
    ...(topic.inBrief.keyRules
      ? [
          {
            key: 'keyRules',
            title: t.keyRules,
            text: topic.inBrief.keyRules[language],
            icon: Scale,
            color: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
          },
        ]
      : []),
    ...(topic.inBrief.commonMistakes
      ? [
          {
            key: 'commonMistakes',
            title: t.commonMistakes,
            text: topic.inBrief.commonMistakes[language],
            icon: HelpCircle,
            color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
          },
        ]
      : []),
  ];

  return (
    <section className="mt-6 grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* In Brief Structured Learning */}
      <div className="xl:col-span-6 rounded-2xl border border-[#1E293B] bg-[#111827] p-5">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-4 w-4 text-cyan-400" />
          <h3 className="text-base font-bold text-white">{t.inBriefTitle}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {briefCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120]/70 p-3.5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-md border ${card.color}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-100">{card.title}</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">{card.text}</p>
              </div>
            );
          })}
        </div>
        {realLifeExample && (
          <div className="mt-3.5 rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-3.5">
            <h4 className="text-xs font-bold text-cyan-200">
              {language === 'hi' ? 'आसान उदाहरण' : 'Simple Example'}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {realLifeExample}
            </p>
          </div>
        )}
      </div>

      {/* Self-Check Quiz */}
      <div className="xl:col-span-6 rounded-2xl border border-[#1E293B] bg-[#111827] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-emerald-400" />
            <h3 className="text-base font-bold text-white">{t.quizTitle}</h3>
          </div>

          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.moduleCompletedBadge}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-400 mb-4">
          {quizLocked
            ? language === 'en'
              ? 'Complete the guided activity above to unlock this self-check quiz.'
              : 'स्व-जाँच क्विज़ खोलने के लिए ऊपर की मार्गदर्शित गतिविधि पूरी करें।'
            : t.quizSubtitle}
        </p>

        <div className="space-y-4">
          {topic.quiz.map((q, qIdx) => {
            const selected = answers[qIdx];
            const isCorrect = submitted && selected === q.correctIndex;

            return (
              <div
                key={`${topic.id}-q-${qIdx}`}
                className="rounded-xl border border-[#1E293B] bg-[#0B1120]/70 p-3.5"
              >
                <p className="text-xs sm:text-sm font-semibold text-slate-100 mb-2.5">
                  {qIdx + 1}. {q.question[language]}
                </p>

                <div className="space-y-1.5">
                  {q.options[language].map((opt, optIdx) => {
                    const checked = selected === optIdx;
                    let optionStyle =
                      'border-[#1E293B] bg-[#111827] text-slate-300 hover:border-slate-600';

                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle =
                          'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                      } else if (checked && optIdx !== q.correctIndex) {
                        optionStyle =
                          'border-rose-500/60 bg-rose-500/15 text-rose-200';
                      }
                    } else if (checked) {
                      optionStyle = 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200';
                    }

                    return (
                      <label
                        key={optIdx}
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition ${optionStyle}`}
                      >
                        <input
                          type="radio"
                          name={`quiz-${topic.id}-${qIdx}`}
                          checked={checked}
                          onChange={() => handleSelect(qIdx, optIdx)}
                          disabled={submitted || quizLocked}
                          className="accent-cyan-400"
                        />
                        <span className="flex-1">{opt}</span>
                        {submitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        )}
                        {submitted && checked && optIdx !== q.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                        )}
                      </label>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-2.5 rounded-lg border p-2.5 text-[11px] leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                        : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    <span className="font-bold mr-1">
                      {isCorrect ? t.correctLabel : t.incorrectLabel}:
                    </span>
                    {q.explanation[language]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {warningMsg && (
          <p className="mt-3 text-xs font-medium text-amber-400">{warningMsg}</p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={handleCheck}
              disabled={quizLocked}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:opacity-95 transition shadow-[0_0_16px_rgba(6,182,212,0.3)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t.checkAnswers}
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-lg border border-[#1E293B] bg-[#0B1120] px-3 py-1.5 text-xs font-bold">
                {t.scoreLabel}:{' '}
                <span className={score >= 2 ? 'text-emerald-400' : 'text-amber-400'}>
                  {score} / {topic.quiz.length}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#0B1120] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.retakeQuiz}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
