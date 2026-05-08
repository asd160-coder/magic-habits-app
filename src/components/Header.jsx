import OrbCounter from './OrbCounter'

export default function Header({ orbs, studentName }) {
  return (
    <header className="px-4 pt-6 pb-3 flex items-center justify-between">
      <div>
        <p className="text-xs font-bold tracking-widest text-violet-400 uppercase mb-0.5">
          ✦ Daily Training
        </p>
        <h1 className="text-2xl font-black text-white tracking-tight leading-none">
          Magic Habits
        </h1>
      </div>
      <div className="flex flex-col items-end gap-1">
        <OrbCounter count={orbs} />
        <p className="text-white/40 text-xs font-medium">{studentName}</p>
      </div>
    </header>
  )
}
