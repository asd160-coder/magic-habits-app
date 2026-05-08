import { useState, useEffect, useRef } from 'react'
import { BookOpen, Calculator, BookMarked, Check } from 'lucide-react'

const ICONS = { BookOpen, Calculator, BookMarked }

const HABIT_COLORS = {
  journal: {
    icon: 'text-emerald-400',
    ring: 'border-emerald-500/60',
    bg: 'bg-emerald-500/10',
    glow: 'shadow-[0_0_20px_rgba(52,211,153,0.15)]',
    checkBg: 'bg-emerald-500',
  },
  maths: {
    icon: 'text-sky-400',
    ring: 'border-sky-500/60',
    bg: 'bg-sky-500/10',
    glow: 'shadow-[0_0_20px_rgba(56,189,248,0.15)]',
    checkBg: 'bg-sky-500',
  },
  reading: {
    icon: 'text-fuchsia-400',
    ring: 'border-fuchsia-500/60',
    bg: 'bg-fuchsia-500/10',
    glow: 'shadow-[0_0_20px_rgba(232,121,249,0.15)]',
    checkBg: 'bg-fuchsia-500',
  },
}

export default function HabitCard({ habit, onToggle }) {
  const IconComponent = ICONS[habit.icon]
  const colors = HABIT_COLORS[habit.id] ?? HABIT_COLORS.journal
  const done = habit.completed

  // Trigger pop animation only on the false→true transition
  const [popping, setPopping] = useState(false)
  const prevDone = useRef(done)

  useEffect(() => {
    if (done && !prevDone.current) {
      setPopping(true)
      const t = setTimeout(() => setPopping(false), 400)
      return () => clearTimeout(t)
    }
    prevDone.current = done
  }, [done])

  return (
    <button
      onClick={() => onToggle(habit.id)}
      aria-label={`${habit.label} — ${done ? 'completed, tap to undo' : 'tap to complete'}`}
      aria-pressed={done}
      className={`
        flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border
        transition-all duration-200 active:scale-95 cursor-pointer w-full
        min-h-[88px]
        ${popping ? 'habit-pop' : ''}
        ${done
          ? `${colors.bg} ${colors.ring} ${colors.glow}`
          : 'bg-white/[0.04] border-white/10'
        }
      `}
    >
      <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center
        ${done ? 'bg-white/10' : 'bg-white/5'}`}
      >
        {IconComponent && (
          <IconComponent
            size={20}
            className={done ? colors.icon : 'text-white/30'}
            strokeWidth={2}
          />
        )}
        {done && (
          <div className={`absolute -top-1 -right-1 w-4 h-4 ${colors.checkBg}
                           rounded-full flex items-center justify-center`}>
            <Check size={10} className="text-white" strokeWidth={3} />
          </div>
        )}
      </div>

      <span className={`text-xs font-bold tracking-wide text-center leading-tight
        ${done ? 'text-white' : 'text-white/40'}`}>
        {habit.label}
      </span>

      <div className={`text-[10px] font-medium px-2 py-0.5 rounded-full
        ${done
          ? `${colors.checkBg} text-white/90`
          : 'bg-white/5 text-white/25'
        }`}>
        {done ? 'Done ✓' : 'Tap to log'}
      </div>
    </button>
  )
}
