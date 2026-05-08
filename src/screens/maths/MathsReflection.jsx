import { useState } from 'react'

export default function MathsReflection({ prompt, color, onDone }) {
  const [text, setText] = useState('')
  const canSubmit = text.trim().length > 10

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p
          className="text-[10px] font-black uppercase tracking-widest mb-2"
          style={{ color: `rgba(${color},0.6)` }}
        >
          Reflect
        </p>
        <p className="text-white font-medium text-base leading-relaxed">{prompt}</p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a few sentences…"
        rows={6}
        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl
                   px-4 py-4 text-white text-base leading-relaxed resize-none
                   placeholder:text-white/20 outline-none
                   transition-all duration-200"
        style={
          text.length > 0
            ? { borderColor: `rgba(${color},0.3)`, backgroundColor: `rgba(${color},0.04)` }
            : {}
        }
      />

      <div className="flex justify-between items-center px-1">
        <span className="text-white/20 text-xs">
          {text.trim().split(/\s+/).filter(Boolean).length} words
        </span>
        {canSubmit && (
          <span className="text-xs font-medium" style={{ color: `rgba(${color},0.6)` }}>
            ✓ Ready
          </span>
        )}
      </div>

      <button
        onClick={() => canSubmit && onDone()}
        disabled={!canSubmit}
        className="w-full py-4 rounded-2xl font-black text-base tracking-wide transition-all duration-200"
        style={
          canSubmit
            ? { background: `rgba(${color},0.85)`, color: '#fff', boxShadow: `0 0 24px rgba(${color},0.25)` }
            : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }
        }
      >
        Finish Session ✦
      </button>
    </div>
  )
}
