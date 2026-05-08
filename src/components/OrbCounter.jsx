export default function OrbCounter({ count }) {
  return (
    <div className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/25 rounded-full px-3 py-1.5">
      <span className="text-base leading-none">⬡</span>
      <span className="text-amber-400 font-black text-sm tracking-tight">{count}</span>
      <span className="text-amber-400/50 text-xs font-medium">orbs</span>
    </div>
  )
}
