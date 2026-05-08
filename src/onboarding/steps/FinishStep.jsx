import { ANIMALS, TRAITS, MODES, COMPANION_NAMES, HABIT_LABELS } from '../../data/mockData'

function TopTraits({ traits }) {
  const sorted = Object.entries(traits)
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)

  if (sorted.length === 0) return null

  return (
    <div className="flex flex-wrap gap-1.5">
      {sorted.map(([id, val]) => {
        const trait = TRAITS.find((t) => t.id === id)
        return (
          <span key={id} className="flex items-center gap-1 bg-violet-500/10 border border-violet-500/20 rounded-full px-2.5 py-1">
            <span className="text-xs">{trait?.emoji}</span>
            <span className="text-violet-300 text-[11px] font-bold">{id}</span>
            <span className="text-violet-400/50 text-[10px]">×{val}</span>
          </span>
        )
      })}
    </div>
  )
}

export default function FinishStep({ data }) {
  const animal = ANIMALS.find((a) => a.type === data.animal)
  const companionName = COMPANION_NAMES[data.animal] ?? 'Companion'
  const mode = MODES.find((m) => m.id === data.mode)
  const filledGoals = data.goals.filter((g) => g.trim().length > 0)
  const weakestLabel = HABIT_LABELS[data.weakestHabit] ?? data.weakestHabit

  return (
    <div className="pt-4 pb-2">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">{animal?.emoji ?? '✦'}</div>
        <p className="text-[10px] font-black tracking-[0.3em] text-violet-400 uppercase mb-2">
          Your journey begins
        </p>
        <h2 className="text-3xl font-black text-white mb-2">
          You're ready.
        </h2>
        <p className="text-white/40 text-sm">
          {companionName} the {data.animal} is waiting for you.
        </p>
      </div>

      <div className="space-y-3">
        {/* Companion */}
        <div className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
          <span className="text-2xl">{animal?.emoji}</span>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-0.5">Companion</p>
            <p className="text-white font-black text-sm">{companionName} the {data.animal}</p>
          </div>
        </div>

        {/* Traits */}
        <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2">Top Traits</p>
          <TopTraits traits={data.traits} />
        </div>

        {/* Weakest habit */}
        <div className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
          <span className="text-lg">🎯</span>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-0.5">Focus Habit</p>
            <p className="text-white font-black text-sm">{weakestLabel} — extra support on</p>
          </div>
        </div>

        {/* Mode */}
        <div className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
          <span className="text-lg">{mode?.emoji}</span>
          <div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-0.5">Mode</p>
            <p className="text-white font-black text-sm">{mode?.label}</p>
          </div>
        </div>

        {/* Goals */}
        {filledGoals.length > 0 && (
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3">
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2">Your Goals</p>
            <ul className="space-y-1">
              {filledGoals.map((g, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-violet-400 text-xs mt-0.5">✦</span>
                  <span className="text-white/70 text-sm">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-center text-white/20 text-xs mt-6 leading-relaxed">
        Complete your 3 daily habits to power up {companionName}.
        The magic is yours to build.
      </p>
    </div>
  )
}
