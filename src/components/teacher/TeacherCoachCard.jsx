import { RotateCcw } from 'lucide-react'
import TeacherAvatar from './TeacherAvatar'

export default function TeacherCoachCard({ teacher, message, onRefresh }) {
  const { accentColor, name, personality } = teacher

  return (
    <div
      className="rounded-2xl border p-4 flex gap-4 items-start"
      style={{
        background: `rgba(${accentColor.rgb},0.06)`,
        borderColor: `rgba(${accentColor.rgb},0.2)`,
      }}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: `rgba(${accentColor.rgb},0.12)`,
            width: 60,
            height: 60,
          }}
        >
          <TeacherAvatar teacher={teacher} size={60} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5">
          <span
            className="text-[10px] font-black tracking-widest uppercase"
            style={{ color: `rgba(${accentColor.rgb},0.85)` }}
          >
            {name}
          </span>
          <span className="text-white/20 text-[10px]">·</span>
          <span className="text-white/30 text-[10px]">{personality}</span>
        </div>

        <p className="text-white/75 text-sm leading-relaxed italic">
          "{message}"
        </p>
      </div>

      {/* Refresh button */}
      {onRefresh && (
        <button
          onClick={onRefresh}
          aria-label="Get another message"
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                     text-white/20 hover:text-white/50 transition-colors
                     hover:bg-white/5 active:scale-90"
        >
          <RotateCcw size={14} />
        </button>
      )}
    </div>
  )
}
