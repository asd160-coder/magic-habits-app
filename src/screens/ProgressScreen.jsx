import { useState } from 'react'
import { BookOpen, Calculator, BookMarked, CheckCircle2 } from 'lucide-react'
import StarField from '../components/StarField'
import BottomNav from '../components/BottomNav'
import MagicCalendar from '../components/MagicCalendar'
import { loadAllDailyStates } from '../lib/storage'

const HABIT_ICON = { journal: BookOpen, maths: Calculator, reading: BookMarked }
const HABIT_COLOR = {
  journal: { rgb: '52,211,153',  text: '#34d399' },
  maths:   { rgb: '56,189,248',  text: '#38bdf8' },
  reading: { rgb: '232,121,249', text: '#e879f9' },
}

const MAGIC_BADGE = {
  'Full Magic':  { bg: 'rgba(139,92,246,0.2)',  border: 'rgba(139,92,246,0.35)', color: '#c4b5fd' },
  'Some Magic':  { bg: 'rgba(217,119,6,0.15)',  border: 'rgba(217,119,6,0.28)',  color: '#fbbf24' },
  'No Magic':    { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.2)', color: '#94a3b8' },
}

function toDateStr(date) {
  return date.toISOString().slice(0, 10)
}

function matchesDate(timestamp, dateStr) {
  try { return new Date(timestamp).toISOString().slice(0, 10) === dateStr }
  catch { return false }
}

function getMagicStateFromHabits(habits) {
  if (!habits) return null
  const n = habits.filter((h) => h.completed).length
  if (n === 3) return 'Full Magic'
  if (n > 0)  return 'Some Magic'
  return 'No Magic'
}

function formatHeading(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  return {
    main: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
    year: d.getFullYear(),
  }
}

// ─── Day detail panel ─────────────────────────────────────────────────────────
function DayDetail({ dateStr, allDailyStates, liveHabits, liveMagicState, journalEntries, readingEntries, reflectionEntries, mathsEntries }) {
  const todayStr = toDateStr(new Date())
  const isToday  = dateStr === todayStr

  const storedDay  = allDailyStates[dateStr]
  const dayHabits  = isToday ? liveHabits : (storedDay?.habits ?? null)
  const magicState = isToday ? liveMagicState : getMagicStateFromHabits(dayHabits)

  const dayJournal    = journalEntries.filter((e) => matchesDate(e.timestamp, dateStr))
  const dayReading    = readingEntries.filter((e) => matchesDate(e.timestamp, dateStr))
  const dayReflection = reflectionEntries.filter((e) => matchesDate(e.timestamp, dateStr))
  const dayMaths      = mathsEntries.filter((e) => matchesDate(e.timestamp, dateStr))

  const hasData = dayHabits || dayJournal.length || dayReading.length || dayReflection.length || dayMaths.length
  const badge   = magicState ? MAGIC_BADGE[magicState] : null
  const heading = formatHeading(dateStr)

  return (
    <div className="space-y-3">
      {/* Date heading */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white font-black text-base leading-tight">
            {isToday ? 'Today' : heading.main}
          </p>
          {!isToday && (
            <p className="text-white/25 text-xs">{heading.year}</p>
          )}
        </div>
        {badge && (
          <span
            className="text-[11px] font-black px-2.5 py-1 rounded-full"
            style={{ background: badge.bg, border: `1px solid ${badge.border}`, color: badge.color }}
          >
            {magicState}
          </span>
        )}
      </div>

      {!hasData ? (
        <div
          className="rounded-2xl border px-4 py-8 text-center"
          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <p className="text-white/20 text-sm">Nothing logged on this day</p>
        </div>
      ) : (
        <>
          {/* Habits */}
          {dayHabits && (
            <div
              className="rounded-2xl border px-4 py-3 space-y-2.5"
              style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.07)' }}
            >
              <p className="text-[10px] font-black tracking-widest text-white/25 uppercase mb-3">Habits</p>
              {dayHabits.map((habit) => {
                const Icon  = HABIT_ICON[habit.id] ?? BookOpen
                const color = HABIT_COLOR[habit.id]
                return (
                  <div key={habit.id} className="flex items-center gap-3">
                    <Icon
                      size={14}
                      strokeWidth={habit.completed ? 2.5 : 1.5}
                      style={{ color: habit.completed ? color.text : 'rgba(255,255,255,0.2)', flexShrink: 0 }}
                    />
                    <span
                      className="flex-1 text-sm transition-colors"
                      style={{ color: habit.completed ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.25)' }}
                    >
                      {habit.label}
                    </span>
                    {habit.completed
                      ? <CheckCircle2 size={14} style={{ color: color.text, flexShrink: 0 }} strokeWidth={2.5} />
                      : <span className="text-white/15 text-xs">—</span>
                    }
                  </div>
                )
              })}
            </div>
          )}

          {/* Journal entries */}
          {dayJournal.length > 0 && (
            <div
              className="rounded-2xl border px-4 py-3 space-y-3"
              style={{ background: 'rgba(52,211,153,0.04)', borderColor: 'rgba(52,211,153,0.15)' }}
            >
              <p className="text-[10px] font-black tracking-widest uppercase"
                style={{ color: 'rgba(52,211,153,0.7)' }}>
                Journal {dayJournal.length > 1 ? `· ${dayJournal.length} entries` : ''}
              </p>
              {dayJournal.map((e, i) => (
                <div key={i} className={i > 0 ? 'border-t border-white/[0.05] pt-3' : ''}>
                  {e.content && <p className="text-white/65 text-sm leading-relaxed">{e.content}</p>}
                  {e.image && (
                    <img
                      src={e.image}
                      alt="Journal work"
                      className="w-full rounded-xl mt-2 object-cover"
                      style={{ maxHeight: 280 }}
                    />
                  )}
                  {e.category && (
                    <p className="text-white/20 text-xs mt-1">{e.category}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Maths free entries */}
          {dayMaths.length > 0 && (
            <div
              className="rounded-2xl border px-4 py-3 space-y-3"
              style={{ background: 'rgba(56,189,248,0.04)', borderColor: 'rgba(56,189,248,0.15)' }}
            >
              <p className="text-[10px] font-black tracking-widest uppercase"
                style={{ color: 'rgba(56,189,248,0.7)' }}>
                Maths Work {dayMaths.length > 1 ? `· ${dayMaths.length} entries` : ''}
              </p>
              {dayMaths.map((e, i) => (
                <div key={i} className={i > 0 ? 'border-t border-white/[0.05] pt-3' : ''}>
                  {e.text && <p className="text-white/65 text-sm leading-relaxed">{e.text}</p>}
                  {e.image && (
                    <img
                      src={e.image}
                      alt="Maths work"
                      className="w-full rounded-xl mt-2 object-cover"
                      style={{ maxHeight: 280 }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Reading entries */}
          {dayReading.length > 0 && (
            <div
              className="rounded-2xl border px-4 py-3 space-y-2.5"
              style={{ background: 'rgba(232,121,249,0.04)', borderColor: 'rgba(232,121,249,0.15)' }}
            >
              <p className="text-[10px] font-black tracking-widest uppercase"
                style={{ color: 'rgba(232,121,249,0.7)' }}>
                Reading {dayReading.length > 1 ? `· ${dayReading.length} entries` : ''}
              </p>
              {dayReading.map((e, i) => (
                <div key={i} className={i > 0 ? 'border-t border-white/[0.05] pt-2.5' : ''}>
                  <p className="text-white/70 text-sm font-semibold">{e.titleOrTopic}</p>
                  <p className="text-white/30 text-xs mt-0.5">
                    {e.type}{e.genre ? ` · ${e.genre}` : ''}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Reflection */}
          {dayReflection.length > 0 && (
            <div
              className="rounded-2xl border px-4 py-3"
              style={{ background: 'rgba(139,92,246,0.05)', borderColor: 'rgba(139,92,246,0.18)' }}
            >
              <p className="text-[10px] font-black tracking-widest uppercase mb-2"
                style={{ color: 'rgba(139,92,246,0.7)' }}>
                Reflection
              </p>
              <p className="text-white/65 text-sm leading-relaxed italic">
                "{dayReflection[0].text}"
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function ProgressScreen({
  habits,
  orbs,
  magicState,
  journalEntries,
  readingEntries,
  reflectionEntries,
  mathsEntries,
  onNavigate,
}) {
  const todayStr = toDateStr(new Date())
  const [selectedDate, setSelectedDate] = useState(todayStr)
  const [allDailyStates] = useState(() => loadAllDailyStates())

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto relative">
      <StarField />

      <div className="flex-1 overflow-y-auto px-4 pt-10 pb-28 space-y-4 relative z-10">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-black tracking-widest text-violet-400/70 uppercase mb-1">
              Progress
            </p>
            <h1 className="text-3xl font-black text-white leading-none">Calendar</h1>
          </div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-amber-400 text-lg"
              style={{ filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.6))' }}>⬡</span>
            <span className="text-amber-400 font-black text-lg tabular-nums">{orbs}</span>
          </div>
        </div>

        {/* Calendar */}
        <MagicCalendar
          allDailyStates={allDailyStates}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        {/* Day detail */}
        <DayDetail
          dateStr={selectedDate}
          allDailyStates={allDailyStates}
          liveHabits={habits}
          liveMagicState={magicState}
          journalEntries={journalEntries}
          readingEntries={readingEntries}
          reflectionEntries={reflectionEntries}
          mathsEntries={mathsEntries}
        />

      </div>

      <BottomNav activeTab="progress" onNavigate={onNavigate} />
    </div>
  )
}
