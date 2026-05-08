export default function AnswerInput({ value, onChange, unit, onSubmit, disabled, color }) {
  function handleKey(e) {
    if (e.key === 'Enter' && !disabled) onSubmit()
  }

  return (
    <div className="flex gap-2 items-center">
      {unit && (
        <span className="text-white/50 font-black text-lg">{unit}</span>
      )}
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Your answer…"
        disabled={disabled}
        className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl
                   px-4 py-3 text-white text-base outline-none
                   placeholder:text-white/20
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-150"
        style={
          !disabled
            ? { borderColor: `rgba(${color},0.3)`, backgroundColor: `rgba(${color},0.04)` }
            : {}
        }
      />
    </div>
  )
}
