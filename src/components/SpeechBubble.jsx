import { useEffect } from 'react'
import TeacherAvatar from './teacher/TeacherAvatar'

const HABIT_LABELS = {
  journal: 'Journaling',
  maths:   'Maths',
  reading: 'Reading',
}

const FULL_MAGIC_RGB = '167,139,250'

export default function SpeechBubble({ bubble, onDismiss }) {
  const { habitId, coach, message, orbsEarned, isFullMagic, teacher } = bubble

  const rgb = isFullMagic
    ? FULL_MAGIC_RGB
    : teacher?.accentColor?.rgb ?? '167,139,250'

  const duration = isFullMagic ? 4500 : 3000
  const habitLabel = HABIT_LABELS[habitId] ?? 'Habit'

  useEffect(() => {
    const t = setTimeout(onDismiss, duration)
    return () => clearTimeout(t)
  }, [bubble.key, onDismiss])

  return (
    <div className="fixed bottom-24 inset-x-4 max-w-md mx-auto z-50 speech-bubble-enter">
      <div
        className="rounded-2xl p-4 shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
        style={{
          background: isFullMagic
            ? 'linear-gradient(135deg, rgba(30,15,60,0.98) 0%, rgba(20,10,45,0.98) 100%)'
            : 'linear-gradient(135deg, rgba(18,18,35,0.98) 0%, rgba(25,20,50,0.98) 100%)',
          border: `1px solid rgba(${rgb},${isFullMagic ? 0.5 : 0.35})`,
          boxShadow: `0 0 ${isFullMagic ? 45 : 30}px rgba(${rgb},${isFullMagic ? 0.2 : 0.12}), 0 8px 40px rgba(0,0,0,0.5)`,
        }}
      >
        {/* Full Magic banner */}
        {isFullMagic && (
          <div
            className="flex items-center justify-center gap-2 mb-3 py-1.5 rounded-xl"
            style={{ background: `rgba(${rgb},0.1)`, border: `1px solid rgba(${rgb},0.2)` }}
          >
            <span className="text-base">✨</span>
            <span className="text-xs font-black tracking-widest uppercase"
              style={{ color: `rgba(${rgb},0.9)` }}>
              Full Magic Unlocked
            </span>
            <span className="text-base">✨</span>
          </div>
        )}

        {/* Header: avatar + name + countdown */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            {teacher ? (
              <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0"
                style={{ background: `rgba(${rgb},0.15)` }}>
                <TeacherAvatar teacher={teacher} size={28} />
              </div>
            ) : (
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black"
                style={{ background: `rgba(${rgb},0.2)`, color: `rgba(${rgb},1)` }}
              >
                {isFullMagic ? '✦' : '★'}
              </div>
            )}
            <span className="text-xs font-black tracking-wide"
              style={{ color: `rgba(${rgb},0.85)` }}>
              {coach}
            </span>
          </div>

          {/* Countdown bar */}
          <div className="w-14 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full countdown-bar"
              style={{
                background: `rgba(${rgb},0.7)`,
                animationDuration: `${duration / 1000}s`,
              }}
            />
          </div>
        </div>

        {/* Message */}
        <p className="text-white/80 text-sm italic leading-relaxed mb-3">
          "{message}"
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold" style={{ color: `rgba(${rgb},0.6)` }}>
            ✦ {habitLabel} complete
          </span>

          <div className="flex items-center gap-1.5">
            {isFullMagic ? (
              <>
                <span className="text-amber-400 font-black text-sm">+1 ⬡</span>
                <span
                  className="text-xs font-black px-1.5 py-0.5 rounded-full"
                  style={{ background: `rgba(${rgb},0.15)`, color: `rgba(${rgb},0.9)` }}
                >
                  +2 bonus ✦
                </span>
              </>
            ) : (
              <span className="text-amber-400 font-black text-sm">+{orbsEarned} ⬡</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
