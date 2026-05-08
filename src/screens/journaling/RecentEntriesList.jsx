import JournalEntryCard from './JournalEntryCard'

export default function RecentEntriesList({ entries }) {
  if (!entries || entries.length === 0) return null

  const recent = entries.slice(0, 3)

  return (
    <div>
      <p className="text-[10px] font-black tracking-widest text-white/25 uppercase mb-3">
        Recent entries
      </p>
      <div className="space-y-2">
        {recent.map((entry) => (
          <JournalEntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  )
}
