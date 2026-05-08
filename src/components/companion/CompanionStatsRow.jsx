export default function CompanionStatsRow({ orbs, stage }) {
  return (
    <div className="flex items-stretch gap-2">
      {/* Crystal Orb display */}
      <div
        className="flex items-center gap-2.5 flex-1 rounded-xl px-3 py-2.5 border"
        style={{
          background: 'rgba(251,191,36,0.08)',
          borderColor: 'rgba(251,191,36,0.25)',
        }}
      >
        <div className="relative flex-shrink-0">
          <span
            className="text-2xl leading-none block"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(251,191,36,0.7))',
            }}
          >
            ⬡
          </span>
        </div>
        <div>
          <p className="text-amber-400 font-black text-lg leading-none tabular-nums">{orbs}</p>
          <p className="text-amber-500/50 text-[10px] font-medium">magic orbs</p>
        </div>
      </div>

      {/* Evolution stage */}
      <div
        className="flex items-center gap-2.5 flex-1 rounded-xl px-3 py-2.5 border"
        style={{
          background: `${stage.color}0f`,
          borderColor: `${stage.color}30`,
        }}
      >
        <span className="text-2xl leading-none flex-shrink-0">{stage.symbol}</span>
        <div>
          <p
            className="font-black text-base leading-none"
            style={{ color: stage.color }}
          >
            {stage.name}
          </p>
          <p className="text-white/30 text-[10px] font-medium">{stage.desc}</p>
        </div>
      </div>
    </div>
  )
}
