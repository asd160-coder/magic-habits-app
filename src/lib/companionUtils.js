import { TRAITS } from '../data/mockData'

// ─── Evolution stages ──────────────────────────────────────────────────────
export const EVOLUTION_STAGES = [
  { name: 'Baby',    minOrbs: 0,   symbol: '🥚', desc: 'Just awakening',      color: '#94a3b8' },
  { name: 'Padawan', minOrbs: 50,  symbol: '🌱', desc: 'Learning the path',   color: '#86efac' },
  { name: 'Strong',  minOrbs: 150, symbol: '⚡', desc: 'Power emerging',       color: '#fcd34d' },
  { name: 'Purpose', minOrbs: 300, symbol: '🔮', desc: 'Path becoming clear',  color: '#c4b5fd' },
  { name: 'Wisdom',  minOrbs: 500, symbol: '✨', desc: 'True mastery reached', color: '#f0f0ff' },
]

export function getEvolutionStage(orbs) {
  return (
    [...EVOLUTION_STAGES].reverse().find((s) => orbs >= s.minOrbs) ??
    EVOLUTION_STAGES[0]
  )
}

// ─── Trait aura system ─────────────────────────────────────────────────────
export const TRAIT_AURA = {
  Courage:  { hex: '#ef4444', rgb: '239,68,68',    label: 'Fierce',   desc: 'Bold & unstoppable'   },
  Wisdom:   { hex: '#60a5fa', rgb: '96,165,250',   label: 'Serene',   desc: 'Deep & reflective'    },
  Focus:    { hex: '#22d3ee', rgb: '34,211,238',   label: 'Sharp',    desc: 'Precise & clear'      },
  Joy:      { hex: '#fbbf24', rgb: '251,191,36',   label: 'Radiant',  desc: 'Bright & alive'       },
  Kindness: { hex: '#34d399', rgb: '52,211,153',   label: 'Warm',     desc: 'Gentle & steady'      },
  Strength: { hex: '#a78bfa', rgb: '167,139,250',  label: 'Mighty',   desc: 'Grounded & powerful'  },
}

// ─── Dominant traits ────────────────────────────────────────────────────────
export function getDominantTraits(traits) {
  return Object.entries(traits ?? {})
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([id, val]) => {
      const traitDef = TRAITS.find((t) => t.id === id)
      return { id, val, emoji: traitDef?.emoji ?? '✦', aura: TRAIT_AURA[id] ?? TRAIT_AURA.Courage }
    })
}

export function getPrimaryAura(traits) {
  const dominant = getDominantTraits(traits)
  if (dominant.length === 0) return TRAIT_AURA.Courage
  return dominant[0].aura
}

// ─── Speech lines ──────────────────────────────────────────────────────────
const SPEECH = {
  Courage: {
    'No Magic':   'Rest briefly. Then rise.',
    'Some Magic': 'You started the fire. Keep going.',
    'Full Magic': "THIS is what you're made of.",
  },
  Wisdom: {
    'No Magic':   'Every master was once a beginner.',
    'Some Magic': 'Knowledge is building inside you.',
    'Full Magic': 'Today you are exactly who you need to be.',
  },
  Focus: {
    'No Magic':   'Breathe. Clear your mind. Begin.',
    'Some Magic': 'Lock in. One more habit left.',
    'Full Magic': 'Clean execution. Perfect focus today.',
  },
  Joy: {
    'No Magic':   'Even a spark counts. Find yours.',
    'Some Magic': 'Feel that energy? Let it guide you.',
    'Full Magic': 'You made today magical. Literally.',
  },
  Kindness: {
    'No Magic':   'Be gentle with yourself. Then begin.',
    'Some Magic': "You're doing great. One more step.",
    'Full Magic': "You showed up fully today. That's everything.",
  },
  Strength: {
    'No Magic':   'Hard days build the strongest cores.',
    'Some Magic': 'Feel the resistance. Push through it.',
    'Full Magic': 'Maximum strength. You are unstoppable.',
  },
}

export function getCompanionSpeech(primaryTraitId, magicState) {
  const lines = SPEECH[primaryTraitId] ?? SPEECH.Courage
  return lines[magicState] ?? lines['No Magic']
}

// ─── Visual state (intensity by magic state) ───────────────────────────────
export const VISUAL_STATE = {
  'No Magic': {
    emojiOpacity: 0.45,
    emojiScale: 0.82,
    auraOpacity: 0.12,
    auraBlur: 24,
    cardBg: 'linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(30,27,75,0.6) 100%)',
    borderColor: 'rgba(100,116,139,0.25)',
  },
  'Some Magic': {
    emojiOpacity: 0.8,
    emojiScale: 0.92,
    auraOpacity: 0.4,
    auraBlur: 40,
    cardBg: 'linear-gradient(135deg, rgba(69,26,3,0.7) 0%, rgba(15,23,42,0.85) 100%)',
    borderColor: 'rgba(217,119,6,0.3)',
  },
  'Full Magic': {
    emojiOpacity: 1,
    emojiScale: 1,
    auraOpacity: 0.8,
    auraBlur: 60,
    cardBg: null, // computed dynamically from trait color
    borderColor: null,
  },
}

export function getVisualState(magicState, primaryAura) {
  const base = VISUAL_STATE[magicState] ?? VISUAL_STATE['No Magic']
  if (magicState === 'Full Magic' && primaryAura) {
    return {
      ...base,
      cardBg: `linear-gradient(135deg, rgba(${primaryAura.rgb},0.18) 0%, rgba(13,13,26,0.95) 60%)`,
      borderColor: `rgba(${primaryAura.rgb},0.45)`,
    }
  }
  return base
}
