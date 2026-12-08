import { Sliders, Sparkles } from 'lucide-react';
import { UI_STRINGS } from '../../data/uiStrings';

export default function ParameterControls({
  topic,
  params,
  language,
  onParamChange,
  onApplyPreset,
}) {
  const t = UI_STRINGS[language];

  return (
    <div className="flex flex-col gap-4">
      {/* Parameter Sliders Card */}
      <div className="rounded-2xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/30">
            <Sliders className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <h3 className="text-sm font-bold text-white">{t.liveParameters}</h3>
        </div>

        <div className="space-y-5">
          {topic.sliders.map((slider) => {
            const val = params[slider.key];
            const pct = ((val - slider.min) / (slider.max - slider.min)) * 100;
            const displayVal = slider.formatValue
              ? slider.formatValue(val, language)
              : `${val} ${slider.unit}`;

            return (
              <div key={slider.key} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`slider-${topic.id}-${slider.key}`}
                    className="text-xs font-semibold text-slate-200"
                  >
                    {slider.label[language]}
                  </label>
                  <span className="rounded-md bg-[#0B1120] border border-[#1E293B] px-2 py-0.5 text-xs font-mono font-bold text-cyan-300">
                    {displayVal}
                  </span>
                </div>

                <input
                  id={`slider-${topic.id}-${slider.key}`}
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={val}
                  onChange={(e) => onParamChange(slider.key, parseFloat(e.target.value))}
                  className="bio-slider"
                  style={{
                    background: `linear-gradient(to right, #06b6d4 0%, #06b6d4 ${pct}%, #1e293b ${pct}%, #1e293b 100%)`,
                  }}
                />

                <p className="text-[11px] leading-relaxed text-slate-400">
                  {slider.description[language]}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* "Try This" Experiments Card */}
      <div className="rounded-2xl border border-[#1E293B] bg-[#111827] p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-1">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <h3 className="text-sm font-bold text-white">{t.tryThisTitle}</h3>
        </div>
        <p className="text-[11px] text-slate-400 mb-3.5">{t.tryThisSubtitle}</p>

        <div className="space-y-2.5">
          {topic.presets.map((preset) => {
            const isMatched = Object.entries(preset.values).every(
              ([k, v]) => Math.abs((params[k] ?? 0) - v) < 0.001
            );

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset.values)}
                className={`w-full text-left rounded-xl border p-3 transition ${
                  isMatched
                    ? 'border-emerald-500/60 bg-emerald-500/10'
                    : 'border-[#1E293B] bg-[#0B1120]/70 hover:border-cyan-500/40 hover:bg-[#162033]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-100">
                    {preset.title[language]}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isMatched
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {preset.badge[language]}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  {preset.description[language]}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
