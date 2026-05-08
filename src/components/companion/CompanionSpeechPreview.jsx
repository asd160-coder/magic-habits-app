export default function CompanionSpeechPreview({ speech, aura, magicState }) {
  const rgb = aura?.rgb ?? '139,92,246'
  const isAlive = magicState !== 'No Magic'

  return (
    <div
      className="rounded-xl px-4 py-3 mx-1 relative"
      style={{
        background: `rgba(${rgb},0.07)`,
        border: `1px solid rgba(${rgb},${isAlive ? 0.25 : 0.12})`,
      }}
    >
      {/* Speech tail */}
      <div
        className="absolute -top-2 left-6 w-3 h-3 rotate-45 rounded-sm"
        style={{ background: `rgba(${rgb},0.15)` }}
      />
      <p
        className="text-sm italic leading-relaxed text-center"
        style={{
          color: isAlive ? `rgba(${rgb},0.9)` : 'rgba(255,255,255,0.35)',
        }}
      >
        "{speech}"
      </p>
    </div>
  )
}
