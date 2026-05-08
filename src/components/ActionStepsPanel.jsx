import { BookOpen, Calculator, BookMarked, CheckCircle2, Circle } from 'lucide-react'

const HABIT_ICONS = {
  journal: BookOpen,
  maths: Calculator,
  reading: BookMarked,
}

const HABIT_COLORS = {
  journal: 'text-emerald-400',
  maths: 'text-sky-400',
  reading: 'text-fuchsia-400',
}

export default function ActionStepsPanel({ habits }) {
  const remaining = habits.filter((h) => !h.completed)
  const allDone = remaining.length === 0

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
      <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-3">
        {allDone ? '✦ All done today!' : "✦ Today's Mission"}
      </p>

      {allDone ? (
        <div className="flex items-center gap-3 py-1">
          <CheckCircle2 size={20} className="text-emerald-400 flex-shrink-0" />
          <p className="text-white/60 text-sm">
            You completed all 3 habits. Full magic achieved!
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {habits.map((habit) => {
            const Icon = HABIT_ICONS[habit.id] ?? Circle
            const color = HABIT_COLORS[habit.id] ?? 'text-white/50'
            return (
              <li key={habit.id} className="flex items-center gap-3">
                {habit.completed ? (
                  <CheckCircle2 size={16} className="text-white/25 flex-shrink-0" />
                ) : (
                  <Circle size={16} className="text-white/25 flex-shrink-0" />
                )}
                <Icon size={14} className={`flex-shrink-0 ${habit.completed ? 'text-white/20' : color}`} />
                <span className={`text-sm font-medium ${habit.completed ? 'text-white/25 line-through' : 'text-white/70'}`}>
                  {habit.label}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
