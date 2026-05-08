import { READING_TYPES, BOOK_GENRES } from '../../data/readingData'

export default function ReadingEntryForm({ titleOrTopic, onTitleChange, selectedType, onTypeChange, selectedGenre, onGenreChange }) {
  const showGenres = selectedType === 'book'

  return (
    <div className="flex flex-col gap-5">

      {/* Title / topic input */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-black tracking-widest text-white/30 uppercase">
          What did you read?
        </label>
        <input
          type="text"
          value={titleOrTopic}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Book title, article name, or topic…"
          className="w-full bg-white/[0.05] border border-white/[0.08] rounded-2xl
                     px-4 py-4 text-white text-base outline-none
                     placeholder:text-white/20
                     focus:border-fuchsia-500/30 focus:bg-white/[0.07]
                     transition-all duration-200"
        />
        {titleOrTopic.length > 0 && (
          <p className="text-fuchsia-400/50 text-xs px-1">✓ Got it</p>
        )}
      </div>

      {/* Type selector */}
      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-black tracking-widest text-white/30 uppercase">
          Reading type
        </label>
        <div className="flex gap-2 flex-wrap">
          {READING_TYPES.map((t) => {
            const active = selectedType === t.id
            return (
              <button
                key={t.id}
                onClick={() => onTypeChange(t.id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-semibold
                           transition-all duration-150"
                style={{
                  background: active ? 'rgba(217,70,239,0.12)' : 'rgba(255,255,255,0.04)',
                  borderColor: active ? 'rgba(217,70,239,0.4)' : 'rgba(255,255,255,0.08)',
                  color: active ? 'rgba(232,121,249,0.95)' : 'rgba(255,255,255,0.45)',
                }}
              >
                <span>{t.emoji}</span>
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Genre selector — only for books */}
      {showGenres && (
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-black tracking-widest text-white/30 uppercase">
            Genre <span className="text-white/20 normal-case font-normal">(optional)</span>
          </label>
          <div className="flex gap-2 flex-wrap">
            {BOOK_GENRES.map((g) => {
              const active = selectedGenre === g
              return (
                <button
                  key={g}
                  onClick={() => onGenreChange(active ? null : g)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-150"
                  style={{
                    background: active ? 'rgba(217,70,239,0.1)' : 'rgba(255,255,255,0.03)',
                    borderColor: active ? 'rgba(217,70,239,0.3)' : 'rgba(255,255,255,0.07)',
                    color: active ? 'rgba(232,121,249,0.85)' : 'rgba(255,255,255,0.35)',
                  }}
                >
                  {g}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
