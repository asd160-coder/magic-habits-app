export default function JournalEntryEditor({ text, onChange, categoryId }) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const isFreeChoice = categoryId === 'free'

  return (
    <div className="flex flex-col gap-2">
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          isFreeChoice
            ? 'Write whatever is on your mind…'
            : 'Your thoughts go here…'
        }
        rows={8}
        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl
                   px-4 py-4 text-white text-base leading-relaxed resize-none
                   placeholder:text-white/20 outline-none
                   focus:border-emerald-500/30 focus:bg-white/[0.06]
                   transition-all duration-200"
        style={{ fontFamily: 'inherit' }}
      />
      <div className="flex justify-between items-center px-1">
        <span className="text-white/20 text-xs">
          {text.length === 0 ? 'Start writing…' : `${words} word${words !== 1 ? 's' : ''}`}
        </span>
        {text.length > 0 && (
          <span className="text-emerald-500/40 text-xs font-medium">✓ Ready to save</span>
        )}
      </div>
    </div>
  )
}
