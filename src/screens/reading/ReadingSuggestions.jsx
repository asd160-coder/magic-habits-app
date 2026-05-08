import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { READING_SUGGESTIONS } from '../../data/readingData'

function SectionToggle({ title, emoji, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3.5
                   text-left transition-all hover:bg-white/[0.03]"
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{emoji}</span>
          <span className="text-white/60 font-black text-sm">{title}</span>
        </div>
        {open
          ? <ChevronUp size={14} className="text-white/25" />
          : <ChevronDown size={14} className="text-white/25" />
        }
      </button>
      {open && (
        <div className="px-4 pb-3 pt-1 flex flex-col gap-2 border-t border-white/[0.05]">
          {children}
        </div>
      )}
    </div>
  )
}

export default function ReadingSuggestions({ onPick }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[10px] font-black tracking-widest text-white/25 uppercase">
        Need inspiration?
      </p>

      <SectionToggle title="Short Articles" emoji="📰">
        {READING_SUGGESTIONS.articles.map((a) => (
          <button
            key={a.title}
            onClick={() => onPick({ titleOrTopic: a.title, type: 'article' })}
            className="flex items-center gap-3 py-2.5 px-3 rounded-xl
                       bg-white/[0.03] border border-white/[0.06]
                       hover:bg-white/[0.06] hover:border-white/10
                       transition-all text-left"
          >
            <span className="text-xl">{a.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-sm font-medium leading-tight truncate">{a.title}</p>
              <p className="text-white/30 text-xs">{a.topic}</p>
            </div>
            <span className="text-white/20 text-xs shrink-0">Use →</span>
          </button>
        ))}
      </SectionToggle>

      <SectionToggle title="Suggested Books" emoji="📚">
        {READING_SUGGESTIONS.books.map((b) => (
          <button
            key={b.title}
            onClick={() => onPick({ titleOrTopic: b.title, type: 'book' })}
            className="flex items-start gap-3 py-2.5 px-3 rounded-xl
                       bg-white/[0.03] border border-white/[0.06]
                       hover:bg-white/[0.06] hover:border-white/10
                       transition-all text-left"
          >
            <span className="text-xl mt-0.5">📖</span>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-sm font-medium leading-tight">{b.title}</p>
              <p className="text-white/30 text-xs">{b.author} · {b.genre}</p>
            </div>
            <span className="text-white/20 text-xs shrink-0 mt-0.5">Use →</span>
          </button>
        ))}
      </SectionToggle>

      <SectionToggle title="Fun Topics to Explore" emoji="🔍">
        {READING_SUGGESTIONS.funTopics.map((f) => (
          <button
            key={f.title}
            onClick={() => onPick({ titleOrTopic: f.title, type: 'fun-topic' })}
            className="flex items-center gap-3 py-2.5 px-3 rounded-xl
                       bg-white/[0.03] border border-white/[0.06]
                       hover:bg-white/[0.06] hover:border-white/10
                       transition-all text-left"
          >
            <span className="text-xl">{f.emoji}</span>
            <p className="flex-1 text-white/70 text-sm font-medium">{f.title}</p>
            <span className="text-white/20 text-xs shrink-0">Use →</span>
          </button>
        ))}
      </SectionToggle>
    </div>
  )
}
