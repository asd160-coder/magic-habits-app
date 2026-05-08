import { getCategoryById, formatEntryDate } from '../../data/journalData'

export default function JournalEntryCard({ entry }) {
  const cat = getCategoryById(entry.category)
  const preview = entry.content.split('\n')[0].slice(0, 90)
  const truncated = entry.content.length > 90

  return (
    <div
      className="rounded-xl px-4 py-3 border"
      style={{
        background: cat ? `rgba(${cat.color.rgb},0.05)` : 'rgba(255,255,255,0.03)',
        borderColor: cat ? `rgba(${cat.color.rgb},0.15)` : 'rgba(255,255,255,0.07)',
      }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-sm">{cat?.emoji ?? '📓'}</span>
          <span
            className="text-[10px] font-black uppercase tracking-wider"
            style={{ color: cat ? `rgba(${cat.color.rgb},0.7)` : 'rgba(255,255,255,0.3)' }}
          >
            {cat?.label ?? 'Journal'}
          </span>
        </div>
        <span className="text-white/25 text-[10px]">
          {formatEntryDate(entry.timestamp)}
        </span>
      </div>

      <p className="text-white/55 text-sm leading-snug">
        {preview}{truncated ? '…' : ''}
      </p>
    </div>
  )
}
