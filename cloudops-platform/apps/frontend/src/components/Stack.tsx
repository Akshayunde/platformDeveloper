export function Stack() {
  return (
    <svg className="stack" viewBox="0 0 360 190" fill="none" aria-hidden="true">
      <defs>
        <pattern id="grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16 32 0 64 16 32 32Z" stroke="#bcd4ff" strokeWidth=".8" />
        </pattern>
        <linearGradient id="top" x2="1" y2="1">
          <stop stopColor="#94c4ff" />
          <stop offset="1" stopColor="#3270f8" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#5898ff" />
          <stop offset=".5" stopColor="#3977fa" />
          <stop offset=".51" stopColor="#2157cc" />
          <stop offset="1" stopColor="#153eac" />
        </linearGradient>
        <g id="layer">
          <path
            fill="url(#edge)"
            d="M112 57h136v16q0 4-6 7l-55 27q-7 4-14 0l-55-27q-6-3-6-7z"
          />
          <path
            fill="url(#top)"
            stroke="#cde7ff"
            d="M118 51l55-27q7-4 14 0l55 27q12 6 0 12l-55 27q-7 4-14 0l-55-27q-12-6 0-12Z"
          />
          <path
            stroke="#bbffeb"
            strokeWidth="3"
            strokeLinecap="round"
            d="m126 73 8 4"
          />
        </g>
      </defs>
      <path fill="url(#grid)" d="M0 0h360v190H0z" />
      <g stroke="#72a2fc" strokeWidth="1.5">
        <path d="m20 106 32 16 32-16 64 32m64-16 64-32 32 16 32-16M52 42l64 32m128-16 48-24" />
      </g>
      {[
        [52, 122],
        [84, 106],
        [308, 106],
        [292, 34],
        [52, 42],
      ].map(([x, y]) => (
        <circle
          key={x + '-' + y}
          cx={x}
          cy={y}
          r="4"
          fill="#6096ff"
          stroke="white"
        />
      ))}
      <use href="#layer" y="58" />
      <use href="#layer" y="29" />
      <use href="#layer" />
      <path
        d="M163 61c-14-6-3-16 9-15 12-10 37-2 30 7 13 6 1 14-11 14h-16Z"
        stroke="white"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
