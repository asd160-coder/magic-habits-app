import StarField from '../components/StarField'
import BottomNav from '../components/BottomNav'
import CompanionVisual from '../components/companion/CompanionVisual'
import {
  getEvolutionStage,
  getDominantTraits,
  getPrimaryAura,
  getCompanionSpeech,
  getVisualState,
  EVOLUTION_STAGES,
  TRAIT_AURA,
} from '../lib/companionUtils'
import { ANIMALS, TRAITS } from '../data/mockData'

// ─── Evolution progress to next stage ────────────────────────────────────────
function EvolutionProgress({ orbs, stage }) {
  const currentIndex = EVOLUTION_STAGES.findIndex((s) => s.name === stage.name)
  const nextStage = EVOLUTION_STAGES[currentIndex + 1]

  if (!nextStage) {
    return (
      <div className="rounded-2xl border px-4 py-3 text-center"
        style={{ background: `${stage.color}10`, borderColor: `${stage.color}30` }}>
        <p className="text-xs font-bold" style={{ color: stage.color }}>
          ✦ Maximum Evolution Reached ✦
        </p>
      </div>
    )
  }

  const fromOrbs = stage.minOrbs
  const toOrbs   = nextStage.minOrbs
  const progress = Math.min((orbs - fromOrbs) / (toOrbs - fromOrbs), 1)

  return (
    <div className="rounded-2xl border px-4 py-3 space-y-2"
      style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.07)' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">{stage.symbol}</span>
          <span className="text-xs font-black text-white/50 uppercase tracking-wider">{stage.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-white/30 uppercase tracking-wider">{nextStage.name}</span>
          <span className="text-base">{nextStage.symbol}</span>
        </div>
      </div>

      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${stage.color}, ${nextStage.color})`,
            boxShadow: `0 0 8px ${stage.color}80`,
          }}
        />
      </div>

      <p className="text-center text-[10px] text-white/25">
        {orbs - fromOrbs} / {toOrbs - fromOrbs} orbs · {toOrbs - orbs} to go
      </p>
    </div>
  )
}

// ─── Full trait breakdown ─────────────────────────────────────────────────────
function TraitBreakdown({ traits }) {
  const total = Object.values(traits).reduce((s, v) => s + v, 0)

  return (
    <div className="space-y-2">
      {TRAITS.map((t) => {
        const val = traits[t.id] ?? 0
        const aura = TRAIT_AURA[t.id]
        const pct  = total > 0 ? (val / total) * 100 : 0

        return (
          <div key={t.id} className="flex items-center gap-3">
            <span className="text-base w-6 text-center flex-shrink-0">{t.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[11px] font-black ${val > 0 ? 'text-white/70' : 'text-white/20'}`}>
                  {t.id}
                </span>
                <span className="text-[10px] font-bold text-white/25">{val > 0 ? `×${val}` : '—'}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: val > 0 ? `rgba(${aura?.rgb ?? '139,92,246'}, 0.8)` : 'transparent',
                    boxShadow: val > 0 ? `0 0 6px rgba(${aura?.rgb ?? '139,92,246'},0.5)` : 'none',
                  }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Orb hero stat ────────────────────────────────────────────────────────────
function OrbDisplay({ orbs }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className="text-4xl leading-none"
        style={{ filter: 'drop-shadow(0 0 12px rgba(251,191,36,0.8))' }}
      >
        ⬡
      </span>
      <p className="text-amber-400 font-black text-3xl leading-none tabular-nums">{orbs}</p>
      <p className="text-amber-500/40 text-[11px] font-bold uppercase tracking-widest">Magic Orbs</p>
    </div>
  )
}

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function CompanionScreen({ companion, traits, orbs, magicState, onNavigate }) {
  const stage          = getEvolutionStage(orbs)
  const dominantTraits = getDominantTraits(traits)
  const primaryAura    = getPrimaryAura(traits)
  const primaryTraitId = dominantTraits[0]?.id ?? 'Courage'
  const speech         = getCompanionSpeech(primaryTraitId, magicState)
  const visualState    = getVisualState(magicState, primaryAura)
  const animalDef      = ANIMALS.find((a) => a.type === companion.type)

  const stateLabel = {
    'No Magic':   'Resting · waiting for you',
    'Some Magic': 'Awakening · feeling the energy',
    'Full Magic': 'Full Power · magic is flowing',
  }[magicState] ?? ''

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto relative">
      <StarField />

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 pt-10 pb-28 space-y-5 relative z-10">

        {/* Companion name header */}
        <div className="text-center">
          <p className="text-[10px] font-black tracking-widest text-violet-400/70 uppercase mb-1">
            Your Companion
          </p>
          <h1 className="text-3xl font-black text-white leading-none">{companion.name}</h1>
          <p className="text-white/30 text-sm mt-1">the {companion.type}</p>
        </div>

        {/* Hero visual — larger than home screen */}
        <div
          className="rounded-3xl py-6 px-4 relative overflow-hidden"
          style={{
            background: visualState.cardBg,
            border: `1px solid ${visualState.borderColor}`,
            transition: 'background 0.5s ease, border-color 0.5s ease',
          }}
        >
          {/* Subtle radial glow behind creature */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 50% 50%, rgba(${primaryAura.rgb},${visualState.auraOpacity * 0.2}) 0%, transparent 70%)`,
            }}
          />

          {/* Scaled-up visual */}
          <div style={{ transform: 'scale(1.25)', transformOrigin: 'center' }}>
            <CompanionVisual
              animalType={companion.type}
              visualState={visualState}
              aura={primaryAura}
              isBursting={false}
            />
          </div>

          {/* State label */}
          <p className="text-center text-white/30 text-xs font-semibold mt-2">{stateLabel}</p>
        </div>

        {/* Orb + stage row */}
        <div className="grid grid-cols-2 gap-3">
          <div
            className="rounded-2xl border flex flex-col items-center justify-center py-5 gap-1"
            style={{ background: 'rgba(251,191,36,0.07)', borderColor: 'rgba(251,191,36,0.22)' }}
          >
            <OrbDisplay orbs={orbs} />
          </div>

          <div
            className="rounded-2xl border flex flex-col items-center justify-center py-5 gap-2"
            style={{ background: `${stage.color}10`, borderColor: `${stage.color}28` }}
          >
            <span className="text-3xl">{stage.symbol}</span>
            <p className="font-black text-base leading-none" style={{ color: stage.color }}>
              {stage.name}
            </p>
            <p className="text-white/30 text-[10px] font-medium text-center px-2">{stage.desc}</p>
          </div>
        </div>

        {/* Evolution progress */}
        <EvolutionProgress orbs={orbs} stage={stage} />

        {/* Personality speech */}
        <div
          className="rounded-2xl border px-4 py-4"
          style={{
            background: `rgba(${primaryAura.rgb},0.07)`,
            borderColor: `rgba(${primaryAura.rgb},0.2)`,
          }}
        >
          <p
            className="text-[10px] font-black tracking-widest uppercase mb-2"
            style={{ color: `rgba(${primaryAura.rgb},0.7)` }}
          >
            {companion.name} says
          </p>
          <p className="text-white/75 text-sm leading-relaxed italic">"{speech}"</p>
          {animalDef && (
            <p className="text-white/25 text-xs mt-2">{animalDef.personality}</p>
          )}
        </div>

        {/* Trait breakdown */}
        <div className="rounded-2xl border px-4 py-4"
          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-black tracking-widest text-white/25 uppercase mb-4">
            Trait Makeup
          </p>
          <TraitBreakdown traits={traits} />
        </div>

      </div>

      <BottomNav activeTab="companion" onNavigate={onNavigate} />
    </div>
  )
}
