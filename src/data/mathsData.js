export const MATHS_PACKS = [
  {
    id: 'decimals',
    label: 'Decimals Foundation',
    emoji: '🔢',
    color: { hex: '#38bdf8', rgb: '56,189,248' },
    desc: 'Order, convert, and calculate with decimal numbers.',
    intro: {
      title: 'Decimals Foundation',
      body: 'Decimals are just fractions written in a different way. Place value is everything — the digit after the decimal point is tenths, then hundredths, then thousandths. Take your time with each question.',
      tip: '💡 Tip: Line up the decimal points when adding or subtracting.',
    },
    questions: [
      {
        id: 'd1',
        type: 'mcq',
        question: 'Put these numbers in order from smallest to largest:\n0.9   0.035   0.003   0.539   0.5',
        options: [
          '0.003, 0.035, 0.5, 0.539, 0.9',
          '0.003, 0.035, 0.539, 0.5, 0.9',
          '0.035, 0.003, 0.5, 0.539, 0.9',
          '0.9, 0.539, 0.5, 0.035, 0.003',
        ],
        answer: '0.003, 0.035, 0.5, 0.539, 0.9',
        explanation: 'Compare digit by digit starting from the tenths place. 0.003 < 0.035 < 0.5 < 0.539 < 0.9.',
      },
      {
        id: 'd2',
        type: 'short',
        question: 'Write 0.6 as a percentage.',
        answer: '60',
        acceptableAnswers: ['60', '60%'],
        explanation: 'Multiply by 100 to convert a decimal to a percentage: 0.6 × 100 = 60%.',
        unit: '%',
      },
      {
        id: 'd3',
        type: 'mcq',
        question: 'Convert 85% to a decimal.',
        options: ['8.5', '0.85', '0.085', '85.0'],
        answer: '0.85',
        explanation: 'Divide by 100 to convert a percentage to a decimal: 85 ÷ 100 = 0.85.',
      },
      {
        id: 'd4',
        type: 'short',
        question: 'Calculate  1.5 + 0.75',
        answer: '2.25',
        acceptableAnswers: ['2.25'],
        explanation: 'Line up the decimal points: 1.50 + 0.75 = 2.25.',
      },
      {
        id: 'd5',
        type: 'mcq',
        question: 'Which of these is the largest number?',
        options: ['0.07', '0.7', '0.007', '0.071'],
        answer: '0.7',
        explanation: '0.7 = 7 tenths. The others are all smaller: 0.071 < 0.07 < 0.7.',
      },
    ],
    challenge: {
      id: 'dc',
      type: 'guided',
      question: 'A swimming pool is 25.4 m long. A swimmer completes 10 lengths. How far have they swum in kilometres?',
      steps: [
        { label: 'Total metres', hint: 'Multiply 25.4 by 10', answer: '254', acceptableAnswers: ['254', '254m', '254 m'] },
        { label: 'Convert to km', hint: 'Divide metres by 1000', answer: '0.254', acceptableAnswers: ['0.254', '0.254km', '0.254 km'] },
      ],
      explanation: '25.4 × 10 = 254 m. Then 254 ÷ 1000 = 0.254 km.',
    },
    reflection: {
      prompt: 'Which part of decimals feels trickiest for you right now — ordering, converting, or calculating? Why?',
    },
    summary: {
      title: 'Decimals done! 🔢',
      body: 'You worked through ordering, converting between decimals and percentages, and adding decimals. Keep practising these and they\'ll become second nature.',
    },
  },
  {
    id: 'percentages',
    label: 'Percentages Foundation',
    emoji: '%',
    color: { hex: '#a78bfa', rgb: '167,139,250' },
    desc: 'Find percentages, calculate increases and decreases, and reverse them.',
    intro: {
      title: 'Percentages Foundation',
      body: 'Percent means "out of 100." To find a percentage of an amount, convert the percentage to a decimal and multiply. For reverse percentages, think about what 100% represents.',
      tip: '💡 Tip: To find X% of Y, calculate Y × (X ÷ 100).',
    },
    questions: [
      {
        id: 'p1',
        type: 'short',
        question: 'Find 23% of 450.',
        answer: '103.5',
        acceptableAnswers: ['103.5'],
        explanation: '450 × 0.23 = 103.5',
      },
      {
        id: 'p2',
        type: 'mcq',
        question: 'Which calculation correctly finds 15% of 200?',
        options: ['200 ÷ 15', '200 × 0.15', '200 × 15', '200 ÷ 0.15'],
        answer: '200 × 0.15',
        explanation: 'Convert 15% to a decimal (0.15) and multiply: 200 × 0.15 = 30.',
      },
      {
        id: 'p3',
        type: 'guided',
        question: 'A jacket costs £80 and is reduced by 25%. What is the sale price?',
        steps: [
          { label: 'Find 25% of £80', hint: '80 × 0.25', answer: '20', acceptableAnswers: ['20', '£20'] },
          { label: 'Subtract from original', hint: '80 − 20', answer: '60', acceptableAnswers: ['60', '£60'] },
        ],
        explanation: '25% of £80 = £20. Sale price = £80 − £20 = £60.',
      },
      {
        id: 'p4',
        type: 'short',
        question: 'A price after a 30% reduction is £31.50. What was the original price?',
        answer: '45',
        acceptableAnswers: ['45', '£45', '45.00', '£45.00'],
        explanation: '£31.50 is 70% of the original. Original = 31.50 ÷ 0.70 = £45.',
        unit: '£',
      },
      {
        id: 'p5',
        type: 'mcq',
        question: 'A town\'s population grew from 7500 to 8265. What is the percentage increase?',
        options: ['9.8%', '10.2%', '10%', '11%'],
        answer: '10.2%',
        explanation: 'Increase = 765. Percentage increase = (765 ÷ 7500) × 100 = 10.2%.',
      },
    ],
    challenge: {
      id: 'pc',
      type: 'short',
      question: 'A house was bought for £250,000. It is now worth £285,000. What is the percentage increase in value?',
      answer: '14',
      acceptableAnswers: ['14', '14%'],
      explanation: 'Increase = £35,000. Percentage increase = (35,000 ÷ 250,000) × 100 = 14%.',
      unit: '%',
    },
    reflection: {
      prompt: 'Reverse percentages can feel confusing at first. In your own words, explain how you would find an original price if you only know the sale price and the discount percentage.',
    },
    summary: {
      title: 'Percentages complete! %',
      body: 'You tackled percentage of an amount, increase and decrease, and a reverse percentage. These skills appear everywhere — from discounts to data analysis.',
    },
  },
]

export function getPackById(id) {
  return MATHS_PACKS.find((p) => p.id === id) ?? null
}

export function normaliseAnswer(raw) {
  return raw.trim().replace(/^£/, '').replace(/%$/, '').replace(/\s+(m|km|km²)$/i, '').trim().toLowerCase()
}

export function checkAnswer(userRaw, question) {
  const user = normaliseAnswer(userRaw)
  if (question.acceptableAnswers) {
    return question.acceptableAnswers.some((a) => normaliseAnswer(a) === user)
  }
  return normaliseAnswer(question.answer) === user
}
