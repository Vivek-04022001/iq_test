/**
 * Bespoke hero illustration in a neoclassical engraving idiom: a classical
 * temple facade set within a double-ruled roundel, crowned by a constellation
 * of connected nodes — reasoning resolving into structured thought. Flanked by
 * laurel sprigs and finished with engraver's tick marks around the rim.
 *
 * Pure inline SVG — self-contained, renders offline, no external assets.
 * Gold line work on the navy hero field to match the design system.
 */
export default function HeroArt() {
  const cx = 180
  const cy = 180
  const rim = 168
  const rimInner = 159

  // Engraver's tick marks around the rim.
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * 2 * Math.PI
    const long = i % 6 === 0
    const r1 = rimInner - (long ? 9 : 4)
    const r2 = rimInner
    return {
      x1: cx + r1 * Math.cos(a),
      y1: cy + r1 * Math.sin(a),
      x2: cx + r2 * Math.cos(a),
      y2: cy + r2 * Math.sin(a),
      w: long ? 1.1 : 0.6,
    }
  })

  // Constellation nodes (brain / cognition motif) in the upper field.
  const nodes = [
    [150, 84], [180, 70], [210, 86], [232, 108],
    [134, 108], [165, 102], [196, 100], [222, 96],
    [148, 128], [180, 122], [212, 126],
  ]
  const links = [
    [1, 0], [1, 2], [2, 3], [0, 4], [4, 8], [8, 9],
    [9, 10], [10, 3], [5, 6], [6, 7], [5, 9], [6, 9],
    [7, 10], [0, 5], [2, 7], [9, 1],
  ]

  // A column drawn as a fluted shaft with a simple capital and base.
  const Column = ({ x }) => (
    <g stroke="url(#heroGold)" strokeWidth="1.2" fill="none">
      {/* capital */}
      <line x1={x - 11} y1={206} x2={x + 11} y2={206} strokeWidth="1.4" />
      <rect x={x - 9} y={206} width={18} height={5} />
      {/* shaft + flutes */}
      <rect x={x - 7} y={211} width={14} height={56} />
      <line x1={x - 2.5} y1={213} x2={x - 2.5} y2={265} strokeWidth="0.6" opacity="0.7" />
      <line x1={x + 2.5} y1={213} x2={x + 2.5} y2={265} strokeWidth="0.6" opacity="0.7" />
      {/* base */}
      <rect x={x - 9} y={267} width={18} height={5} />
    </g>
  )

  const colX = [138, 162, 186, 210, 234]

  return (
    <svg
      viewBox="0 0 360 360"
      className="hero__art-svg"
      role="img"
      aria-label="Neoclassical engraving: a temple facade beneath a constellation of reasoning"
      fill="none"
    >
      <defs>
        <linearGradient id="heroGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
        <radialGradient id="heroGlow" cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor="rgba(129,140,248,0.22)" />
          <stop offset="1" stopColor="rgba(129,140,248,0)" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="360" height="360" fill="url(#heroGlow)" />

      {/* Double-ruled roundel frame */}
      <circle cx={cx} cy={cy} r={rim} stroke="url(#heroGold)" strokeWidth="1.4" opacity="0.9" />
      <circle cx={cx} cy={cy} r={rimInner} stroke="url(#heroGold)" strokeWidth="0.7" opacity="0.55" />
      <g stroke="url(#heroGold)" opacity="0.7">
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.w} />
        ))}
      </g>

      {/* Constellation of reasoning */}
      <g>
        <g stroke="rgba(196,181,253,0.45)" strokeWidth="0.9">
          {links.map(([a, b], i) => (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          ))}
        </g>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} fill="#c4b5fd" />
            {i % 4 === 0 && (
              <circle cx={x} cy={y} r="6" stroke="rgba(196,181,253,0.4)" strokeWidth="0.7" />
            )}
          </g>
        ))}
      </g>

      {/* Pediment */}
      <g stroke="url(#heroGold)" strokeWidth="1.4" fill="none">
        <path d="M124 188 L186 156 L248 188 Z" strokeLinejoin="round" />
        <line x1={130} y1={190} x2={242} y2={190} strokeWidth="1.6" />
        {/* tympanum rosette */}
        <circle cx={186} cy={178} r="6" strokeWidth="0.9" />
        <circle cx={186} cy={178} r="2" fill="url(#heroGold)" stroke="none" />
      </g>

      {/* Architrave atop the columns */}
      <g stroke="url(#heroGold)" strokeWidth="1.4" fill="none">
        <rect x={128} y={194} width={116} height={10} />
      </g>

      {/* Colonnade */}
      {colX.map((x) => (
        <Column key={x} x={x} />
      ))}

      {/* Stylobate / steps */}
      <g stroke="url(#heroGold)" strokeWidth="1.3" fill="none">
        <line x1={120} y1={274} x2={252} y2={274} />
        <line x1={114} y1={281} x2={258} y2={281} />
        <line x1={108} y1={288} x2={264} y2={288} />
      </g>

      {/* Laurel sprigs flanking the base */}
      {[-1, 1].map((dir) => {
        const baseX = cx + dir * 96
        const tipY = 300
        const leaves = Array.from({ length: 6 }, (_, k) => {
          const ly = 248 + k * 9
          const lx = baseX - dir * (k * 5)
          return { lx, ly, k }
        })
        return (
          <g key={dir} stroke="url(#heroGold)" strokeWidth="1" fill="none" opacity="0.85">
            <path
              d={`M${baseX} ${248} Q${baseX - dir * 22} ${274} ${cx + dir * 40} ${tipY}`}
            />
            {leaves.map(({ lx, ly, k }) => (
              <path
                key={k}
                d={`M${lx} ${ly} q${dir * 11} ${-3} ${dir * 9} ${9}`}
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
