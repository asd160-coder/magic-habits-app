import { getTypeById, formatReadingDate } from '../../data/readingData'

export default function ReadingEntryCard({ entry }) {
  const typeInfo = getTypeById(entry.type)

  return (
    <div className="rounded-xl px-4 py-3 border bg-fuchsia-500/[0.04] border-fuchsia-500/[0.12]">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5">
          <span className="text-sm">{typeInfo?.emoji ?? '📖'}</span>
          <span className="text-[10px] font-black uppercase tracking-wider text-fuchsia-400/60">
            {typeInfo?.label ?? 'Reading'}
            {entry.genre ? ` · ${entry.genre}` : ''}
          </span>
        </div>
        <span className="text-white/25 text-[10px]">
          {formatReadingDate(entry.timestamp)}
        </span>
      </div>
      <p className="text-white/65 text-sm leading-snug font-medium">
        {entry.titleOrTopic}
      </p>
    </div>
  )
}
