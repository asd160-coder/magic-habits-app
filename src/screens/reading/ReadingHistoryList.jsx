import ReadingEntryCard from './ReadingEntryCard'

export default function ReadingHistoryList({ entries }) {
  if (!entries || entries.length === 0) return null

  const recent = entries.slice(0, 5)

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[10px] font-black tracking-widest text-white/25 uppercase">
        Recent reading
      </p>
      <div className="flex flex-col gap-2">
        {recent.map((entry) => (
          <ReadingEntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  )
}
