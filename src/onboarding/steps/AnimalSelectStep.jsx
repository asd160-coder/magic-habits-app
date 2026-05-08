import { ANIMALS } from '../../data/mockData'

export default function AnimalSelectStep({ selected, onSelect }) {
  return (
    <div className="pt-2 pb-2">
      <p className="text-[10px] font-black tracking-[0.25em] text-violet-400 uppercase mb-1">
        Step 1 of 5
      </p>
      <h2 className="text-2xl font-black text-white mb-1">Choose your companion.</h2>
      <p className="text-white/40 text-sm mb-6">
        This creature will grow alongside you. Choose wisely — or trust your gut.
      </p>

      <div className="grid grid-cols-2 gap-3">
        {ANIMALS.map((animal) => {
          const isSelected = selected === animal.type
          return (
            <button
              key={animal.type}
              onClick={() => onSelect(animal.type)}
              className={`
                flex flex-col items-center text-center p-4 rounded-2xl border transition-all duration-200
                active:scale-[0.97]
                ${isSelected
                  ? 'bg-violet-600/20 border-violet-500/60 shadow-[0_0_20px_rgba(139,92,246,0.2)]'
                  : 'bg-white/[0.04] border-white/[0.08] hover:border-white/20'
                }
              `}
            >
              <span className="text-4xl mb-2">{animal.emoji}</span>
              <span className={`text-sm font-black mb-1 ${isSelected ? 'text-violet-300' : 'text-white'}`}>
                {animal.type}
              </span>
              <span className="text-white/40 text-[11px] leading-snug">{animal.personality}</span>

              {isSelected && (
                <div className="mt-2 text-[10px] font-bold text-violet-400 bg-violet-500/10 rounded-full px-2 py-0.5">
                  ✦ Selected
                </div>
              )}
            </button>
          )
        })}
      </div>

      {selected && (
        <div className="mt-4 rounded-xl border border-violet-500/20 bg-violet-500/5 p-3">
          <p className="text-violet-300/80 text-xs leading-relaxed italic">
            "{ANIMALS.find((a) => a.type === selected)?.detail}"
          </p>
        </div>
      )}
    </div>
  )
}
