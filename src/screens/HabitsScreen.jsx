import { BookOpen, Calculator, BookMarked, CheckCircle2, Circle, ChevronRight } from 'lucide-react'
import StarField from '../components/StarField'
import BottomNav from '../components/BottomNav'

const HABIT_META = {
  journal: {
    icon: BookOpen,
    color: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', rgb: '52,211,153', glow: 'rgba(52,211,153,0.2)' },
    description: 'Write your thoughts. Clear your mind.',
    cta: 'Open journal',
  },
  maths: {
    icon: Calculator,
    color: { text: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20', rgb: '56,189,248', glow: 'rgba(56,189,248,0.2)' },
    description: 'Sharpen your problem-solving skills.',
    cta: 'Start practice',
  },
  reading: {
    icon: BookMarked,
    color: { text: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/20', rgb: '232,121,249', glow: 'rgba(232,121,249,0.2)' },
    description: 'Read anything. Even 10 minutes counts.',
    cta: 'Log reading',
  },
}

function HabitRow({ habit, onTap }) {
  const meta = HABIT_META[habit.id]
  const Icon = meta.icon
  const done = habit.completed

  return (
    <button
      onClick={() => onTap(habit.id)}
      aria-pressed={done}
      aria-label={`${habit.label} — ${done ? 'completed' : 'not completed'}`}
      className="w-full text-left transition-all duration-200 active:scale-[0.985]"
    >
      <div
        className="rounded-2xl border p-4 flex items-center gap-4 transition-all duration-300"
        style={done ? {
          background: `rgba(${meta.color.rgb}, 0.08)`,
          borderColor: `rgba(${meta.color.rgb}, 0.35)`,
          boxShadow: `0 0 24px ${meta.color.glow}`,
        } : {
          background: 'rgba(255,255,255,0.03)',
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={done ? {
            background: `rgba(${meta.color.rgb}, 0.15)`,
            border: `1px solid rgba(${meta.color.rgb}, 0.3)`,
          } : {
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Icon
            size={20}
            className={done ? meta.color.text : 'text-white/30'}
            strokeWidth={done ? 2.5 : 1.5}
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className={`font-black text-base leading-tight transition-colors duration-300 ${done ? 'text-white' : 'text-white/60'}`}>
            {habit.label}
          </p>
          <p className={`text-xs mt-0.5 transition-colors duration-300 ${done ? `${meta.color.text} opacity-80` : 'text-white/25'}`}>
            {done ? 'Completed today ✦' : meta.description}
          </p>
        </div>

        {/* State indicator */}
        <div className="flex-shrink-0">
          {done ? (
            <CheckCircle2
              size={24}
              className={`${meta.color.text} transition-all duration-300`}
              strokeWidth={2.5}
            />
          ) : (
            <div className="flex items-center gap-1">
              <span className={`text-[10px] font-bold ${meta.color.text} opacity-50`}>{meta.cta}</span>
              <ChevronRight size={14} className="text-white/20" />
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

export default function HabitsScreen({ habits, onToggle, onNavigate }) {
  const completedCount = habits.filter((h) => h.completed).length
  const allDone = completedCount === 3

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto relative">
      <StarField />

      {/* Header */}
      <header className="flex-shrink-0 px-4 pt-10 pb-4 relative z-10">
        <p className="text-[10px] font-black tracking-widest text-violet-400/70 uppercase mb-1">
          Today's Habits
        </p>
        <div className="flex items-end justify-between">
          <h1 className="text-3xl font-black text-white leading-none">
            {allDone ? 'Full Magic ✦' : completedCount === 0 ? 'Let\'s go.' : 'Keep going.'}
          </h1>
          <span className="text-white/25 text-sm font-bold mb-0.5">
            {completedCount}/3
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(completedCount / 3) * 100}%`,
              background: allDone
                ? 'linear-gradient(90deg, #7c3aed, #c084fc)'
                : 'linear-gradient(90deg, #6d28d9, #8b5cf6)',
              boxShadow: completedCount > 0 ? '0 0 8px rgba(139,92,246,0.5)' : 'none',
            }}
          />
        </div>
      </header>

      {/* Habit list */}
      <div className="flex-1 overflow-y-auto px-4 pb-28 space-y-3 relative z-10">

        {allDone && (
          <div
            className="rounded-2xl border px-4 py-3 flex items-center gap-3"
            style={{
              background: 'rgba(139,92,246,0.08)',
              borderColor: 'rgba(139,92,246,0.25)',
            }}
          >
            <span className="text-xl">✨</span>
            <p className="text-violet-300/80 text-sm font-semibold">
              All habits done. You're in Full Magic today.
            </p>
          </div>
        )}

        {habits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            onTap={onToggle}
          />
        ))}

        {/* Orbs hint */}
        <p className="text-center text-white/15 text-xs pt-2">
          Each habit earns +1 ⬡ · Complete all 3 for Full Magic bonus
        </p>
      </div>

      <BottomNav activeTab="habits" onNavigate={onNavigate} />
    </div>
  )
}
