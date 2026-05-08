import { useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { checkAnswer, normaliseAnswer } from '../../data/mathsData'
import AnswerInput from './AnswerInput'

function McqQuestion({ question, color, onResult }) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  function handleSelect(opt) {
    if (submitted) return
    setSelected(opt)
  }

  function handleSubmit() {
    if (!selected || submitted) return
    const correct = normaliseAnswer(selected) === normaliseAnswer(question.answer)
    setSubmitted(true)
    setTimeout(() => onResult(correct), 900)
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        {question.options.map((opt) => {
          const isSelected = selected === opt
          const isCorrect = submitted && normaliseAnswer(opt) === normaliseAnswer(question.answer)
          const isWrong = submitted && isSelected && !isCorrect

          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className="w-full text-left rounded-xl px-4 py-3 border text-sm font-medium
                         transition-all duration-150"
              style={{
                background: isCorrect
                  ? 'rgba(16,185,129,0.12)'
                  : isWrong
                  ? 'rgba(239,68,68,0.1)'
                  : isSelected
                  ? `rgba(${color},0.1)`
                  : 'rgba(255,255,255,0.04)',
                borderColor: isCorrect
                  ? 'rgba(16,185,129,0.4)'
                  : isWrong
                  ? 'rgba(239,68,68,0.35)'
                  : isSelected
                  ? `rgba(${color},0.4)`
                  : 'rgba(255,255,255,0.08)',
                color: isCorrect ? '#6ee7b7' : isWrong ? '#fca5a5' : isSelected ? `rgba(${color},1)` : 'rgba(255,255,255,0.65)',
              }}
            >
              {opt}
            </button>
          )
        })}
      </div>

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="w-full py-3 rounded-xl font-black text-sm tracking-wide transition-all duration-150"
          style={
            selected
              ? { background: `rgba(${color},0.85)`, color: '#fff' }
              : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }
          }
        >
          Check Answer
        </button>
      )}
    </div>
  )
}

function ShortQuestion({ question, color, onResult }) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(null)

  function handleSubmit() {
    if (!value.trim() || submitted) return
    const ok = checkAnswer(value, question)
    setCorrect(ok)
    setSubmitted(true)
    setTimeout(() => onResult(ok), 900)
  }

  return (
    <div className="flex flex-col gap-3">
      <AnswerInput
        value={value}
        onChange={setValue}
        unit={question.unit}
        onSubmit={handleSubmit}
        disabled={submitted}
        color={color}
      />

      {submitted && (
        <div
          className="flex items-start gap-2 rounded-xl px-4 py-3 border text-sm"
          style={
            correct
              ? { background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.25)' }
              : { background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)' }
          }
        >
          {correct ? (
            <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
          ) : (
            <XCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
          )}
          <span style={{ color: correct ? '#6ee7b7' : '#fca5a5' }}>
            {correct ? 'Correct!' : `Not quite — the answer is ${question.answer}${question.unit ?? ''}`}
          </span>
        </div>
      )}

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="w-full py-3 rounded-xl font-black text-sm tracking-wide transition-all duration-150"
          style={
            value.trim()
              ? { background: `rgba(${color},0.85)`, color: '#fff' }
              : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }
          }
        >
          Check Answer
        </button>
      )}
    </div>
  )
}

function GuidedQuestion({ question, color, onResult }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [stepValues, setStepValues] = useState(question.steps.map(() => ''))
  const [stepResults, setStepResults] = useState(question.steps.map(() => null))
  const [done, setDone] = useState(false)

  const step = question.steps[stepIndex]
  const value = stepValues[stepIndex]

  function handleStepSubmit() {
    if (!value.trim()) return
    const ok = step.acceptableAnswers
      ? step.acceptableAnswers.some((a) => normaliseAnswer(a) === normaliseAnswer(value))
      : normaliseAnswer(step.answer) === normaliseAnswer(value)

    const nextResults = [...stepResults]
    nextResults[stepIndex] = ok
    setStepResults(nextResults)

    if (stepIndex < question.steps.length - 1) {
      setTimeout(() => setStepIndex((i) => i + 1), 600)
    } else {
      setDone(true)
      const allCorrect = nextResults.every(Boolean)
      setTimeout(() => onResult(allCorrect), 900)
    }
  }

  function updateValue(v) {
    const next = [...stepValues]
    next[stepIndex] = v
    setStepValues(next)
  }

  return (
    <div className="flex flex-col gap-4">
      {question.steps.map((s, i) => {
        const isActive = i === stepIndex && !done
        const result = stepResults[i]
        const isPast = i < stepIndex || done

        return (
          <div
            key={i}
            className="rounded-xl border px-4 py-3 flex flex-col gap-2"
            style={{
              borderColor: isActive ? `rgba(${color},0.3)` : result === true ? 'rgba(16,185,129,0.2)' : result === false ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.07)',
              background: isActive ? `rgba(${color},0.05)` : 'rgba(255,255,255,0.02)',
              opacity: !isActive && !isPast ? 0.4 : 1,
            }}
          >
            <p className="text-white/50 text-xs font-black uppercase tracking-wider">Step {i + 1}: {s.label}</p>
            {s.hint && <p className="text-white/30 text-xs">{s.hint}</p>}

            {isActive && (
              <div className="flex flex-col gap-2 mt-1">
                <AnswerInput
                  value={stepValues[i]}
                  onChange={updateValue}
                  onSubmit={handleStepSubmit}
                  disabled={false}
                  color={color}
                />
                <button
                  onClick={handleStepSubmit}
                  disabled={!value.trim()}
                  className="w-full py-2.5 rounded-xl font-black text-sm tracking-wide transition-all duration-150"
                  style={
                    value.trim()
                      ? { background: `rgba(${color},0.8)`, color: '#fff' }
                      : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }
                  }
                >
                  Confirm Step
                </button>
              </div>
            )}

            {isPast && result !== null && (
              <div className="flex items-center gap-1.5 text-xs mt-1">
                {result ? (
                  <><CheckCircle2 size={12} className="text-emerald-400" /><span className="text-emerald-400/70">Correct — {stepValues[i]}</span></>
                ) : (
                  <><XCircle size={12} className="text-red-400" /><span className="text-red-400/70">Answer: {s.answer}</span></>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function QuestionCard({ question, packColor, onNext, questionNumber, totalQuestions }) {
  const [result, setResult] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)

  function handleResult(correct) {
    setResult(correct)
    setShowExplanation(true)
  }

  const isGuided = question.type === 'guided'

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span
          className="text-[10px] font-black uppercase tracking-widest"
          style={{ color: `rgba(${packColor},0.6)` }}
        >
          Question {questionNumber} of {totalQuestions}
        </span>
        <span className="text-white/20 text-[10px]">
          {question.type === 'mcq' ? 'Multiple choice' : question.type === 'guided' ? 'Step by step' : 'Short answer'}
        </span>
      </div>

      <p className="text-white font-medium text-base leading-relaxed whitespace-pre-line">
        {question.question}
      </p>

      {question.type === 'mcq' && !result && (
        <McqQuestion question={question} color={packColor} onResult={handleResult} />
      )}
      {question.type === 'short' && !result && (
        <ShortQuestion question={question} color={packColor} onResult={handleResult} />
      )}
      {question.type === 'guided' && !result && (
        <GuidedQuestion question={question} color={packColor} onResult={handleResult} />
      )}

      {result !== null && (
        <div
          className="rounded-xl border px-4 py-3 flex items-start gap-2"
          style={
            result
              ? { background: 'rgba(16,185,129,0.07)', borderColor: 'rgba(16,185,129,0.2)' }
              : { background: 'rgba(239,68,68,0.07)', borderColor: 'rgba(239,68,68,0.18)' }
          }
        >
          {result ? (
            <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
          ) : (
            <XCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
          )}
          <p className="text-white/60 text-sm leading-snug">{question.explanation}</p>
        </div>
      )}

      {result !== null && (
        <button
          onClick={onNext}
          className="w-full py-3.5 rounded-2xl font-black text-sm tracking-wide text-white transition-all duration-150"
          style={{ background: `rgba(${packColor},0.85)` }}
        >
          {questionNumber < totalQuestions ? 'Next Question →' : 'Continue →'}
        </button>
      )}
    </div>
  )
}
