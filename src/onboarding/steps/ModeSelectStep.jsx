import { MODES } from '../../data/mockData'

export default function ModeSelectStep({ selected, onSelect }) {
  return (
    <div className="pt-2 pb-2">
      <p className="text-[10px] font-black tracking-[0.25em] text-violet-400 uppercase mb-1">
        Step 5 of 5
      </p>
      <h2 className="text-2xl font-black text-white mb-1">Choose your mode.</h2>
      <p className="text-white/40 text-sm mb-6">
        You can switch this later in settings.
      </p>

      <div className="space-y-3">
        {MODES.map((mode) => {
          const isSelected = selected === mode.id
          return (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              className={`
                w-full text-left p-5 rounded-2xl border transition-all duration-200 active:scale-[0.98]
                ${isSelected
                  ? 'bg-violet-600/15 border-violet-500/50 shadow-[0_0_25px_rgba(139,92,246,0.15)]'
                  : 'bg-white/[0.04] border-white/[0.08] hover:border-white/20'
                }
              `}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0 mt-0.5">{mode.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`font-black text-base ${isSelected ? 'text-white' : 'text-white/70'}`}>
                      {mode.label}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-violet-400 bg-violet-500/15 rounded-full px-2 py-0.5">
                        ✦ Selected
                      </span>
                    )}
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed">{mode.desc}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <p className="text-white/20 text-xs text-center mt-6">
        Not sure? Start with Student Mode. You can always upgrade.
      </p>
    </div>
  )
}
