import { getCategoryById } from '../../data/journalData'

export default function JournalPromptDisplay({ prompt, categoryId }) {
  const cat = getCategoryById(categoryId)
  if (!prompt || !cat) return null

  return (
    <div
      className="rounded-xl px-4 py-3"
      style={{
        background: `rgba(${cat.color.rgb},0.07)`,
        border: `1px solid rgba(${cat.color.rgb},0.2)`,
      }}
    >
      <p className="text-[10px] font-black tracking-widest uppercase mb-1.5"
        style={{ color: `rgba(${cat.color.rgb},0.6)` }}>
        {cat.emoji} Today's prompt
      </p>
      <p className="text-white/75 text-sm leading-relaxed italic">
        "{prompt}"
      </p>
    </div>
  )
}
