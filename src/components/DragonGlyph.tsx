interface Props {
  size?: number
  className?: string
}

/** A simple original stylized dragon silhouette, reused across cutscenes at varying scale. */
export default function DragonGlyph({ size = 100, className = '' }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
      <defs>
        <linearGradient id="dragon-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4A24C" />
          <stop offset="100%" stopColor="#8B2E2E" />
        </linearGradient>
      </defs>
      <path
        d="M50 20c-10 0-18 8-18 18 0 6 3 11 8 14l-14 6 16 2c2 6 8 10 15 10 3 8 12 14 21 12-6-3-10-8-11-14 6-2 10-8 10-15 0-11-9-20-20-20-2-4-4-8-7-13Z"
        fill="url(#dragon-body)"
      />
      <path d="M30 40 L10 30 L26 46Z" fill="#8B2E2E" opacity="0.85" />
      <path d="M64 34 L86 22 L70 42Z" fill="#8B2E2E" opacity="0.85" />
      <circle cx="58" cy="34" r="2" fill="#1A1025" />
    </svg>
  )
}
