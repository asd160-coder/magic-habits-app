import { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { getPackById, checkAnswer, normaliseAnswer } from '../data/mathsData'
import StarField from '../components/StarField'
import ImageUpload from '../components/ImageUpload'
import TopicPackSelector from './maths/TopicPackSelector'
import MathsProgressBar from './maths/MathsProgressBar'
import QuestionCard from './maths/QuestionCard'
import MathsReflection from './maths/MathsReflection'
import AnswerInput from './maths/AnswerInput'

// ─── Guided challenge (hooks-safe separate component) ────────────────────────
function GuidedChallenge({ ch, color, onDone }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [stepValues, setStepValues] = useState(ch.steps.map(() => ''))
  const [stepResults, setStepResults] = useState(ch.steps.map(() => null))
  const [finished, setFinished] = useState(false)

  const step = ch.steps[stepIndex]
  const value = stepValues[stepIndex]

  function updateValue(v) {
    const next = [...stepValues]
    next[stepIndex] = v
    setStepValues(next)
  }

  function handleStepSubmit() {
    if (!value.trim()) return
    const ok = step.acceptableAnswers
      ? step.acceptableAnswers.some((a) => normaliseAnswer(a) === normaliseAnswer(value))
      : normaliseAnswer(step.answer) === normaliseAnswer(value)

    const nextResults = [...stepResults]
    nextResults[stepIndex] = ok
    setStepResults(nextResults)

    if (stepIndex < ch.steps.length - 1) {
      setTimeout(() => setStepIndex((i) => i + 1), 500)
    } else {
      setFinished(true)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest mb-2"
          style={{ color: `rgba(${color},0.6)` }}>
          Challenge
        </p>
        <p className="text-white font-medium text-base leading-relaxed">{ch.question}</p>
      </div>

      <div className="flex flex-col gap-3">
        {ch.steps.map((s, i) => {
          const isActive = i === stepIndex && !finished
          const result = stepResults[i]
          const isPast = i < stepIndex || finished
          return (
            <div
              key={i}
              className="rounded-xl border px-4 py-3 flex flex-col gap-2 transition-all"
              style={{
                borderColor: isActive
                  ? `rgba(${color},0.3)`
                  : result === true ? 'rgba(16,185,129,0.2)'
                  : result === false ? 'rgba(239,68,68,0.2)'
                  : 'rgba(255,255,255,0.07)',
                background: isActive ? `rgba(${color},0.05)` : 'rgba(255,255,255,0.02)',
                opacity: !isActive && !isPast ? 0.35 : 1,
              }}
            >
              <p className="text-white/50 text-xs font-black uppercase tracking-wider">
                Step {i + 1}: {s.label}
              </p>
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
                    className="w-full py-3 rounded-xl font-black text-sm transition-all min-h-[44px]"
                    style={value.trim()
                      ? { background: `rgba(${color},0.8)`, color: '#fff' }
                      : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }}
                  >
                    Confirm Step
                  </button>
                </div>
              )}

              {isPast && result !== null && (
                <p className="text-xs mt-0.5" style={{ color: result ? '#6ee7b7' : '#fca5a5' }}>
                  {result ? `✓ ${stepValues[i]}` : `Answer: ${s.answer}`}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {finished && (
        <>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/50 text-sm leading-snug">
            {ch.explanation}
          </div>
          <button
            onClick={onDone}
            className="w-full py-4 rounded-2xl font-black text-sm tracking-wide text-white min-h-[44px]"
            style={{ background: `rgba(${color},0.85)` }}
          >
            Continue →
          </button>
        </>
      )}
    </div>
  )
}

// ─── Short-answer challenge (hooks-safe separate component) ──────────────────
function ShortChallenge({ ch, color, onDone }) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(null)

  function handleSubmit() {
    if (!value.trim() || submitted) return
    const ok = checkAnswer(value, ch)
    setCorrect(ok)
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest mb-2"
          style={{ color: `rgba(${color},0.6)` }}>
          Challenge
        </p>
        <p className="text-white font-medium text-base leading-relaxed">{ch.question}</p>
      </div>

      <AnswerInput
        value={value}
        onChange={setValue}
        unit={ch.unit}
        onSubmit={handleSubmit}
        disabled={submitted}
        color={color}
      />

      {submitted && (
        <div
          className="rounded-xl border px-4 py-3 text-sm leading-snug"
          style={correct
            ? { background: 'rgba(16,185,129,0.07)', borderColor: 'rgba(16,185,129,0.2)', color: '#6ee7b7' }
            : { background: 'rgba(239,68,68,0.07)', borderColor: 'rgba(239,68,68,0.18)', color: '#fca5a5' }}
        >
          {correct ? '✓ Correct! ' : `Not quite — answer: ${ch.answer}${ch.unit ?? ''}. `}
          <span className="text-white/40">{ch.explanation}</span>
        </div>
      )}

      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="w-full py-4 rounded-2xl font-black text-sm tracking-wide text-white min-h-[44px]"
          style={value.trim()
            ? { background: `rgba(${color},0.85)` }
            : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }}
        >
          Check Answer
        </button>
      )}

      {submitted && (
        <button
          onClick={onDone}
          className="w-full py-4 rounded-2xl font-black text-sm tracking-wide text-white min-h-[44px]"
          style={{ background: `rgba(${color},0.85)` }}
        >
          Continue →
        </button>
      )}
    </div>
  )
}

// ─── Challenge router ─────────────────────────────────────────────────────────
function ChallengePhase({ pack, onDone }) {
  const ch = pack.challenge
  const color = pack.color.rgb
  if (ch.type === 'guided') {
    return <GuidedChallenge ch={ch} color={color} onDone={onDone} />
  }
  return <ShortChallenge ch={ch} color={color} onDone={onDone} />
}

// ─── Free entry phase ─────────────────────────────────────────────────────────
function FreeEntry({ isCompleted, onComplete, color }) {
  const [text, setText] = useState('')
  const [image, setImage] = useState(null)
  const canSave = text.trim().length > 0 || !!image

  return (
    <div className="flex flex-col gap-5 pt-2 pb-4">
      <div
        className="rounded-2xl border px-5 py-5"
        style={{ background: `rgba(${color},0.05)`, borderColor: `rgba(${color},0.15)` }}
      >
        <p className="text-2xl mb-3">✏️</p>
        <h2 className="text-white font-black text-xl mb-1">What did you work on?</h2>
        <p className="text-white/40 text-sm leading-relaxed">
          Write a few words about the maths you did, or upload a photo of your work.
        </p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Fractions worksheet, algebra homework, past paper questions…"
        rows={4}
        className="w-full rounded-2xl border bg-white/[0.03] px-4 py-3 text-white/80 text-sm
                   leading-relaxed placeholder:text-white/20 resize-none outline-none
                   focus:border-sky-500/40 transition-colors"
        style={{ borderColor: 'rgba(255,255,255,0.1)' }}
      />

      <ImageUpload image={image} onImageChange={setImage} accentRgb={color} />

      <button
        onClick={() => canSave && onComplete({ text: text.trim(), image: image ?? undefined })}
        disabled={!canSave}
        className="w-full py-4 rounded-2xl font-black text-base tracking-wide text-white min-h-[44px] transition-all duration-200"
        style={canSave ? {
          background: `rgba(${color},0.85)`,
          boxShadow: `0 0 28px rgba(${color},0.25)`,
        } : {
          background: 'rgba(255,255,255,0.05)',
          color: 'rgba(255,255,255,0.2)',
          cursor: 'not-allowed',
        }}
      >
        {isCompleted ? 'Log Another Session ✦' : 'Complete Maths ✦'}
      </button>
    </div>
  )
}

// ─── Main screen ─────────────────────────────────────────────────────────────
export default function MathsScreen({ isCompleted, onComplete, onBack }) {
  const [phase, setPhase] = useState('select')
  const [packId, setPackId] = useState(null)
  const [qIndex, setQIndex] = useState(0)

  const pack = packId ? getPackById(packId) : null
  const color = pack?.color.rgb ?? '250,204,21'

  function handleSelectPack(id) {
    setPackId(id)
    setQIndex(0)
    setPhase('intro')
  }

  function handleNextQuestion() {
    const next = qIndex + 1
    if (next < pack.questions.length) {
      setQIndex(next)
    } else {
      setPhase('challenge')
    }
  }

  function handleBack() {
    if (phase === 'select') { onBack(); return }
    if (phase === 'free')   { setPhase('select'); return }
    if (phase === 'intro')  { setPhase('select'); return }
    if (phase === 'question' && qIndex > 0) { setQIndex((i) => i - 1); return }
    if (phase === 'question') { setPhase('intro'); return }
    onBack()
  }

  const totalQ = pack?.questions.length ?? 0
  const showProgress = phase === 'question' && pack

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto screen-enter relative">
      <StarField />

      <header className="flex items-center justify-between px-4 pt-6 pb-4 flex-shrink-0">
        <button
          onClick={handleBack}
          aria-label="Go back"
          className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center
                     text-white/40 hover:text-white/70 hover:border-white/20 transition-all"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="text-center">
          <p className="text-[10px] font-black tracking-widest text-sky-400/70 uppercase">
            Daily Habit
          </p>
          <h1 className="text-white font-black text-lg leading-none">Maths</h1>
        </div>

        {isCompleted ? (
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2.5 py-1">
            <CheckCircle2 size={12} className="text-emerald-400" />
            <span className="text-emerald-400 text-[10px] font-black">Done</span>
          </div>
        ) : (
          <div className="w-11" />
        )}
      </header>

      {showProgress && (
        <div className="px-4 pb-3">
          <MathsProgressBar current={qIndex + 1} total={totalQ} color={color} />
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 pb-12">

        {isCompleted && phase === 'select' && (
          <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 px-4 py-3 mb-5">
            <p className="text-sky-400/70 text-sm">
              ✦ Maths already done today. Pick a pack to practise again.
            </p>
          </div>
        )}

        {phase === 'select' && (
          <>
            <TopicPackSelector onSelect={handleSelectPack} />

            <div className="mt-4 mb-2 flex items-center gap-3">
              <div className="flex-1 h-px bg-white/[0.07]" />
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-white/[0.07]" />
            </div>

            <button
              onClick={() => setPhase('free')}
              className="w-full py-4 rounded-2xl border font-black text-sm text-white/50 tracking-wide
                         hover:text-white/70 hover:border-white/20 transition-all duration-200 min-h-[44px]"
              style={{ borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}
            >
              ✏️  Log my own maths work
            </button>
          </>
        )}

        {phase === 'free' && (
          <FreeEntry isCompleted={isCompleted} onComplete={onComplete} color={color} />
        )}

        {phase === 'intro' && pack && (
          <div className="flex flex-col gap-5 pt-2">
            <div
              className="rounded-2xl border px-5 py-5"
              style={{ background: `rgba(${color},0.05)`, borderColor: `rgba(${color},0.15)` }}
            >
              <p className="text-3xl mb-3">{pack.emoji}</p>
              <h2 className="text-white font-black text-xl mb-3">{pack.intro.title}</h2>
              <p className="text-white/55 text-sm leading-relaxed mb-4">{pack.intro.body}</p>
              <p className="text-white/35 text-xs leading-relaxed">{pack.intro.tip}</p>
            </div>
            <button
              onClick={() => setPhase('question')}
              className="w-full py-4 rounded-2xl font-black text-base tracking-wide text-white min-h-[44px]"
              style={{ background: `rgba(${color},0.85)`, boxShadow: `0 0 24px rgba(${color},0.2)` }}
            >
              Start Questions →
            </button>
          </div>
        )}

        {phase === 'question' && pack && (
          <div className="pt-2">
            <QuestionCard
              key={`${packId}-${qIndex}`}
              question={pack.questions[qIndex]}
              packColor={color}
              onNext={handleNextQuestion}
              questionNumber={qIndex + 1}
              totalQuestions={totalQ}
            />
          </div>
        )}

        {phase === 'challenge' && pack && (
          <div className="pt-2">
            <ChallengePhase key={packId} pack={pack} onDone={() => setPhase('reflection')} />
          </div>
        )}

        {phase === 'reflection' && pack && (
          <div className="pt-2">
            <MathsReflection
              prompt={pack.reflection.prompt}
              color={color}
              onDone={() => setPhase('summary')}
            />
          </div>
        )}

        {phase === 'summary' && pack && (
          <div className="flex flex-col gap-5 pt-2 pb-4">
            <div
              className="rounded-2xl border px-5 py-6 text-center"
              style={{ background: `rgba(${color},0.07)`, borderColor: `rgba(${color},0.2)` }}
            >
              <p className="text-4xl mb-3">🎉</p>
              <h2 className="text-white font-black text-xl mb-3">{pack.summary.title}</h2>
              <p className="text-white/50 text-sm leading-relaxed">{pack.summary.body}</p>
            </div>
            <button
              onClick={onComplete}
              className="w-full py-4 rounded-2xl font-black text-base tracking-wide text-white min-h-[44px]"
              style={{ background: `rgba(${color},0.85)`, boxShadow: `0 0 28px rgba(${color},0.25)` }}
            >
              {isCompleted ? 'Back to Home ✦' : 'Complete Maths ✦'}
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
