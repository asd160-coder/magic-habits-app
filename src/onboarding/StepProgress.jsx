export default function StepProgress({ current, total }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => {
        const done = i < current
        const active = i === current - 1
        return (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300
              ${active ? 'w-6 bg-violet-400' : done ? 'w-3 bg-violet-600/60' : 'w-3 bg-white/10'}
            `}
          />
        )
      })}
      <span className="text-white/30 text-[10px] font-bold ml-1">
        {current}/{total}
      </span>
    </div>
  )
}
