import { Activity } from 'lucide-react';
import { UI_STRINGS } from '../../data/uiStrings';

const ACCENT_BORDER = {
  cyan: 'border-l-cyan-400',
  emerald: 'border-l-emerald-400',
  coral: 'border-l-rose-400',
  amber: 'border-l-amber-400',
};

const STATUS_BADGE = {
  optimal: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  normal: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  critical: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export default function TelemetryGrid({ telemetry, language }) {
  const t = UI_STRINGS[language];

  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Activity className="h-3.5 w-3.5 text-cyan-400" />
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {t.liveTelemetry}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {telemetry.map((metric) => (
          <div
            key={metric.id}
            className={`rounded-xl border border-[#1E293B] border-l-4 ${
              ACCENT_BORDER[metric.accent] || ACCENT_BORDER.cyan
            } bg-[#111827] p-3 transition`}
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[11px] font-medium text-slate-400 truncate">
                {metric.label}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-lg sm:text-xl font-bold font-mono text-white tracking-tight">
                {metric.value}
              </span>
              {metric.unit && (
                <span className="text-[11px] font-mono text-slate-400">{metric.unit}</span>
              )}
            </div>

            <div className="mt-1.5">
              <span
                className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                  STATUS_BADGE[metric.status] || STATUS_BADGE.normal
                }`}
              >
                {t.statusLabels[metric.status] || metric.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
