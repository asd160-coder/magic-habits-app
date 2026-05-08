export default function DailyResetButton({ onReset }) {
  return (
    <button
      onClick={onReset}
      className="w-full py-2.5 rounded-xl border border-white/[0.06] text-white/20 text-xs
                 font-bold tracking-widest uppercase hover:border-white/15 hover:text-white/35
                 transition-all active:scale-95"
    >
      ↺ Reset Day
    </button>
  )
}
