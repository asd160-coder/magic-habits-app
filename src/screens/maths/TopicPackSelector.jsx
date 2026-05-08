import { MATHS_PACKS } from '../../data/mathsData'

export default function TopicPackSelector({ onSelect }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[10px] font-black tracking-widest text-white/25 uppercase">
        Choose a topic
      </p>
      {MATHS_PACKS.map((pack) => (
        <button
          key={pack.id}
          onClick={() => onSelect(pack.id)}
          className="w-full text-left rounded-2xl border px-5 py-4 transition-all duration-200
                     hover:scale-[1.01] active:scale-[0.99]"
          style={{
            background: `rgba(${pack.color.rgb},0.06)`,
            borderColor: `rgba(${pack.color.rgb},0.2)`,
          }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl leading-none mt-0.5">{pack.emoji}</span>
            <div className="flex-1 min-w-0">
              <p
                className="font-black text-base leading-tight"
                style={{ color: `rgba(${pack.color.rgb},0.9)` }}
              >
                {pack.label}
              </p>
              <p className="text-white/40 text-sm mt-1 leading-snug">{pack.desc}</p>
              <p className="text-white/25 text-xs mt-2">5 questions + challenge</p>
            </div>
            <svg
              className="flex-shrink-0 mt-1 opacity-40"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path d="M6 3l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  )
}
