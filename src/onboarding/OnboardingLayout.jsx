import { ArrowLeft } from 'lucide-react'
import StepProgress from './StepProgress'
import StarField from '../components/StarField'

export default function OnboardingLayout({
  step,
  totalSteps,
  onBack,
  onContinue,
  canContinue = true,
  continueLabel = 'Continue',
  showProgress = true,
  children,
}) {
  const showBack = step > 0

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto screen-enter relative">
      <StarField />
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4 flex-shrink-0">
        <button
          onClick={onBack}
          aria-label="Go back"
          className={`w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center
            text-white/40 hover:text-white/70 hover:border-white/20 transition-all
            ${showBack ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex-1 flex justify-center px-4">
          {showProgress && step > 0 && (
            <StepProgress current={step} total={totalSteps} />
          )}
        </div>

        <div className="w-9" />
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {children}
      </div>

      {/* Continue button */}
      <div className="px-4 pb-8 pt-3 flex-shrink-0">
        <button
          onClick={onContinue}
          disabled={!canContinue}
          className={`w-full py-4 rounded-2xl font-black text-base tracking-wide transition-all duration-200
            ${canContinue
              ? 'bg-violet-600 text-white hover:bg-violet-500 active:scale-[0.98] shadow-[0_0_30px_rgba(139,92,246,0.3)]'
              : 'bg-white/5 text-white/20 cursor-not-allowed'
            }
          `}
        >
          {continueLabel}
        </button>
      </div>
    </div>
  )
}
