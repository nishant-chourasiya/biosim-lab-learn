import { ArrowRight, FlaskConical } from 'lucide-react';

const PROJECTS = [
  {
    topicId: 'chemical-equilibrium',
    title: { en: 'Map a reaction shift', hi: 'अभिक्रिया बदलाव का मानचित्र बनाएँ' },
    steps: {
      en: ['Choose an equilibrium scenario', 'Change temperature or pressure', 'Explain the new direction'],
      hi: ['साम्य परिदृश्य चुनें', 'तापमान या दबाव बदलें', 'नई दिशा समझाएँ'],
    },
  },
  {
    topicId: 'db-indexing-queries',
    title: { en: 'Investigate a slow query', hi: 'धीमी क्वेरी की जाँच करें' },
    steps: {
      en: ['Set table size and read mix', 'Compare scan and index cost', 'Choose the trade-off to test'],
      hi: ['टेबल आकार और read mix चुनें', 'Scan और index लागत तुलना करें', 'जाँचने के लिए संतुलन चुनें'],
    },
  },
  {
    topicId: 'caching-load-balancing',
    title: { en: 'Design a traffic cache', hi: 'ट्रैफ़िक कैश डिज़ाइन करें' },
    steps: {
      en: ['Set incoming request volume', 'Tune cache hit ratio', 'Balance origin load and latency'],
      hi: ['आने वाले अनुरोध चुनें', 'Cache hit ratio समायोजित करें', 'Origin load और latency संतुलित करें'],
    },
  },
];

export default function RealProjectsSection({ topics, language, onLaunchTopic }) {
  const isEnglish = language === 'en';
  const availableProjects = PROJECTS.filter((project) =>
    topics.some((topic) => topic.id === project.topicId)
  );

  return (
    <section
      id="real-projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-40 py-10"
    >
      <div className="mb-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-300">
          {isEnglish ? 'Section 8 · Apply what you learn' : 'खंड 8 · सीख को लागू करें'}
        </p>
        <h2 id="projects-heading" className="mt-2 text-3xl font-extrabold text-white">
          {isEnglish ? 'Real Projects & Labs' : 'वास्तविक प्रोजेक्ट और लैब'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {isEnglish
            ? 'Small, guided workflows turn each interactive topic into a practical investigation.'
            : 'छोटे मार्गदर्शित workflow हर इंटरैक्टिव विषय को व्यावहारिक जाँच में बदलते हैं।'}
        </p>
      </div>

      <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {availableProjects.map((project) => {
          const topic = topics.find((item) => item.id === project.topicId);
          return (
            <article
              key={project.topicId}
              role="button"
              tabIndex={0}
              aria-label={`${isEnglish ? 'Start this lab' : 'यह लैब शुरू करें'}: ${project.title[language]}`}
              onClick={() => onLaunchTopic(project.topicId)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onLaunchTopic(project.topicId);
                }
              }}
              className="flex h-full min-w-0 cursor-pointer flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              <div className="mb-4 inline-flex w-fit rounded-xl bg-rose-400/10 p-2.5 text-rose-300">
                <FlaskConical className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {topic.title[language]}
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">
                {project.title[language]}
              </h3>
              <ol className="mt-4 flex-1 list-inside list-decimal space-y-2 text-xs leading-relaxed text-slate-400">
                {project.steps[language].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <span
                aria-hidden="true"
                className="mt-auto inline-flex w-full items-center justify-center gap-2 pt-5 text-sm font-bold text-cyan-200 hover:text-cyan-100"
              >
                {isEnglish ? 'Start this lab' : 'यह लैब शुरू करें'}
                <ArrowRight className="h-4 w-4" />
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
