/** Original, tasteful heraldic monogram for the (fictional) institution. */
export default function Crest({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Pellworth Institute crest"
    >
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a5b4fc" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      {/* Shield */}
      <path
        d="M32 3 L57 11 V31 C57 46 46 56 32 61 C18 56 7 46 7 31 V11 Z"
        fill="#10101a"
        stroke="url(#crestGold)"
        strokeWidth="2"
      />
      {/* Inner hairline */}
      <path
        d="M32 9 L51 15 V31 C51 43 42 51 32 55 C22 51 13 43 13 31 V15 Z"
        fill="none"
        stroke="#818cf8"
        strokeWidth="0.8"
        opacity="0.6"
      />
      {/* Open book motif */}
      <path
        d="M19 30 C24 27 29 27 32 29 C35 27 40 27 45 30 L45 40 C40 37 35 37 32 39 C29 37 24 37 19 40 Z"
        fill="url(#crestGold)"
      />
      <line x1="32" y1="29" x2="32" y2="39" stroke="#0f2742" strokeWidth="1" />
      {/* Star above */}
      <path
        d="M32 16 l1.6 3.4 3.7 .4 -2.8 2.5 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.8 -2.5 3.7 -.4 Z"
        fill="url(#crestGold)"
      />
    </svg>
  )
}
