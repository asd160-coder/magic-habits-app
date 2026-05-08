import TeacherAvatar from '../../components/teacher/TeacherAvatar'
import StarField from '../../components/StarField'
import { TEACHERS } from '../../data/teacherData'

const ajit = TEACHERS.find((t) => t.id === 'ajit')
const kiki = TEACHERS.find((t) => t.id === 'kiki')

function CornerCard({ teacher, size = 72, rotate, style }) {
  return (
    <div
      className="corner-float"
      style={{
        '--corner-rotate': `rotate(${rotate}deg)`,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          background: `rgba(${teacher.accentColor.rgb}, 0.10)`,
          border: `1.5px solid rgba(${teacher.accentColor.rgb}, 0.30)`,
          borderRadius: 18,
          padding: 8,
          backdropFilter: 'blur(8px)',
          boxShadow: `0 4px 24px rgba(${teacher.accentColor.rgb}, 0.12)`,
        }}
      >
        <TeacherAvatar teacher={teacher} size={size} />
      </div>
    </div>
  )
}

function CornerAnimal({ emoji, color, rotate, style }) {
  return (
    <div
      className="corner-float"
      style={{
        '--corner-rotate': `rotate(${rotate}deg)`,
        transform: `rotate(${rotate}deg)`,
        animationDelay: '1.2s',
        ...style,
      }}
    >
      <div
        style={{
          background: `rgba(${color}, 0.10)`,
          border: `1.5px solid rgba(${color}, 0.28)`,
          borderRadius: 18,
          padding: 14,
          fontSize: 44,
          lineHeight: 1,
          backdropFilter: 'blur(8px)',
          boxShadow: `0 4px 24px rgba(${color}, 0.10)`,
        }}
      >
        {emoji}
      </div>
    </div>
  )
}

export default function WelcomeStep({ onContinue }) {
  return (
    <div className="h-[100dvh] bg-[#0d0d1a] relative overflow-hidden flex flex-col max-w-md mx-auto">

      <StarField />

      {/* Centre radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 52%, rgba(139,92,246,0.13) 0%, transparent 70%)',
        }}
      />

      {/* ── Corners ── */}

      {/* Top-left: Mr Ajit */}
      <CornerCard
        teacher={ajit}
        size={68}
        rotate={-13}
        style={{ position: 'absolute', top: -12, left: -18, opacity: 0.82 }}
      />

      {/* Top-right: Dragon */}
      <CornerAnimal
        emoji="🐉"
        color="139,92,246"
        rotate={11}
        style={{ position: 'absolute', top: -8, right: -14, opacity: 0.80 }}
      />

      {/* Bottom-left: Whale */}
      <CornerAnimal
        emoji="🐋"
        color="34,211,238"
        rotate={-11}
        style={{ position: 'absolute', bottom: 90, left: -14, opacity: 0.78, animationDelay: '0.8s' }}
      />

      {/* Bottom-right: Ms Kiki */}
      <CornerCard
        teacher={kiki}
        size={68}
        rotate={14}
        style={{ position: 'absolute', bottom: 82, right: -18, opacity: 0.82, animationDelay: '2s' }}
      />

      {/* ── Central content ── */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-10 relative z-10">
        <div className="text-6xl mb-5 select-none" style={{ filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.6))' }}>
          ✦
        </div>

        <p className="text-[10px] font-black tracking-[0.35em] uppercase mb-2"
           style={{ color: 'rgba(167,139,250,0.85)' }}>
          Welcome to
        </p>

        <h1 className="text-5xl font-black text-white tracking-tight mb-4 leading-none"
            style={{ textShadow: '0 0 40px rgba(139,92,246,0.4)' }}>
          Magic<br />Habits
        </h1>

        <p className="text-white/45 text-sm leading-relaxed max-w-[260px]">
          Three daily habits. A magical companion. Real teachers who believe in you.
        </p>
      </div>

      {/* ── Button ── */}
      <div className="px-6 pb-10 relative z-10 flex-shrink-0">
        <button
          onClick={onContinue}
          className="w-full py-4 rounded-2xl font-black text-base tracking-wide text-white transition-all duration-200 active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #7c3aed 0%, #9b5de5 50%, #c084fc 100%)',
            boxShadow: '0 0 40px rgba(139,92,246,0.45), 0 2px 12px rgba(0,0,0,0.4)',
          }}
        >
          Begin your journey ✦
        </button>
      </div>
    </div>
  )
}
