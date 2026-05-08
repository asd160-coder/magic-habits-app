import { useState } from 'react'
import { ArrowLeft, CheckCircle2, BookOpen } from 'lucide-react'
import StarField from '../components/StarField'
import ReadingEntryForm from './reading/ReadingEntryForm'
import ReadingSuggestions from './reading/ReadingSuggestions'
import ReadingHistoryList from './reading/ReadingHistoryList'

export default function ReadingScreen({ entries, isCompleted, onSave, onBack }) {
  const [titleOrTopic, setTitleOrTopic] = useState('')
  const [selectedType, setSelectedType] = useState('book')
  const [selectedGenre, setSelectedGenre] = useState(null)

  const canSave = titleOrTopic.trim().length > 0

  function handleSave() {
    if (!canSave) return
    const entry = {
      id: Date.now().toString(),
      titleOrTopic: titleOrTopic.trim(),
      type: selectedType,
      genre: selectedGenre ?? undefined,
      timestamp: new Date(),
    }
    onSave(entry)
  }

  function handlePickSuggestion({ titleOrTopic: t, type }) {
    setTitleOrTopic(t)
    setSelectedType(type)
    setSelectedGenre(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="h-[100dvh] bg-[#0d0d1a] flex flex-col max-w-md mx-auto screen-enter relative">
      <StarField />

      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-6 pb-4 flex-shrink-0">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center
                     text-white/40 hover:text-white/70 hover:border-white/20 transition-all"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="text-center">
          <p className="text-[10px] font-black tracking-widest text-fuchsia-400/70 uppercase">
            Daily Habit
          </p>
          <h1 className="text-white font-black text-lg leading-none">Reading</h1>
        </div>

        {isCompleted ? (
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2.5 py-1">
            <CheckCircle2 size={12} className="text-emerald-400" />
            <span className="text-emerald-400 text-[10px] font-black">Done</span>
          </div>
        ) : (
          <div className="w-11" />
        )}
      </header>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-36 space-y-6">

        {/* Already completed notice */}
        {isCompleted && (
          <div className="rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5 px-4 py-3">
            <p className="text-fuchsia-400/70 text-sm">
              ✦ Reading already logged today. You can add another entry below.
            </p>
          </div>
        )}

        {/* Warm intro prompt — only when no history and not completed */}
        {!isCompleted && entries.length === 0 && (
          <div
            className="rounded-2xl border px-5 py-5 flex items-start gap-4"
            style={{ background: 'rgba(217,70,239,0.05)', borderColor: 'rgba(217,70,239,0.12)' }}
          >
            <BookOpen size={22} className="text-fuchsia-400/60 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white/70 font-semibold text-sm leading-snug">
                Even 10 minutes counts.
              </p>
              <p className="text-white/35 text-sm mt-1 leading-snug">
                A chapter, an article, a fun topic — log what you read and earn your orbs.
              </p>
            </div>
          </div>
        )}

        {/* Entry form */}
        <ReadingEntryForm
          titleOrTopic={titleOrTopic}
          onTitleChange={setTitleOrTopic}
          selectedType={selectedType}
          onTypeChange={(t) => { setSelectedType(t); setSelectedGenre(null) }}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
        />

        {/* Suggestions */}
        <ReadingSuggestions onPick={handlePickSuggestion} />

        {/* Reading history */}
        <ReadingHistoryList entries={entries} />

      </div>

      {/* Fixed save button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pb-8 pt-4
                      bg-gradient-to-t from-[#0d0d1a] via-[#0d0d1a]/95 to-transparent pointer-events-none">
        <button
          onClick={handleSave}
          disabled={!canSave}
          className="w-full py-4 rounded-2xl font-black text-base tracking-wide
                     transition-all duration-200 pointer-events-auto"
          style={canSave ? {
            background: 'linear-gradient(135deg, #a21caf 0%, #d946ef 100%)',
            boxShadow: '0 0 30px rgba(217,70,239,0.3)',
            color: '#ffffff',
          } : {
            background: 'rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.2)',
            cursor: 'not-allowed',
          }}
        >
          {isCompleted ? 'Log Another Entry ✦' : 'Complete Reading ✦'}
        </button>
      </div>

    </div>
  )
}
