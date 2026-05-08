export default function EvolutionBadge({ stage }) {
  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 border"
      style={{
        background: `${stage.color}18`,
        borderColor: `${stage.color}40`,
      }}
    >
      <span className="text-sm leading-none">{stage.symbol}</span>
      <span
        className="text-[11px] font-black tracking-wider uppercase"
        style={{ color: stage.color }}
      >
        {stage.name}
      </span>
    </div>
  )
}
