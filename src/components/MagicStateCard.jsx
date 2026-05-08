const STATE_CONFIG = {
  'No Magic': {
    bg: 'bg-gradient-to-br from-slate-800/70 to-slate-900/70',
    border: 'border-slate-600/30',
    glow: '',
    icon: '🌑',
    label: 'NO MAGIC',
    labelColor: 'text-slate-400',
    subtitle: 'Complete your habits to awaken the magic.',
    subtitleColor: 'text-slate-500',
    dotActive: 'bg-slate-500',
    dotInactive: 'bg-slate-700',
  },
  'Some Magic': {
    bg: 'bg-gradient-to-br from-amber-900/50 to-orange-900/40',
    border: 'border-amber-500/30',
    glow: 'shadow-[0_0_40px_rgba(251,191,36,0.12)]',
    icon: '🌗',
    label: 'SOME MAGIC',
    labelColor: 'text-amber-400',
    subtitle: "The magic stirs. You're almost there.",
    subtitleColor: 'text-amber-400/60',
    dotActive: 'bg-amber-400',
    dotInactive: 'bg-amber-900/60',
  },
  'Full Magic': {
    bg: 'bg-gradient-to-br from-violet-900/70 to-purple-900/60',
    border: 'border-violet-500/40',
    glow: 'shadow-[0_0_50px_rgba(139,92,246,0.2)]',
    icon: '✨',
    label: 'FULL MAGIC',
    labelColor: 'text-violet-400',
    subtitle: 'Full power unlocked. Your creature grows stronger!',
    subtitleColor: 'text-violet-400/70',
    dotActive: 'bg-violet-400',
    dotInactive: 'bg-violet-900/60',
  },
}

export default function MagicStateCard({ magicState, completedCount }) {
  const cfg = STATE_CONFIG[magicState] ?? STATE_CONFIG['No Magic']

  return (
    <div
      className={`rounded-2xl border p-4 ${cfg.bg} ${cfg.border} ${cfg.glow}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className={`text-[10px] font-black tracking-[0.2em] uppercase ${cfg.labelColor}`}>
            Magic State
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-2xl">{cfg.icon}</span>
            <span className={`text-xl font-black tracking-tight ${cfg.labelColor}`}>
              {magicState}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Today</p>
          <p className="text-white font-black text-2xl leading-none">{completedCount}<span className="text-white/30 text-base font-bold">/3</span></p>
        </div>
      </div>

      <p className={`text-xs ${cfg.subtitleColor} mb-3`}>{cfg.subtitle}</p>

      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i < completedCount ? `${cfg.dotActive} w-6` : `${cfg.dotInactive} w-3`
              }`}
            />
          ))}
        </div>
        <span className="text-white/25 text-xs">{completedCount} of 3 habits done</span>
      </div>
    </div>
  )
}
