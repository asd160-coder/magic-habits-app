const CREATURE_EMOJI = {
  Dragon:   '🐉',
  Horse:    '🦄',
  Whale:    '🐋',
  Monkey:   '🐒',
  Capybara: '🦫',
  Gecko:    '🦎',
}

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]

export default function CompanionVisual({ animalType, visualState, aura, isBursting }) {
  const emoji = CREATURE_EMOJI[animalType] ?? '🐉'
  const { emojiOpacity, emojiScale, auraOpacity, auraBlur } = visualState
  const auraRgb = aura?.rgb ?? '139,92,246'

  const containerSize = emojiScale >= 1 ? 144 : emojiScale >= 0.9 ? 128 : 110

  return (
    <div className="flex items-center justify-center py-4">
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{ width: containerSize, height: containerSize }}
      >
        {/* Outer glow ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(${auraRgb},${auraOpacity * 0.6}) 0%, rgba(${auraRgb},${auraOpacity * 0.15}) 50%, transparent 75%)`,
            filter: `blur(${auraBlur * 0.5}px)`,
            transform: 'scale(1.6)',
          }}
        />

        {/* Inner aura circle */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(${auraRgb},${auraOpacity * 0.25}) 0%, transparent 70%)`,
            boxShadow: `0 0 ${auraBlur}px rgba(${auraRgb},${auraOpacity * 0.5})`,
          }}
        />

        {/* Creature emoji */}
        <span
          className="relative select-none transition-all duration-500"
          style={{
            fontSize: containerSize * 0.5,
            lineHeight: 1,
            opacity: emojiOpacity,
            transform: `scale(${emojiScale})`,
            filter: auraOpacity > 0.5
              ? `drop-shadow(0 0 12px rgba(${auraRgb},0.6))`
              : 'none',
            transitionProperty: 'opacity, transform, filter',
          }}
        >
          {emoji}
        </span>

        {/* ─── Aura burst overlay ───────────────────────────────── */}
        {isBursting && (
          <>
            {/* White flash */}
            <div
              className="absolute inset-0 rounded-full burst-flash"
              style={{ background: `rgba(${auraRgb},0.45)`, transform: 'scale(1.1)' }}
            />

            {/* Expanding rings */}
            <div
              className="absolute inset-0 rounded-full burst-ring-1"
              style={{ border: `2px solid rgba(${auraRgb},0.7)` }}
            />
            <div
              className="absolute inset-0 rounded-full burst-ring-2"
              style={{ border: `1.5px solid rgba(216,180,254,0.5)` }}
            />
            <div
              className="absolute inset-0 rounded-full burst-ring-3"
              style={{ border: `1px solid rgba(167,139,250,0.35)` }}
            />

            {/* Flying particles — each inside a rotated container so translateY goes outward */}
            {BURST_ANGLES.map((angle, i) => (
              <div
                key={angle}
                className="absolute inset-0 flex items-start justify-center"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div
                  className="burst-particle"
                  style={{
                    animationDelay: `${i * 0.045}s`,
                    background: i % 2 === 0
                      ? `rgba(216,180,254,0.95)`
                      : `rgba(${auraRgb},0.85)`,
                  }}
                />
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
