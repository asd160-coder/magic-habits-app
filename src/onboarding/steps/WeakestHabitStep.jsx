import { BookOpen, Calculator, BookMarked } from 'lucide-react'

const HABITS = [
  {
    id: 'journal',
    label: 'Journaling',
    icon: BookOpen,
    color: 'text-emerald-400',
    border: 'border-emerald-500/50',
    bg: 'bg-emerald-500/10',
    desc: 'Writing thoughts, reflections, or daily notes.',
  },
  {
    id: 'maths',
    label: 'Maths',
    icon: Calculator,
    color: 'text-sky-400',
    border: 'border-sky-500/50',
    bg: 'bg-sky-500/10',
    desc: 'Practice problems, revision, or Khan Academy.',
  },
  {
    id: 'reading',
    label: 'Reading',
    icon: BookMarked,
    color: 'text-fuchsia-400',
    border: 'border-fuchsia-500/50',
    bg: 'bg-fuchsia-500/10',
    desc: 'Any book, article, or subject material.',
  },
]

export default function WeakestHabitStep({ selected, onSelect }) {
  return (
    <div className="pt-2 pb-2">
      <p className="text-[10px] font-black tracking-[0.25em] text-violet-400 uppercase mb-1">
        Step 3 of 5
      </p>
      <h2 className="text-2xl font-black text-white mb-1">What's your toughest habit?</h2>
      <p className="text-white/40 text-sm mb-6">
        The one you're most likely to skip. No judgement — this helps us support you better.
      </p>

      <div className="space-y-3">
        {HABITS.map(({ id, label, icon: Icon, color, border, bg, desc }) => {
          const isSelected = selected === id
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`
                w-full flex items-center gap-4 p-4 rounded-2xl border text-left
                transition-all duration-200 active:scale-[0.98]
                ${isSelected
                  ? `${bg} ${border} shadow-[0_0_20px_rgba(139,92,246,0.1)]`
                  : 'bg-white/[0.04] border-white/[0.08] hover:border-white/20'
                }
              `}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0
                ${isSelected ? 'bg-white/10' : 'bg-white/5'}
              `}>
                <Icon size={22} className={isSelected ? color : 'text-white/30'} />
              </div>

              <div className="flex-1">
                <p className={`font-black text-base leading-none mb-1
                  ${isSelected ? 'text-white' : 'text-white/60'}
                `}>
                  {label}
                </p>
                <p className="text-white/30 text-xs">{desc}</p>
              </div>

              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                ${isSelected ? `${border} bg-white/10` : 'border-white/15'}
              `}>
                {isSelected && <div className={`w-2 h-2 rounded-full ${color.replace('text-', 'bg-')}`} />}
              </div>
            </button>
          )
        })}
      </div>

      <p className="text-white/20 text-xs text-center mt-6 leading-relaxed">
        Your companion will give you extra encouragement for this habit.
      </p>
    </div>
  )
}
