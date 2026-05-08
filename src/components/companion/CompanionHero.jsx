import {
  getEvolutionStage,
  getDominantTraits,
  getPrimaryAura,
  getCompanionSpeech,
  getVisualState,
} from '../../lib/companionUtils'

import CompanionVisual from './CompanionVisual'
import EvolutionBadge from './EvolutionBadge'
import TraitSummary from './TraitSummary'
import CompanionSpeechPreview from './CompanionSpeechPreview'
import CompanionStatsRow from './CompanionStatsRow'

export default function CompanionHero({ companion, traits, orbs, magicState, isBursting }) {
  const stage = getEvolutionStage(orbs)
  const dominantTraits = getDominantTraits(traits)
  const primaryAura = getPrimaryAura(traits)
  const primaryTraitId = dominantTraits[0]?.id ?? 'Courage'
  const speech = getCompanionSpeech(primaryTraitId, magicState)
  const visualState = getVisualState(magicState, primaryAura)

  return (
    <div
      className="rounded-2xl"
      style={{
        background: visualState.cardBg,
        border: `1px solid ${visualState.borderColor}`,
        transition: 'background 0.5s ease, border-color 0.5s ease',
      }}
    >
      <div className="px-4 pt-4 pb-5 space-y-3">

        {/* Stats row */}
        <CompanionStatsRow orbs={orbs} stage={stage} />

        {/* Creature visual */}
        <CompanionVisual
          animalType={companion.type}
          visualState={visualState}
          aura={primaryAura}
          isBursting={isBursting}
        />

        {/* Name + type + badge */}
        <div className="text-center space-y-2">
          <div>
            <h2 className="text-white font-black text-xl leading-none">
              {companion.name}
            </h2>
            <p className="text-white/35 text-xs mt-0.5 font-medium">
              the {companion.type}
            </p>
          </div>
          <div className="flex justify-center">
            <EvolutionBadge stage={stage} />
          </div>
        </div>

        {/* Speech preview */}
        <CompanionSpeechPreview
          speech={speech}
          aura={primaryAura}
          magicState={magicState}
        />

        {/* Trait summary */}
        <div className="pt-1">
          <p className="text-[10px] font-black tracking-widest text-white/20 uppercase text-center mb-2">
            Dominant Traits
          </p>
          <TraitSummary dominantTraits={dominantTraits} />
        </div>

      </div>
    </div>
  )
}
