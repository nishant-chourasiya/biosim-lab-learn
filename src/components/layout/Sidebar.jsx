import {
  HeartPulse,
  Zap,
  Droplets,
  Wind,
  FlaskConical,
  Orbit,
  TrendingUp,
  Sun,
  GitFork,
  Dna,
  FileCode2,
  ToggleRight,
  RefreshCw,
  Dumbbell,
  Filter,
  CheckCircle2,
  Circle,
  X,
  ArrowRight,
} from 'lucide-react';
import { TIER_GROUPS, TOPICS } from '../../modules/registry';
import { UI_STRINGS } from '../../data/uiStrings';
import { useBioSimStore } from '../../store/useBioSimStore';

const ICONS = {
  HeartPulse,
  Zap,
  Droplets,
  Wind,
  FlaskConical,
  Orbit,
  TrendingUp,
  Sun,
  GitFork,
  Dna,
  FileCode2,
  ToggleRight,
  RefreshCw,
  Dumbbell,
  Filter,
};

const ACCENT_STYLES = {
  coral: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
};

export default function Sidebar() {
  const {
    activeModule,
    setActiveModule,
    completedModules,
    language,
    sidebarOpen,
    setSidebarOpen,
  } = useBioSimStore();

  const t = UI_STRINGS[language];
  const progressPct = Math.round((completedModules.length / TOPICS.length) * 100);
  const nextUpTopic = TOPICS.find((topic) => !completedModules.includes(topic.id));

  if (!sidebarOpen) return null;

  const handleSelect = (id) => {
    setActiveModule(id);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
        onClick={() => setSidebarOpen(false)}
      />

      <aside className="fixed lg:static inset-y-0 left-0 z-40 w-80 shrink-0 min-h-0 border-r border-[#1E293B] bg-[#0D1526] flex flex-col pt-4 pb-5 px-3 overflow-hidden">
        <div className="flex items-center justify-between px-2 mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.modulesTitle}
          </h2>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-md p-1 text-slate-400 hover:text-white"
            aria-label="Close Sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div className="mx-1.5 mb-4 rounded-xl border border-[#1E293B] bg-[#111827] p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-slate-300">{t.completed}</span>
            <span className="font-mono font-bold text-emerald-400">
              {completedModules.length}/{TOPICS.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Tiered Topic List (1. Basic -> 2. Intermediate -> 3. Advance) */}
        <nav className="space-y-5 flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
          {TIER_GROUPS.map((tier) => {
            const tierTopics = TOPICS.filter((item) => item.tier === tier.id);
            return (
              <div key={tier.id} className="space-y-2">
                <div className="px-1.5">
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${tier.badgeColor}`}
                  >
                    {tier.title[language]}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {tierTopics.map((topic) => {
                    const Icon = ICONS[topic.iconName] || HeartPulse;
                    const isActive = activeModule === topic.id;
                    const isDone = completedModules.includes(topic.id);
                    const isNextUp = nextUpTopic?.id === topic.id;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleSelect(topic.id)}
                        className={`w-full shrink-0 text-left rounded-xl border p-2.5 transition group ${isActive
                            ? 'border-cyan-500/60 bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.12)]'
                            : 'border-[#1E293B] bg-[#111827]/70 hover:border-slate-600 hover:bg-[#162033]'
                          }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${ACCENT_STYLES[topic.accent] || ACCENT_STYLES.cyan
                              }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="min-w-0 break-words text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                {topic.order}. {topic.category[language]}
                              </span>
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                              ) : (
                                <Circle
                                  className={`h-3.5 w-3.5 shrink-0 ${isActive
                                      ? 'fill-cyan-600 text-white'
                                      : 'text-slate-600 group-hover:text-slate-400'
                                    }`}
                                />)}
                            </div>

                            <p
                              className={`mt-0.5 break-words text-xs font-semibold leading-snug ${isActive ? 'text-white' : 'text-slate-200'
                                }`}
                            >
                              {topic.title[language]}
                            </p>

                            {isNextUp && (
                              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/35 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                                <ArrowRight className="h-2.5 w-2.5" />
                                {t.nextUp}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
