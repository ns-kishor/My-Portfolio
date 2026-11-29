import { SVGProps } from 'react'

/**
 * Minimal stroke-based icon set tuned for the editorial portfolio.
 * All icons are 24×24, stroke-width 1.5, currentColor.
 */

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
})

export const ArrowUpRight = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
)

export const ArrowDown = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 5V19M12 19L19 12M12 19L5 12" />
  </svg>
)

export const ArrowRight = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 12H19M19 12L12 5M19 12L12 19" />
  </svg>
)

export const Download = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 4V16M12 16L7 11M12 16L17 11M5 20H19" />
  </svg>
)

export const Sparkle = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3L13.5 9.5L20 11L13.5 12.5L12 19L10.5 12.5L4 11L10.5 9.5L12 3Z" />
  </svg>
)

export const Mail = ({ size = 18, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7L12 13L21 7" />
  </svg>
)

export const Phone = ({ size = 18, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 4H9L11 9L8.5 10.5C9.5 12.5 11.5 14.5 13.5 15.5L15 13L20 15V19C20 19.5523 19.5523 20 19 20C10.7157 20 4 13.2843 4 5C4 4.44772 4.44772 4 5 4Z" />
  </svg>
)

export const MapPin = ({ size = 18, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 21C16 17 20 13.5 20 10C20 6.134 16.4183 3 12 3C7.58172 3 4 6.134 4 10C4 13.5 8 17 12 21Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const Globe = ({ size = 18, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12H21M12 3C14 5 15 8 15 12C15 16 14 19 12 21C10 19 9 16 9 12C9 8 10 5 12 3Z" />
  </svg>
)

export const Monitor = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <rect x="3" y="4" width="18" height="13" rx="2" />
    <path d="M8 21H16M12 17V21" />
  </svg>
)

export const Cursor = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 3L19 12L13 13L10 19L5 3Z" />
  </svg>
)

export const Layers = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3L21 8L12 13L3 8L12 3Z" />
    <path d="M3 12L12 17L21 12M3 16L12 21L21 16" />
  </svg>
)

export const Cube = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3L21 8V16L12 21L3 16V8L12 3Z" />
    <path d="M3 8L12 13L21 8M12 13V21" />
  </svg>
)

export const Search = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21L16 16" />
  </svg>
)

export const Target = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
)

export const PenNib = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 19L19 12L20 4L12 3L4 11L11 18L12 19Z" />
    <path d="M8 8L13 13" />
  </svg>
)

export const Code = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M8 8L3 12L8 16M16 8L21 12L16 16M14 4L10 20" />
  </svg>
)

export const Rocket = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 15C5 15 6 11 9 8C13 4 20 4 20 4C20 4 20 11 16 15C13 18 9 19 9 19L5 15Z" />
    <path d="M5 15L4 20L9 19" />
    <circle cx="14" cy="10" r="1.5" />
  </svg>
)

export const Plus = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 5V19M5 12H19" />
  </svg>
)

export const Twitter = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M22 5.8a8.3 8.3 0 0 1-2.36.64A4.13 4.13 0 0 0 21.45 4a8.21 8.21 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.65 11.65 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.27 5.48A4.07 4.07 0 0 1 2.8 9.6v.05a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.86.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.28a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67v-.53A8.18 8.18 0 0 0 22 5.8Z" />
  </svg>
)

export const Instagram = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </svg>
)

export const Github = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="12" r="9" />
    <path d="M5 9C9 10 15 10 19 8M3.5 14C7 13 14 13 19 16M12 3C14 7 16 12 15 21" />
  </svg>
)

export const LinkedIn = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7 10V17M7 7V7.01M11 17V13C11 11.5 12 10.5 13.5 10.5C15 10.5 16 11.5 16 13V17M11 10V17" />
  </svg>
)

export const Behance = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    {/* Clean stroke representation of Behance 'B' and 'e' */}
    <path d="M4 6H8.5C10.2 6 11 7 11 8.2C11 9.2 10.3 9.8 9.5 10.2C10.6 10.6 11.5 11.5 11.5 12.8C11.5 14.5 10.2 15.5 8.5 15.5H4V6Z" />
    <path d="M4 10.8H8.8" />
    <path d="M14 8.5H19" />
    <path d="M14 13.5C14 11.5 15.3 10.5 17 10.5C18.8 10.5 20 11.8 20 13.5H14.5C14.6 14.8 15.5 15.5 17 15.5C18 15.5 18.8 15 19.2 14.2" />
  </svg>
)

export const Dribbble = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="12" r="9" />
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
    <path d="M21.75 12.84C14.83 11.88 11.45 15.65 9.5 21.06" />
    <path d="M8.5 2.65C10.85 7.6 14.4 12.5 20.9 16.65" />
  </svg>
)

export const GraduationCap = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
)

export const BookOpen = ({ size = 20, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

export const Calendar = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
)

export const Award = ({ size = 16, ...rest }: IconProps) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="8" r="6" />
    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
  </svg>
)
