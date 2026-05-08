const STARS = [
  { x: 8,  y: 4,  r: 1.5, o: 0.55, d: 2.8 },
  { x: 23, y: 11, r: 1,   o: 0.30, d: 3.4 },
  { x: 47, y: 6,  r: 2,   o: 0.50, d: 2.2 },
  { x: 68, y: 9,  r: 1,   o: 0.35, d: 4.1 },
  { x: 88, y: 5,  r: 1.5, o: 0.55, d: 3.0 },
  { x: 14, y: 22, r: 1,   o: 0.25, d: 3.7 },
  { x: 80, y: 19, r: 2,   o: 0.45, d: 2.5 },
  { x: 58, y: 17, r: 1,   o: 0.30, d: 4.3 },
  { x: 33, y: 30, r: 1.5, o: 0.35, d: 2.9 },
  { x: 93, y: 33, r: 1,   o: 0.40, d: 3.6 },
  { x: 5,  y: 40, r: 2,   o: 0.30, d: 4.0 },
  { x: 75, y: 44, r: 1,   o: 0.25, d: 2.7 },
  { x: 42, y: 48, r: 2.5, o: 0.40, d: 3.2 },
  { x: 19, y: 57, r: 1,   o: 0.30, d: 3.9 },
  { x: 84, y: 55, r: 1.5, o: 0.45, d: 2.4 },
  { x: 62, y: 63, r: 1,   o: 0.25, d: 4.2 },
  { x: 38, y: 70, r: 2,   o: 0.40, d: 3.1 },
  { x: 11, y: 74, r: 1.5, o: 0.35, d: 2.6 },
  { x: 91, y: 70, r: 1,   o: 0.45, d: 3.8 },
  { x: 27, y: 83, r: 2,   o: 0.30, d: 4.4 },
  { x: 71, y: 80, r: 1,   o: 0.35, d: 2.3 },
  { x: 51, y: 88, r: 1.5, o: 0.25, d: 3.5 },
  { x: 16, y: 92, r: 1,   o: 0.30, d: 4.0 },
  { x: 85, y: 91, r: 2,   o: 0.40, d: 2.8 },
  { x: 44, y: 96, r: 1,   o: 0.25, d: 3.3 },
  { x: 96, y: 58, r: 1.5, o: 0.35, d: 4.1 },
  { x: 3,  y: 67, r: 1,   o: 0.30, d: 2.9 },
  { x: 55, y: 38, r: 1,   o: 0.20, d: 3.7 },
]

export default function StarField() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {STARS.map((s, i) => (
        <div
          key={i}
          className="star-twinkle"
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.r * 2}px`,
            height: `${s.r * 2}px`,
            borderRadius: '50%',
            background: 'white',
            '--star-base-opacity': s.o,
            '--star-duration': `${s.d}s`,
            animationDelay: `${(i * 0.37) % s.d}s`,
          }}
        />
      ))}
    </div>
  )
}
