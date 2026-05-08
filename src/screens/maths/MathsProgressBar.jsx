export default function MathsProgressBar({ current, total, color }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: `rgba(${color},0.8)`,
          }}
        />
      </div>
      <span className="text-white/30 text-[11px] font-black tabular-nums">
        {current}/{total}
      </span>
    </div>
  )
}
