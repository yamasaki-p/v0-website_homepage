export function IntervieweeAvatar() {
  return (
    <svg
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="インタビュイーのイラスト（仮）"
      className="w-full h-full"
    >
      <defs>
        <linearGradient id="bg-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#ECFEFF" />
        </linearGradient>
        <linearGradient id="person-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-gradient)" />
      <circle cx="80" cy="60" r="6" fill="#BFDBFE" opacity="0.6" />
      <circle cx="340" cy="80" r="4" fill="#A5F3FC" opacity="0.7" />
      <circle cx="60" cy="220" r="5" fill="#A5F3FC" opacity="0.6" />
      <circle cx="350" cy="230" r="6" fill="#BFDBFE" opacity="0.5" />
      <g transform="translate(200 170)">
        <ellipse cx="0" cy="80" rx="90" ry="12" fill="#1E40AF" opacity="0.08" />
        <path
          d="M -70 80 Q -70 0 0 0 Q 70 0 70 80 Z"
          fill="url(#person-gradient)"
        />
        <circle cx="0" cy="-30" r="38" fill="url(#person-gradient)" />
        <circle cx="0" cy="-30" r="32" fill="#1E3A8A" opacity="0.15" />
      </g>
      <text
        x="200"
        y="285"
        textAnchor="middle"
        fontSize="10"
        fill="#64748B"
        fontFamily="sans-serif"
      >
        Interviewee Illustration (placeholder)
      </text>
    </svg>
  )
}
