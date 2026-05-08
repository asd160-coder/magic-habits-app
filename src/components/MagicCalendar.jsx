import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]
const DAY_LABELS = ['M','T','W','T','F','S','S']

function getMagicState(dailyData) {
  if (!dailyData?.habits) return null
  const n = dailyData.habits.filter((h) => h.completed).length
  if (n === 3) return 'Full Magic'
  if (n > 0)  return 'Some Magic'
  return 'No Magic'
}

function buildCalendarDays(year, month) {
  const firstDay    = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const startPad    = (firstDay.getDay() + 6) % 7 // Mon = 0
  const days = Array(startPad).fill(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)
  return days
}

function toDateStr(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export default function MagicCalendar({ allDailyStates, selectedDate, onSelectDate }) {
  const todayStr  = new Date().toISOString().slice(0, 10)
  const todayDate = new Date()

  const [viewYear,  setViewYear]  = useState(todayDate.getFullYear())
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth())

  const isCurrentMonth =
    viewYear === todayDate.getFullYear() && viewMonth === todayDate.getMonth()

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1) }
    else setViewMonth((m) => m - 1)
  }

  function nextMonth() {
    if (isCurrentMonth) return
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1) }
    else setViewMonth((m) => m + 1)
  }

  const days = buildCalendarDays(viewYear, viewMonth)

  return (
    <div
      className="rounded-2xl border px-4 py-4 space-y-3"
      style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.07)' }}
    >
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white/70 hover:bg-white/5 transition-all"
        >
          <ChevronLeft size={16} />
        </button>

        <p className="text-white/70 font-black text-sm">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </p>

        <button
          onClick={nextMonth}
          disabled={isCurrentMonth}
          className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all
            ${isCurrentMonth
              ? 'text-white/15 cursor-not-allowed'
              : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day-of-week labels */}
      <div className="grid grid-cols-7 gap-1">
        {DAY_LABELS.map((d, i) => (
          <div key={i} className="text-center text-[10px] font-black text-white/20 py-1">
            {d}
          </div>
        ))}

        {/* Day cells */}
        {days.map((day, i) => {
          if (!day) return <div key={`pad-${i}`} />

          const dateStr   = toDateStr(viewYear, viewMonth, day)
          const isFuture  = dateStr > todayStr
          const isToday   = dateStr === todayStr
          const isSelected = dateStr === selectedDate
          const magicState = getMagicState(allDailyStates[dateStr])

          // Build cell appearance
          let bg          = 'transparent'
          let borderColor = 'transparent'
          let textColor   = isFuture ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.25)'
          let dotColor    = null

          if (!isFuture) {
            if (magicState === 'Full Magic') {
              bg          = 'rgba(139,92,246,0.22)'
              borderColor = 'rgba(139,92,246,0.38)'
              textColor   = '#c4b5fd'
              dotColor    = '#8b5cf6'
            } else if (magicState === 'Some Magic') {
              bg          = 'rgba(217,119,6,0.14)'
              borderColor = 'rgba(217,119,6,0.28)'
              textColor   = '#fbbf24'
              dotColor    = '#f59e0b'
            } else if (magicState === 'No Magic') {
              textColor   = 'rgba(255,255,255,0.3)'
            } else {
              // Past day, nothing logged
              textColor   = 'rgba(255,255,255,0.15)'
            }
          }

          const boxShadow = [
            isToday    && '0 0 0 1.5px rgba(255,255,255,0.35)',
            isSelected && '0 0 0 2px rgba(139,92,246,0.85)',
          ].filter(Boolean).join(', ') || 'none'

          return (
            <button
              key={dateStr}
              onClick={() => !isFuture && onSelectDate(dateStr)}
              disabled={isFuture}
              className="aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5
                         transition-all duration-150 active:scale-90"
              style={{
                background: bg,
                border: `1px solid ${borderColor}`,
                boxShadow,
                cursor: isFuture ? 'default' : 'pointer',
              }}
            >
              <span
                className="text-[12px] font-bold leading-none"
                style={{ color: textColor }}
              >
                {day}
              </span>
              {dotColor && (
                <div className="w-1 h-1 rounded-full" style={{ background: dotColor }} />
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 pt-1">
        {[
          { bg: 'rgba(139,92,246,0.45)', label: 'Full Magic' },
          { bg: 'rgba(217,119,6,0.35)',  label: 'Some Magic' },
        ].map(({ bg, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: bg }} />
            <span className="text-[10px] text-white/25 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
