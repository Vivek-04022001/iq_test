/** Renders SVG stimuli for matrix / spatial items described in questions.js. */

const NAVY = '#c7d2fe'
const GOLD = '#a78bfa'
const CRIMSON = '#f0abfc'

function Cell({ x, children, missing }) {
  return (
    <g transform={`translate(${x},0)`}>
      <rect
        width="72"
        height="72"
        rx="4"
        fill={missing ? 'transparent' : 'rgba(255,255,255,0.03)'}
        stroke={missing ? GOLD : 'rgba(255,255,255,0.12)'}
        strokeWidth={missing ? 2 : 1}
        strokeDasharray={missing ? '5 4' : '0'}
      />
      {missing ? (
        <text x="36" y="46" textAnchor="middle" fontSize="34" fill={GOLD}>
          ?
        </text>
      ) : (
        children
      )}
    </g>
  )
}

function Dots({ n }) {
  const positions = [
    [36, 36], [22, 22], [50, 50], [50, 22], [22, 50],
    [36, 18], [36, 54],
  ]
  return positions.slice(0, n).map(([cx, cy], i) => (
    <circle key={i} cx={cx} cy={cy} r="6" fill={NAVY} />
  ))
}

function Arrow({ angle }) {
  return (
    <g transform={`translate(36,36) rotate(${angle})`}>
      <line x1="0" y1="16" x2="0" y2="-12" stroke={CRIMSON} strokeWidth="3" />
      <path d="M0,-18 L-7,-6 L7,-6 Z" fill={CRIMSON} />
    </g>
  )
}

function GrowSquare({ side }) {
  const offset = (72 - side) / 2
  return (
    <>
      <rect x="10" y="10" width="52" height="52" fill="none" stroke="rgba(255,255,255,0.12)" />
      <rect x={offset} y={offset} width={side} height={side} fill={NAVY} opacity="0.8" />
    </>
  )
}

function Shading({ corner }) {
  const map = { tl: [10, 10], tr: [38, 10], br: [38, 38], bl: [10, 38] }
  const [x, y] = map[corner]
  return (
    <>
      <rect x="10" y="10" width="52" height="52" fill="none" stroke="rgba(255,255,255,0.12)" />
      <rect x={x} y={y} width="24" height="24" fill={NAVY} opacity="0.85" />
    </>
  )
}

export default function Figure({ spec }) {
  if (!spec) return null

  let cells = []
  if (spec.type === 'dots-progression') {
    // 1, 2, 3, ? -> answer is 4
    cells = [<Dots n={1} />, <Dots n={2} />, <Dots n={3} />, null]
  } else if (spec.type === 'rotation') {
    // 0,90,180,? -> 270 (pointing down per options)
    cells = [<Arrow angle={0} />, <Arrow angle={90} />, <Arrow angle={180} />, null]
  } else if (spec.type === 'shading') {
    // tl, tr, ?, ... advancing clockwise -> br
    cells = [<Shading corner="tl" />, <Shading corner="tr" />, null]
  } else if (spec.type === 'size-progression') {
    // inner square grows by a fixed step: 16, 28, 40, ? -> 52 (one step larger)
    cells = [<GrowSquare side={16} />, <GrowSquare side={28} />, <GrowSquare side={40} />, null]
  }

  const width = cells.length * 88
  return (
    <div className="figure" role="img" aria-label="Reasoning matrix stimulus">
      <svg viewBox={`0 0 ${width} 80`} width="100%" height="120">
        {cells.map((c, i) => (
          <Cell key={i} x={i * 88 + 4} missing={c === null}>
            {c}
          </Cell>
        ))}
      </svg>
    </div>
  )
}
