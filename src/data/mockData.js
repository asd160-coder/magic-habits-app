export const ANIMALS = [
  {
    type: 'Dragon',
    emoji: '🐉',
    personality: 'Bold, fierce, and unstoppable.',
    detail: 'You were born to lead. Obstacles are just stepping stones.',
  },
  {
    type: 'Horse',
    emoji: '🦄',
    personality: 'Fast, free, and graceful.',
    detail: 'You run your own race. No one sets your pace but you.',
  },
  {
    type: 'Whale',
    emoji: '🐋',
    personality: 'Deep, wise, and calm.',
    detail: 'Ancient knowledge flows through you. Still waters run deep.',
  },
  {
    type: 'Monkey',
    emoji: '🐒',
    personality: 'Curious, clever, and playful.',
    detail: 'You find joy in everything. Your creativity is your magic.',
  },
  {
    type: 'Capybara',
    emoji: '🦫',
    personality: 'Chill, kind, and beloved.',
    detail: 'Peace is your superpower. Everyone feels safe around you.',
  },
  {
    type: 'Gecko',
    emoji: '🦎',
    personality: 'Quick, sharp, and adaptable.',
    detail: 'You thrive where others struggle. Nothing escapes your notice.',
  },
]

export const COMPANION_NAMES = {
  Dragon: 'Ember',
  Horse: 'Storm',
  Whale: 'Atlas',
  Monkey: 'Pip',
  Capybara: 'Rumi',
  Gecko: 'Zara',
}

export const TRAITS = [
  { id: 'Courage', emoji: '🔥', desc: 'Face challenges head-on' },
  { id: 'Wisdom', emoji: '📚', desc: 'Learn deep, think clear' },
  { id: 'Focus', emoji: '🎯', desc: 'Lock in and get it done' },
  { id: 'Joy', emoji: '✨', desc: 'Find magic in the small stuff' },
  { id: 'Kindness', emoji: '💚', desc: 'Lift others as you rise' },
  { id: 'Strength', emoji: '⚡', desc: 'Push through when it\'s hard' },
]

export const TOTAL_TRAIT_POINTS = 7

export const MODES = [
  {
    id: 'student',
    label: 'Student Mode',
    emoji: '🎒',
    desc: 'Track daily habits, earn orbs, and grow your companion. Perfect for building strong routines.',
  },
  {
    id: 'igcse',
    label: 'IGCSE Mode',
    emoji: '📋',
    desc: 'Everything in Student Mode plus IGCSE subject tracking and exam prep milestones.',
  },
]

export const HABIT_LABELS = {
  journal: 'Journaling',
  maths: 'Maths',
  reading: 'Reading',
}

export const COACH_MESSAGES = [
  {
    coach: 'Coach Rivera',
    message: 'Every habit you build is a brick in your future palace. Lay one today.',
  },
  {
    coach: 'Coach Chen',
    message: "You don't need to be perfect. You need to be consistent. Show up.",
  },
  {
    coach: 'Coach Amir',
    message: 'Your mind is your most powerful muscle. Train it daily.',
  },
  {
    coach: 'Coach Patel',
    message: "The magic isn't in the big moments — it's in the small ones, done every single day.",
  },
  {
    coach: 'Coach Okonkwo',
    message: 'Champions are made in the moments when they want to stop. Keep going.',
  },
  {
    coach: 'Coach Tanaka',
    message: 'Three habits. Three sparks. Light them all and watch your creature come alive.',
  },
  {
    coach: 'Mr Ajit',
    message: "Let's look at the data: students who show up daily outperform those who cram. You're on the right side of the curve.",
  },
  {
    coach: 'Ms Susie',
    message: "I want you to know — the fact that you're here, doing this, says everything. Keep going.",
  },
  {
    coach: 'Mr Ajit',
    message: 'Habits compound like interest. Every day you practise, the return grows. This is the smart play.',
  },
  {
    coach: 'Ms Susie',
    message: "Some days it's hard to start. That's completely normal. The important thing is you did.",
  },
]

export const HABIT_COACH_MESSAGES = {
  journal: [
    { coach: 'Coach Rivera', message: 'Nice reflection time! Keep that inner voice growing.' },
    { coach: 'Coach Patel', message: 'Words on a page are thoughts made real. Keep going.' },
    { coach: 'Coach Chen', message: 'Your journal is a window into your growth. Beautiful work.' },
    { coach: 'Coach Amir', message: 'That pen is your most powerful weapon. Use it daily.' },
    { coach: 'Mr Ajit', message: "Reflection is the hidden variable in high performance. You're building it." },
    { coach: 'Ms Susie', message: "Writing your thoughts down takes courage. I'm really glad you did that." },
    { coach: 'Coach Tanaka', message: 'Still water. Clear mind. The journal is where you find both.' },
  ],
  maths: [
    { coach: 'Coach Chen', message: 'Numbers bending to your will — love the focus!' },
    { coach: 'Coach Amir', message: 'Every problem you solve makes the next one easier.' },
    { coach: 'Coach Tanaka', message: 'Maths done. Your brain just got measurably stronger.' },
    { coach: 'Coach Okonkwo', message: "Can't argue with the numbers — you did the work." },
    { coach: 'Mr Ajit', message: "Maths is pattern recognition at scale. Every session, your pattern library grows." },
    { coach: 'Ms Susie', message: "Maths can feel intimidating, but you sat with it anyway. That's the whole game." },
    { coach: 'Coach Rivera', message: "Precision and grit — that's what maths builds. You've got both." },
  ],
  reading: [
    { coach: 'Coach Tanaka', message: "Words becoming wisdom. You're building something special." },
    { coach: 'Coach Okonkwo', message: 'Every page you turn is a new doorway. Keep reading.' },
    { coach: 'Coach Patel', message: 'Reading is the habit that powers all the other habits.' },
    { coach: 'Coach Rivera', message: 'The person who reads widely wins broadly. Good work.' },
    { coach: 'Mr Ajit', message: "Readers build larger mental models. You're literally thinking bigger right now." },
    { coach: 'Ms Susie', message: "I love that you made time to read today. It's one of the most caring things you can do for yourself." },
    { coach: 'Coach Chen', message: 'Knowledge stacks. What you read today is paying forward to future you.' },
  ],
}

export const FULL_MAGIC_MESSAGES = [
  { coach: 'Coach Tanaka', message: 'All three. Every single one. You are the standard today.' },
  { coach: 'Coach Rivera', message: 'Full Magic. Your creature is glowing — because YOU showed up.' },
  { coach: 'Coach Okonkwo', message: 'This is what champions look like on ordinary days.' },
  { coach: 'Coach Amir', message: '3 for 3. Your future self is already proud of you.' },
  { coach: 'Mr Ajit', message: "Three habits. Zero excuses. That's a 100% completion rate. Logged." },
  { coach: 'Ms Susie', message: "You did ALL three today. I genuinely couldn't be more proud. That's your magic." },
  { coach: 'Coach Patel', message: 'Full Magic is not luck. It is the result of every small decision you made today.' },
]

export function getHabitCoachMessage(habitId) {
  const pool = HABIT_COACH_MESSAGES[habitId] ?? HABIT_COACH_MESSAGES.journal
  return pool[Math.floor(Math.random() * pool.length)]
}

export function getFullMagicMessage() {
  return FULL_MAGIC_MESSAGES[Math.floor(Math.random() * FULL_MAGIC_MESSAGES.length)]
}

export const HABIT_EMOJIS = {
  journal: '📓',
  maths: '🧮',
  reading: '📖',
}

export const INITIAL_HABITS = [
  { id: 'journal', label: 'Journaling', icon: 'BookOpen', completed: false },
  { id: 'maths', label: 'Maths', icon: 'Calculator', completed: false },
  { id: 'reading', label: 'Reading', icon: 'BookMarked', completed: false },
]

export const INITIAL_STATE = {
  studentName: 'Alex',
  orbs: 30,
  companion: { name: 'Ember', type: 'Dragon' },
}

export function getRandomCoachMessage() {
  return COACH_MESSAGES[Math.floor(Math.random() * COACH_MESSAGES.length)]
}

export function computeMagicState(habits) {
  const count = habits.filter((h) => h.completed).length
  if (count === 0) return 'No Magic'
  if (count < 3) return 'Some Magic'
  return 'Full Magic'
}
