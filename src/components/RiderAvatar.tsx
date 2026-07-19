import { motion } from 'framer-motion'
import type { Avatar } from '../types/game'

interface Props {
  avatar: Avatar
  size?: number
  className?: string
}

/**
 * Original, stylized 2D vector dragon-rider illustrations (layered SVG, soft
 * gradients, rim-light, drop shadow). Generic leather/scale armor + cloak —
 * intentionally not modeled on any existing franchise's characters or logos.
 */
export default function RiderAvatar({ avatar, size = 220, className = '' }: Props) {
  const isMale = avatar === 'male'

  return (
    <div className={`animate-float drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)] ${className}`}>
      <svg width={size} height={size * 1.25} viewBox="0 0 200 250" fill="none">
        <defs>
          <linearGradient id={`cloak-${avatar}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isMale ? '#3D2A5C' : '#2E4A3D'} />
            <stop offset="100%" stopColor={isMale ? '#1A1025' : '#0F2E1F'} />
          </linearGradient>
          <linearGradient id={`armor-${avatar}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8A7154" />
            <stop offset="100%" stopColor="#4A3320" />
          </linearGradient>
          <radialGradient id={`rim-${avatar}`} cx="0.5" cy="0.35" r="0.65">
            <stop offset="0%" stopColor="#D4A24C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D4A24C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* rim light glow */}
        <ellipse cx="100" cy="90" rx="90" ry="90" fill={`url(#rim-${avatar})`} />

        {/* cloak, swaying gently */}
        <motion.path
          d={
            isMale
              ? 'M40 120 C20 170 25 220 45 245 L155 245 C175 220 180 170 160 120 C150 90 50 90 40 120 Z'
              : 'M35 115 C10 175 18 225 40 246 L160 246 C182 225 190 175 165 115 C150 80 50 80 35 115 Z'
          }
          fill={`url(#cloak-${avatar})`}
          stroke="#D4A24C"
          strokeOpacity="0.25"
          animate={{ rotate: [0, 1.2, 0, -1.2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '100px 130px' }}
        />

        {/* torso / armor */}
        <path
          d={isMale ? 'M65 100 L135 100 L128 175 L72 175 Z' : 'M70 100 L130 100 L124 170 L76 170 Z'}
          fill={`url(#armor-${avatar})`}
          stroke="#2A1B3D"
          strokeWidth="1.5"
        />
        <path d="M100 100 L100 175" stroke="#2A1B3D" strokeOpacity="0.4" />

        {/* shoulder scales */}
        <circle cx="66" cy="102" r="10" fill="#6B4A2F" stroke="#D4A24C" strokeWidth="1.5" />
        <circle cx="134" cy="102" r="10" fill="#6B4A2F" stroke="#D4A24C" strokeWidth="1.5" />

        {/* neck */}
        <rect x="90" y="78" width="20" height="24" rx="8" fill="#C68A5B" />

        {/* head */}
        <ellipse cx="100" cy="62" rx="26" ry="28" fill="#D9A876" />

        {/* hair / hood silhouette differs by avatar */}
        {isMale ? (
          <path
            d="M74 55 C70 30 90 18 100 18 C110 18 130 30 126 55 C126 40 116 32 100 32 C84 32 74 40 74 55 Z"
            fill="#3B2A20"
          />
        ) : (
          <path
            d="M70 60 C64 30 84 14 100 14 C116 14 136 30 130 60 C132 85 122 95 122 75 C122 55 112 30 100 30 C88 30 78 55 78 75 C78 95 68 85 70 60 Z"
            fill="#4B2E22"
          />
        )}

        {/* simple face */}
        <circle cx="90" cy="64" r="2.4" fill="#1A1025" />
        <circle cx="110" cy="64" r="2.4" fill="#1A1025" />
        <path d="M92 76 Q100 80 108 76" stroke="#1A1025" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* belt + ember gem */}
        <rect x="76" y="150" width="48" height="8" rx="4" fill="#2A1B3D" />
        <circle cx="100" cy="154" r="5" fill="#D4A24C" />

        {/* forearm guards */}
        <rect x="55" y="150" width="14" height="30" rx="4" fill="#4A3320" stroke="#D4A24C" strokeWidth="1" />
        <rect x="131" y="150" width="14" height="30" rx="4" fill="#4A3320" stroke="#D4A24C" strokeWidth="1" />
      </svg>
    </div>
  )
}
