import type { HouseId } from '../data/houses'

interface Props {
  house: HouseId
  size?: number
  className?: string
}

/** Original crest motifs — mountain+shield, wave+scale, lightning+cloud, flame+ember. */
export default function HouseSeal({ house, size = 64, className = '' }: Props) {
  const common = { width: size, height: size, viewBox: '0 0 64 64' }

  switch (house) {
    case 'stone':
      return (
        <svg {...common} className={className} aria-hidden>
          <circle cx="32" cy="32" r="30" fill="#6B4A2F" stroke="#D4A24C" strokeWidth="2" />
          <path d="M14 42 L26 20 L34 34 L40 24 L50 42 Z" fill="#4A3320" />
          <path d="M32 10 L46 22 L32 20 L18 22 Z" fill="#D4A24C" opacity="0.85" />
        </svg>
      )
    case 'tide':
      return (
        <svg {...common} className={className} aria-hidden>
          <circle cx="32" cy="32" r="30" fill="#1E5A7A" stroke="#D4A24C" strokeWidth="2" />
          <path d="M12 36c6-6 12 6 18 0s12-6 18 0 6 6 6 6v10H12Z" fill="#153F56" />
          <path d="M12 26c6-6 12 6 18 0s12-6 18 0" fill="none" stroke="#9FD3E8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'storm':
      return (
        <svg {...common} className={className} aria-hidden>
          <circle cx="32" cy="32" r="30" fill="#4A4E54" stroke="#D4A24C" strokeWidth="2" />
          <ellipse cx="32" cy="24" rx="16" ry="8" fill="#33363B" />
          <path d="M34 24 L26 40 L32 40 L28 52 L42 32 L34 32 Z" fill="#D4A24C" />
        </svg>
      )
    case 'flame':
      return (
        <svg {...common} className={className} aria-hidden>
          <circle cx="32" cy="32" r="30" fill="#8B2E2E" stroke="#D4A24C" strokeWidth="2" />
          <path
            d="M32 12c4 8-4 10-4 16 0 3 2 5 4 5s4-2 4-5c4 4 6 10 2 16-3 5-9 6-13 3-5-4-6-11-3-17 2-4 6-6 6-10 0-3-1-6 4-8Z"
            fill="#D4A24C"
          />
        </svg>
      )
  }
}
