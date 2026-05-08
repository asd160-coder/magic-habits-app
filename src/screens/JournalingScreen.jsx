import { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import StarField from '../components/StarField'
import ImageUpload from '../components/ImageUpload'
import { getPromptForCategory } from '../data/journalData'
import CategorySelector from './journaling/CategorySelector'
import JournalPromptDisplay from './journaling/JournalPromptDisplay'
import JournalEntryEditor from './journaling/JournalEntryEditor'
import RecentEntriesList from './journaling/RecentEntriesList'

export default function JournalingScreen({ entries, isCompleted, onSave, onBack }) {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [currentPrompt, setCurrentPrompt] = useState('')
  const [text, setText] = useState('')
  const [image, setImage] = useState(null)

  function handleSelectCategory(id) {
    setSelectedCategory(id)
    setCurrentPrompt(getPromptForCategory(id))
    setText('')
    setImage(null)
  }

  function handleSave() {
    if (!selectedCategory || (!text.trim() && !image)) return

    const entry = {
      id: Date.now().toString(),
      category: selectedCategory,
      prompt: currentPrompt,
      content: text.trim(),
      image: image ?? undefined,
      timestamp: new Date(),
    }

    onSave(entry)
  }

  const canSave = !!selectedCategory && (text.trim().length > 0 || !!image)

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
          <p className="text-[10px] font-black tracking-widest text-emerald-400/70 uppercase">
            Daily Habit
          </p>
          <h1 className="text-white font-black text-lg leading-none">Journaling</h1>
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
      <div className="flex-1 overflow-y-auto px-4 pb-36 space-y-5">

        {/* Already completed notice */}
        {isCompleted && (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
            <p className="text-emerald-400/70 text-sm">
              ✦ You already journaled today. You can still write another entry below.
            </p>
          </div>
        )}

        <CategorySelector
          selected={selectedCategory}
          onSelect={handleSelectCategory}
        />

        {selectedCategory && selectedCategory !== 'free' && (
          <JournalPromptDisplay
            prompt={currentPrompt}
            categoryId={selectedCategory}
          />
        )}

        {selectedCategory && (
          <JournalEntryEditor
            text={text}
            onChange={setText}
            categoryId={selectedCategory}
          />
        )}

        {selectedCategory && (
          <ImageUpload
            image={image}
            onImageChange={setImage}
            accentRgb="52,211,153"
          />
        )}

        {!selectedCategory && (
          <div className="text-center py-8">
            <p className="text-white/20 text-sm">
              Select a category above to begin writing.
            </p>
          </div>
        )}

        <RecentEntriesList entries={entries} />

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
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            boxShadow: '0 0 30px rgba(16,185,129,0.3)',
            color: '#ffffff',
          } : {
            background: 'rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.2)',
            cursor: 'not-allowed',
          }}
        >
          {isCompleted ? 'Save Another Entry ✦' : 'Complete Journaling ✦'}
        </button>
      </div>

    </div>
  )
}
