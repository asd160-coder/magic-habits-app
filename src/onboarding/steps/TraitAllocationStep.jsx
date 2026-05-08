import { Minus, Plus } from 'lucide-react'
import { TRAITS, TOTAL_TRAIT_POINTS } from '../../data/mockData'

export default function TraitAllocationStep({ traits, onUpdate }) {
  const used = Object.values(traits).reduce((sum, v) => sum + v, 0)
  const remaining = TOTAL_TRAIT_POINTS - used

  function increment(id) {
    if (remaining <= 0) return
    onUpdate({ ...traits, [id]: traits[id] + 1 })
  }

  function decrement(id) {
    if (traits[id] <= 0) return
    onUpdate({ ...traits, [id]: traits[id] - 1 })
  }

  const remainingColor =
    remaining === 0 ? 'text-emerald-400' : remaining <= 2 ? 'text-amber-400' : 'text-violet-400'

  return (
    <div className="pt-2 pb-2">
      <p className="text-[10px] font-black tracking-[0.25em] text-violet-400 uppercase mb-1">
        Step 2 of 5
      </p>
      <h2 className="text-2xl font-black text-white mb-1">Shape your magic.</h2>
      <p className="text-white/40 text-sm mb-4">
        Distribute <span className="text-white font-bold">7 orb points</span> across your traits.
        These define your creature's nature.
      </p>

      {/* Remaining indicator */}
      <div className={`
        flex items-center justify-between rounded-xl border px-4 py-3 mb-5
        ${remaining === 0
          ? 'bg-emerald-500/10 border-emerald-500/30'
          : 'bg-white/[0.04] border-white/[0.08]'
        }
      `}>
        <span className="text-white/50 text-sm font-medium">Points remaining</span>
        <div className="flex items-center gap-1.5">
          <span className={`text-2xl font-black ${remainingColor} tabular-nums`}>
            {remaining}
          </span>
          <span className={`text-xs font-bold ${remainingColor} opacity-60`}>/ {TOTAL_TRAIT_POINTS}</span>
        </div>
      </div>

      <div className="space-y-2">
        {TRAITS.map(({ id, emoji, desc }) => {
          const value = traits[id]
          const canAdd = remaining > 0
          const canRemove = value > 0

          return (
            <div
              key={id}
              className={`
                flex items-center gap-3 rounded-xl border px-3 py-3 transition-all duration-150
                ${value > 0
                  ? 'bg-violet-600/10 border-violet-500/25'
                  : 'bg-white/[0.03] border-white/[0.07]'
                }
              `}
            >
              <span className="text-xl w-7 text-center flex-shrink-0">{emoji}</span>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-black leading-none mb-0.5 ${value > 0 ? 'text-white' : 'text-white/60'}`}>
                  {id}
                </p>
                <p className="text-white/30 text-[11px]">{desc}</p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => decrement(id)}
                  disabled={!canRemove}
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all
                    ${canRemove
                      ? 'border-white/20 text-white/60 hover:border-white/40 hover:text-white active:scale-90'
                      : 'border-white/5 text-white/15 cursor-not-allowed'
                    }
                  `}
                >
                  <Minus size={12} />
                </button>

                <span className={`w-5 text-center font-black text-base tabular-nums
                  ${value > 0 ? 'text-violet-300' : 'text-white/20'}
                `}>
                  {value}
                </span>

                <button
                  onClick={() => increment(id)}
                  disabled={!canAdd}
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all
                    ${canAdd
                      ? 'border-violet-500/40 text-violet-400 hover:border-violet-400 hover:bg-violet-500/10 active:scale-90'
                      : 'border-white/5 text-white/15 cursor-not-allowed'
                    }
                  `}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
