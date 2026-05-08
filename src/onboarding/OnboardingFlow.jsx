import { useState } from 'react'
import { TRAITS, TOTAL_TRAIT_POINTS } from '../data/mockData'
import OnboardingLayout from './OnboardingLayout'
import WelcomeStep from './steps/WelcomeStep'
import AnimalSelectStep from './steps/AnimalSelectStep'
import TraitAllocationStep from './steps/TraitAllocationStep'
import WeakestHabitStep from './steps/WeakestHabitStep'
import GoalSetupStep from './steps/GoalSetupStep'
import ModeSelectStep from './steps/ModeSelectStep'
import FinishStep from './steps/FinishStep'

const STEP_COUNT = 5 // configuring steps (excludes welcome and finish)

const INITIAL_TRAITS = Object.fromEntries(TRAITS.map((t) => [t.id, 0]))

const STEPS = ['welcome', 'animal', 'traits', 'weakestHabit', 'goals', 'mode', 'finish']

function canAdvance(step, data) {
  switch (step) {
    case 'welcome':
      return true
    case 'animal':
      return !!data.animal
    case 'traits': {
      const used = Object.values(data.traits).reduce((s, v) => s + v, 0)
      return used === TOTAL_TRAIT_POINTS
    }
    case 'weakestHabit':
      return !!data.weakestHabit
    case 'goals':
      return data.goals.some((g) => g.trim().length > 0)
    case 'mode':
      return !!data.mode
    case 'finish':
      return true
    default:
      return false
  }
}

export default function OnboardingFlow({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [data, setData] = useState({
    animal: null,
    traits: INITIAL_TRAITS,
    weakestHabit: null,
    goals: ['', '', ''],
    mode: null,
  })

  const currentStep = STEPS[stepIndex]
  const isWelcome = currentStep === 'welcome'
  const isFinish = currentStep === 'finish'

  // Progress uses steps 1-5 (animal through mode)
  const progressStep = isWelcome ? 0 : isFinish ? STEP_COUNT : stepIndex

  function goNext() {
    if (isFinish) {
      onComplete(data)
      return
    }
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1))
  }

  function goBack() {
    setStepIndex((i) => Math.max(i - 1, 0))
  }

  function update(key, value) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  const canContinue = canAdvance(currentStep, data)

  function continueLabel() {
    if (isWelcome) return 'Begin your journey ✦'
    if (isFinish) return 'Enter the app →'
    return 'Continue'
  }

  function renderStep() {
    switch (currentStep) {
      case 'welcome':
        return <WelcomeStep />
      case 'animal':
        return (
          <AnimalSelectStep
            selected={data.animal}
            onSelect={(v) => update('animal', v)}
          />
        )
      case 'traits':
        return (
          <TraitAllocationStep
            traits={data.traits}
            onUpdate={(v) => update('traits', v)}
          />
        )
      case 'weakestHabit':
        return (
          <WeakestHabitStep
            selected={data.weakestHabit}
            onSelect={(v) => update('weakestHabit', v)}
          />
        )
      case 'goals':
        return (
          <GoalSetupStep
            goals={data.goals}
            onUpdate={(v) => update('goals', v)}
          />
        )
      case 'mode':
        return (
          <ModeSelectStep
            selected={data.mode}
            onSelect={(v) => update('mode', v)}
          />
        )
      case 'finish':
        return <FinishStep data={data} />
      default:
        return null
    }
  }

  if (isWelcome) {
    return <WelcomeStep onContinue={goNext} />
  }

  return (
    <OnboardingLayout
      step={progressStep}
      totalSteps={STEP_COUNT}
      onBack={goBack}
      onContinue={goNext}
      canContinue={canContinue}
      continueLabel={continueLabel()}
      showProgress={!isFinish}
    >
      {renderStep()}
    </OnboardingLayout>
  )
}
