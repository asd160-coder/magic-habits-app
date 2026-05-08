const CREATURE_EMOJI = {
  Dragon: '🐉',
  Horse: '🦄',
  Whale: '🐋',
  Monkey: '🐒',
  Capybara: '🦫',
  Gecko: '🦎',
}

const STAGE_COLORS = {
  Apprentice: 'bg-slate-700/60 text-slate-300 border-slate-600/40',
  Adept: 'bg-amber-900/60 text-amber-300 border-amber-600/40',
  Master: 'bg-violet-900/60 text-violet-300 border-violet-600/40',
}

export default function CompanionPanel({ companion, evolutionStage, magicState }) {
  const emoji = CREATURE_EMOJI[companion.type] ?? '🐉'
  const stageStyle = STAGE_COLORS[evolutionStage] ?? STAGE_COLORS.Apprentice
  const isFullMagic = magicState === 'Full Magic'
  const isSomeMagic = magicState === 'Some Magic'

  return (
    <div className={`
      rounded-2xl border p-4 flex items-center gap-4
      ${isFullMagic
        ? 'bg-gradient-to-br from-violet-900/50 to-purple-900/40 border-violet-500/30 shadow-[0_0_40px_rgba(139,92,246,0.15)]'
        : isSomeMagic
          ? 'bg-gradient-to-br from-amber-900/30 to-slate-900/50 border-amber-700/20'
          : 'bg-white/[0.04] border-white/[0.08]'
      }
    `}>
      <div className={`
        w-20 h-20 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0
        transition-all duration-300
        ${isFullMagic ? 'bg-violet-800/40' : 'bg-white/5'}
      `}>
        {emoji}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-white font-black text-lg leading-none">{companion.name}</h3>
          <span className="text-white/30 text-xs">the</span>
          <span className="text-white/60 text-xs font-bold">{companion.type}</span>
        </div>

        <div className={`inline-flex items-center gap-1.5 border rounded-full px-2.5 py-1 mb-2 ${stageStyle}`}>
          <span className="text-[10px]">⚔</span>
          <span className="text-[10px] font-bold tracking-wide uppercase">{evolutionStage}</span>
        </div>

        <p className="text-white/35 text-xs leading-tight">
          {isFullMagic
            ? `${companion.name} feels your full power today!`
            : `Complete all 3 habits to power up ${companion.name}.`
          }
        </p>
      </div>
    </div>
  )
}
