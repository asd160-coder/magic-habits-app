import { JOURNAL_CATEGORIES } from '../../data/journalData'

export default function CategorySelector({ selected, onSelect }) {
  return (
    <div>
      <p className="text-[10px] font-black tracking-widest text-white/30 uppercase mb-3">
        Choose a category
      </p>

      {/* Horizontal scroll strip */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {JOURNAL_CATEGORIES.map((cat) => {
          const isSelected = selected === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className="flex-shrink-0 flex flex-col items-center gap-2 rounded-2xl border px-3 pt-3 pb-2.5 w-[88px] transition-all duration-200 active:scale-95"
              style={{
                background: isSelected
                  ? `rgba(${cat.color.rgb},0.15)`
                  : 'rgba(255,255,255,0.03)',
                borderColor: isSelected
                  ? `rgba(${cat.color.rgb},0.55)`
                  : 'rgba(255,255,255,0.07)',
                boxShadow: isSelected
                  ? `0 0 18px rgba(${cat.color.rgb},0.15)`
                  : 'none',
              }}
            >
              <span className="text-2xl leading-none">{cat.emoji}</span>
              <span
                className="text-[11px] font-black leading-tight text-center"
                style={{ color: isSelected ? cat.color.hex : 'rgba(255,255,255,0.45)' }}
              >
                {cat.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Selected category description */}
      {selected && (() => {
        const cat = JOURNAL_CATEGORIES.find((c) => c.id === selected)
        return cat ? (
          <p className="text-white/35 text-xs mt-3" style={{ color: `rgba(${cat.color.rgb},0.6)` }}>
            {cat.desc}
          </p>
        ) : null
      })()}
    </div>
  )
}
