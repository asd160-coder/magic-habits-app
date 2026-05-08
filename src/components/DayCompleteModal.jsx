import { useState } from 'react'

const CREATURE_EMOJI = {
  Dragon:   '🐉',
  Horse:    '🦄',
  Whale:    '🐋',
  Monkey:   '🐒',
  Capybara: '🦫',
  Gecko:    '🦎',
}

export default function DayCompleteModal({ companion, onSave, onSkip }) {
  const [text, setText] = useState('')
  const canSave = text.trim().length > 0
  const emoji = CREATURE_EMOJI[companion?.type] ?? '🐉'

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-8"
      style={{ background: 'rgba(5,4,20,0.85)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6 modal-enter"
        style={{
          background: 'linear-gradient(160deg, rgba(30,15,60,0.99) 0%, rgba(13,13,26,0.99) 100%)',
          border: '1px solid rgba(167,139,250,0.3)',
          boxShadow: '0 0 60px rgba(139,92,246,0.18), 0 24px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Companion + stars */}
        <div className="text-center mb-5">
          <div className="relative inline-flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(167,139,250,0.3) 0%, transparent 70%)',
                transform: 'scale(2)',
              }}
            />
            <span className="relative text-6xl">{emoji}</span>
          </div>

          <div className="mt-4">
            <p className="text-[10px] font-black tracking-[0.25em] text-violet-400/70 uppercase mb-1">
              ✦ Full Magic ✦
            </p>
            <h2 className="text-white font-black text-2xl leading-tight">
              You did it!
            </h2>
            <p className="text-white/45 text-sm mt-1.5 leading-snug">
              All three habits complete. {companion?.name} is glowing.
            </p>
          </div>
        </div>

        {/* Reflection prompt */}
        <div className="mb-4">
          <p className="text-white/65 text-sm font-semibold mb-3 text-center">
            How are you feeling right now?
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write anything — proud, tired, happy, surprised…"
            rows={4}
            autoFocus
            className="w-full bg-white/[0.05] border border-white/[0.08] rounded-2xl
                       px-4 py-3.5 text-white text-sm leading-relaxed resize-none
                       placeholder:text-white/20 outline-none
                       focus:border-violet-500/30 focus:bg-white/[0.07]
                       transition-all duration-200"
          />
        </div>

        {/* Actions */}
        <button
          onClick={() => canSave && onSave(text.trim())}
          disabled={!canSave}
          className="w-full py-4 rounded-2xl font-black text-base tracking-wide mb-3
                     transition-all duration-200"
          style={canSave ? {
            background: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)',
            boxShadow: '0 0 30px rgba(139,92,246,0.35)',
            color: '#fff',
          } : {
            background: 'rgba(255,255,255,0.05)',
            color: 'rgba(255,255,255,0.2)',
            cursor: 'not-allowed',
          }}
        >
          Save Reflection ✦
        </button>

        <button
          onClick={onSkip}
          className="w-full py-2 text-white/25 text-sm font-medium hover:text-white/40 transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  )
}
