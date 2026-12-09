import { SUBJECTS } from '../data/subjects.js';

const ALL_SUBJECTS = {
  id: 'all',
  title: { en: 'All Subjects', hi: 'सभी विषय' },
};

export default function SubjectSwitcher({ activeSubject, language, onChange }) {
  const options = [ALL_SUBJECTS, ...SUBJECTS];

  return (
    <nav
      aria-label={language === 'en' ? 'Choose a subject' : 'विषय चुनें'}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      role="tablist"
    >
      {options.map((subject) => {
        const isActive = activeSubject === subject.id;

        return (
          <button
            key={subject.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(subject.id)}
            className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
              isActive
                ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.12)]'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
            }`}
          >
            {subject.title[language]}
          </button>
        );
      })}
    </nav>
  );
}
