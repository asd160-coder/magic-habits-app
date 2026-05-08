function Hair({ style, color }) {
  if (!color || style === 'bald') return null

  switch (style) {
    case 'shaved':
      return <ellipse cx={40} cy={24} rx={20} ry={5} fill={color} opacity={0.9} />

    case 'short':
      return (
        <>
          <ellipse cx={40} cy={21} rx={22} ry={14} fill={color} />
          <ellipse cx={19} cy={33} rx={5} ry={9} fill={color} />
          <ellipse cx={61} cy={33} rx={5} ry={9} fill={color} />
        </>
      )

    case 'wavy':
      return (
        <>
          <ellipse cx={40} cy={20} rx={23} ry={13} fill={color} />
          <ellipse cx={17} cy={33} rx={7} ry={15} fill={color} />
          <ellipse cx={63} cy={33} rx={7} ry={15} fill={color} />
        </>
      )

    case 'long-wavy':
      return (
        <>
          <ellipse cx={40} cy={19} rx={24} ry={14} fill={color} />
          <ellipse cx={15} cy={36} rx={8} ry={20} fill={color} />
          <ellipse cx={65} cy={36} rx={8} ry={20} fill={color} />
        </>
      )

    case 'long-straight':
      return (
        <>
          <ellipse cx={40} cy={20} rx={22} ry={13} fill={color} />
          <rect x={11} y={25} width={11} height={36} rx={5} fill={color} />
          <rect x={58} y={25} width={11} height={36} rx={5} fill={color} />
        </>
      )

    case 'curly':
      return (
        <>
          <ellipse cx={40} cy={17} rx={28} ry={16} fill={color} />
          <ellipse cx={13} cy={31} rx={9} ry={14} fill={color} />
          <ellipse cx={67} cy={31} rx={9} ry={14} fill={color} />
          <circle cx={26} cy={11} r={7} fill={color} />
          <circle cx={40} cy={7}  r={8} fill={color} />
          <circle cx={54} cy={11} r={7} fill={color} />
        </>
      )

    default:
      return null
  }
}

function Accessory({ type, accentHex }) {
  switch (type) {
    case 'glasses':
      return (
        <>
          <rect x={25} y={34} width={13} height={10} rx={3}
            fill="none" stroke="#1f2937" strokeWidth="1.8" />
          <rect x={42} y={34} width={13} height={10} rx={3}
            fill="none" stroke="#1f2937" strokeWidth="1.8" />
          <line x1={38} y1={39} x2={42} y2={39} stroke="#1f2937" strokeWidth="1.8" />
          <line x1={16} y1={37} x2={25} y2={38} stroke="#1f2937" strokeWidth="1.2" />
          <line x1={64} y1={37} x2={55} y2={38} stroke="#1f2937" strokeWidth="1.2" />
        </>
      )

    case 'beard':
      return (
        <ellipse cx={40} cy={56} rx={13} ry={8} fill="#2d1a0e" opacity={0.75} />
      )

    case 'earring':
      return (
        <>
          <circle cx={19} cy={46} r={2.8} fill={accentHex} />
          <circle cx={61} cy={46} r={2.8} fill={accentHex} />
        </>
      )

    default:
      return null
  }
}

export default function TeacherAvatar({ teacher, size = 56 }) {
  const { skinTone, hairStyle, hairColor, accessory, accentColor } = teacher

  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      style={{ display: 'block', flexShrink: 0 }}
      aria-label={teacher.name}
    >
      {/* Background circle */}
      <circle cx={40} cy={40} r={39}
        fill={`rgba(${accentColor.rgb},0.18)`} />

      {/* Shirt / shoulders */}
      <rect x={12} y={63} width={56} height={22} rx={14}
        fill={`rgba(${accentColor.rgb},0.4)`} />

      {/* Hair — drawn before face so it peeks out from behind */}
      <Hair style={hairStyle} color={hairColor} />

      {/* Ears — drawn before face */}
      <ellipse cx={19} cy={44} rx={5} ry={6} fill={skinTone} />
      <ellipse cx={61} cy={44} rx={5} ry={6} fill={skinTone} />

      {/* Face */}
      <ellipse cx={40} cy={44} rx={20} ry={22} fill={skinTone} />

      {/* Eyes */}
      <circle cx={33} cy={39} r={2.6} fill="#1a1a2e" />
      <circle cx={47} cy={39} r={2.6} fill="#1a1a2e" />
      <circle cx={34} cy={38} r={0.9} fill="white" opacity={0.55} />
      <circle cx={48} cy={38} r={0.9} fill="white" opacity={0.55} />

      {/* Nose */}
      <ellipse cx={40} cy={44} rx={2.2} ry={1.6}
        fill="none" stroke={`${skinTone}80`} strokeWidth="1" />

      {/* Mouth */}
      <path d="M 34,49 Q 40,54 46,49"
        fill="none" stroke="#00000030" strokeWidth="1.6" strokeLinecap="round" />

      {/* Accessory — on top of face */}
      <Accessory type={accessory} accentHex={accentColor.hex} />
    </svg>
  )
}
