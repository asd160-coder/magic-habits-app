export default function TraitSummary({ dominantTraits }) {
  if (!dominantTraits || dominantTraits.length === 0) {
    return (
      <p className="text-white/20 text-xs text-center">No traits shaped yet</p>
    )
  }

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {dominantTraits.map(({ id, val, emoji, aura }, i) => (
        <div
          key={id}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 border"
          style={{
            background: `rgba(${aura.rgb},${i === 0 ? 0.15 : 0.08})`,
            borderColor: `rgba(${aura.rgb},${i === 0 ? 0.4 : 0.2})`,
          }}
        >
          <span className="text-sm leading-none">{emoji}</span>
          <span
            className="text-xs font-black"
            style={{ color: aura.hex }}
          >
            {id}
          </span>
          <span className="text-white/25 text-[10px]">×{val}</span>
        </div>
      ))}
    </div>
  )
}
