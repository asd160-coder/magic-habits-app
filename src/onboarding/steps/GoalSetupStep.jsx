const PLACEHOLDERS = [
  'e.g. Get a B in Biology by June',
  'e.g. Read 12 books this year',
  'e.g. Improve my essay writing',
]

export default function GoalSetupStep({ goals, onUpdate }) {
  function updateGoal(index, value) {
    const next = [...goals]
    next[index] = value
    onUpdate(next)
  }

  const filledCount = goals.filter((g) => g.trim().length > 0).length

  return (
    <div className="pt-2 pb-2">
      <p className="text-[10px] font-black tracking-[0.25em] text-violet-400 uppercase mb-1">
        Step 4 of 5
      </p>
      <h2 className="text-2xl font-black text-white mb-1">Set your goals.</h2>
      <p className="text-white/40 text-sm mb-6">
        What are you working towards? Add 1 to 3 goals — big or small.
        Your companion keeps these in sight.
      </p>

      <div className="space-y-3 mb-6">
        {goals.map((goal, i) => (
          <div key={i} className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center
              w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-black">
              {i + 1}
            </div>
            <input
              type="text"
              value={goal}
              onChange={(e) => updateGoal(i, e.target.value)}
              placeholder={PLACEHOLDERS[i]}
              maxLength={80}
              className={`
                w-full bg-white/[0.04] border rounded-xl pl-11 pr-4 py-3.5 text-sm text-white
                placeholder:text-white/20 outline-none transition-all
                ${goal.trim() ? 'border-violet-500/30' : 'border-white/[0.08]'}
                focus:border-violet-500/50 focus:bg-white/[0.06]
              `}
            />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
        <p className="text-white/30 text-[11px] leading-relaxed">
          <span className="text-white/50 font-bold">Tip:</span> Great goals are specific.
          "Pass my IGCSE Chemistry" is better than "Do well in school."
          You can update these later.
        </p>
      </div>

      {filledCount > 0 && (
        <p className="text-center text-violet-400/60 text-xs mt-4 font-medium">
          {filledCount} goal{filledCount > 1 ? 's' : ''} set ✦
        </p>
      )}
    </div>
  )
}
