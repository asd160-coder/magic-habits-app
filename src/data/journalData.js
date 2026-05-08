export const JOURNAL_CATEGORIES = [
  {
    id: 'reflection',
    label: 'Reflection',
    emoji: '🪞',
    color: { rgb: '139,92,246', hex: '#8b5cf6' },
    desc: 'Look back. Find meaning.',
  },
  {
    id: 'free',
    label: 'Free Choice',
    emoji: '✏️',
    color: { rgb: '148,163,184', hex: '#94a3b8' },
    desc: 'Write whatever feels right.',
  },
  {
    id: 'random',
    label: 'Random',
    emoji: '🎲',
    color: { rgb: '251,191,36', hex: '#fbbf24' },
    desc: 'A surprise to start.',
  },
  {
    id: 'gratitude',
    label: 'Gratitude',
    emoji: '🙏',
    color: { rgb: '52,211,153', hex: '#34d399' },
    desc: 'Count what you have.',
  },
  {
    id: 'would-you-rather',
    label: 'Would You Rather',
    emoji: '🤔',
    color: { rgb: '56,189,248', hex: '#38bdf8' },
    desc: 'A fun way to know yourself.',
  },
]

export const JOURNAL_PROMPTS = {
  reflection: [
    'What did today teach you?',
    'What felt most meaningful today?',
    'How did you grow today?',
    'What surprised you about yourself recently?',
    'If you could redo one moment today, what would it be and why?',
    'What is one thing you want to do differently tomorrow?',
  ],
  free: [],
  random: [
    'If you could have any superpower, what would it be and why?',
    'Would you rather travel to the past or the future? Explain.',
    'If your life was a movie, what genre would it be and why?',
    'What would you do with one completely free day — no school, no responsibilities?',
    'If you could only eat one meal forever, what would it be?',
    'If you could swap lives with anyone for a day, who and why?',
  ],
  gratitude: [
    'Write 3 things you are genuinely grateful for today.',
    'Who is one person you are grateful for right now? Say why.',
    'What is one small moment from this week that made you smile?',
    'What ability or skill are you grateful you have?',
    'What is something simple — a sound, a smell, a sight — that you appreciate?',
  ],
  'would-you-rather': [
    'Would you rather explore space or the deep ocean? Explain.',
    'Would you rather be able to fly or be invisible? Why?',
    'Would you rather be incredibly rich or incredibly famous?',
    'Would you rather always know the truth or always tell a lie you chose?',
    'Would you rather speak every language or play every instrument?',
    'Would you rather live 100 years in the past or 100 years in the future?',
  ],
}

export function getPromptForCategory(categoryId) {
  const pool = JOURNAL_PROMPTS[categoryId] ?? []
  if (pool.length === 0) return ''
  return pool[Math.floor(Math.random() * pool.length)]
}

export function getCategoryById(id) {
  return JOURNAL_CATEGORIES.find((c) => c.id === id) ?? null
}

export function formatEntryDate(timestamp) {
  const d = new Date(timestamp)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)

  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
