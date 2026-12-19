import type { PhotoKey } from '../data/types'
import { t } from '../i18n'

/**
 * Real photographs are optional. Drop `welcome.jpg`, `ridge.jpg`,
 * `redwoods.jpg`, `redwoods-hiker.jpg`, `lake.jpg`, `coast.jpg` or
 * `desert.jpg` into `src/photos/` and they are picked up at build time.
 * Anything missing is drawn instead, in the app's greens, and labelled
 * "Sample picture".
 */
const files = import.meta.glob('../photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const realPhotos: Partial<Record<PhotoKey, string>> = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()?.replace(/\.(jpg|jpeg|png|webp)$/i, '')
  if (name) realPhotos[name as PhotoKey] = url
}

export function hasRealPhoto(kind: PhotoKey): boolean {
  return Boolean(realPhotos[kind])
}

interface Props {
  kind: PhotoKey
  alt: string
  className?: string
  /** Hide the "Sample picture" chip on very small thumbnails. */
  compact?: boolean
}

/** The caller may position the box itself; only add `relative` if it has not. */
function positionFor(className: string): string {
  return /\b(absolute|fixed)\b/.test(className) ? '' : 'relative'
}

export function Photo({ kind, alt, className = '', compact = false }: Props) {
  const src = realPhotos[kind]
  const label = src ? alt : `${alt}. ${t.app.samplePicture}`

  return (
    <div className={`${positionFor(className)} overflow-hidden bg-map-land ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <Drawn kind={kind} label={label} />
          {compact ? null : (
            <span className="absolute bottom-2 left-2 rounded-full bg-surface/90 px-2 py-[3px] text-label font-semibold text-ink">
              {t.app.samplePicture}
            </span>
          )}
        </>
      )}
    </div>
  )
}

function Drawn({ kind, label }: { kind: PhotoKey; label: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF4EC" />
          <stop offset="100%" stopColor="#DCE8D6" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#sky-${kind})`} />
      <circle cx="312" cy="62" r="26" fill="#FFFFFF" opacity="0.65" />
      <Scene kind={kind} />
    </svg>
  )
}

function Scene({ kind }: { kind: PhotoKey }) {
  switch (kind) {
    case 'redwoods':
    case 'redwoods-hiker':
      return (
        <>
          {/* Canopy overhead, trunks through the middle, soft floor below. */}
          <path d="M0 0 H400 V70 C 330 96, 250 54, 180 82 S 60 104, 0 74 Z" fill="#2B432A" />
          <path d="M0 196 C 90 176, 150 210, 230 192 S 340 176, 400 194 V300 H0 Z" fill="#41603F" />
          <path d="M0 232 C 100 216, 190 244, 280 228 S 360 220, 400 234 V300 H0 Z" fill="#355233" />
          {[
            [10, 30, 212, '#2F4A2E'],
            [66, 20, 206, '#3B5A38'],
            [116, 27, 216, '#2B432A'],
            [188, 17, 202, '#43603F'],
            [238, 34, 214, '#2F4A2E'],
            [312, 23, 208, '#374F34'],
            [360, 16, 200, '#43603F'],
          ].map(([x, w, h, fill]) => (
            <rect
              key={`${x}`}
              x={x as number}
              y={10}
              width={w as number}
              height={h as number}
              rx={6}
              fill={fill as string}
            />
          ))}
          <path
            d="M132 300 C 160 262, 180 228, 206 206 L 248 206 C 222 232, 196 266, 182 300 Z"
            fill="#C8B79A"
          />
          {kind === 'redwoods-hiker' ? (
            <g>
              <circle cx="212" cy="186" r="7" fill="#1A2B22" />
              <path
                d="M212 194 v20 l-8 18 m8 -18 l8 18"
                stroke="#1A2B22"
                strokeWidth="5.5"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M205 201 h14" stroke="#2E7D32" strokeWidth="7" strokeLinecap="round" />
            </g>
          ) : null}
        </>
      )

    case 'lake':
      return (
        <>
          <path d="M0 132 L92 72 L166 132 Z" fill="#9DB393" />
          <path d="M112 142 L224 62 L330 142 Z" fill="#6E8C6A" />
          <path d="M272 140 L352 92 L400 140 Z" fill="#8AA585" />
          <path d="M0 140 C 90 128, 170 150, 260 138 S 350 130, 400 142 V162 H0 Z" fill="#41603F" />
          <path d="M0 162 H400 V300 H0 Z" fill="#BCDADA" />
          <path d="M0 162 C 80 182, 150 170, 220 186 S 340 200, 400 182 V162 Z" fill="#A9CCCC" />
          <g opacity="0.45" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
            <path d="M34 208 h74" />
            <path d="M206 236 h90" />
            <path d="M88 264 h124" />
          </g>
          <path d="M0 162 L0 300 L44 300 C 30 244, 18 200, 0 162 Z" fill="#41603F" />
          <path d="M400 168 L400 300 L348 300 C 362 248, 380 204, 400 168 Z" fill="#355233" />
        </>
      )

    case 'coast':
      return (
        <>
          <path d="M0 118 H400 V300 H0 Z" fill="#BCDADA" />
          <g opacity="0.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
            <path d="M18 162 h62" />
            <path d="M112 196 h78" />
            <path d="M34 232 h96" />
            <path d="M190 262 h86" />
          </g>
          <path d="M400 86 L286 118 L400 118 Z" fill="#8AA585" />
          <path d="M400 72 C 326 96, 292 148, 258 300 L400 300 Z" fill="#6E8C6A" />
          <path d="M400 104 C 340 128, 308 176, 288 300 L400 300 Z" fill="#41603F" />
          <path
            d="M330 300 C 338 250, 352 200, 376 160"
            stroke="#C8B79A"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M0 122 L64 86 L132 122 L88 122 Z" fill="#9DB393" />
          <path d="M0 120 C 36 150, 64 200, 78 300 L0 300 Z" fill="#355233" />
        </>
      )

    case 'desert':
      return (
        <>
          <path d="M0 150 C 90 124, 160 170, 250 142 S 350 120, 400 144 V300 H0 Z" fill="#CBD6BE" />
          <path d="M0 198 C 100 174, 180 214, 268 194 S 360 178, 400 198 V300 H0 Z" fill="#AEBFA2" />
          <g fill="#41603F">
            <rect x="92" y="118" width="18" height="128" rx="9" />
            <rect x="62" y="152" width="15" height="52" rx="7" />
            <rect x="62" y="152" width="46" height="14" rx="7" />
            <rect x="122" y="138" width="15" height="64" rx="7" />
            <rect x="96" y="138" width="41" height="14" rx="7" />
            <rect x="290" y="162" width="14" height="84" rx="7" />
            <rect x="266" y="184" width="13" height="38" rx="6" />
            <rect x="266" y="184" width="35" height="12" rx="6" />
          </g>
          <ellipse cx="196" cy="252" rx="86" ry="13" fill="#9DB393" opacity="0.6" />
          <ellipse cx="338" cy="228" rx="48" ry="10" fill="#9DB393" opacity="0.6" />
        </>
      )

    case 'ridge':
    case 'welcome':
    default:
      return (
        <>
          <path d="M0 126 C 70 88, 120 116, 190 96 S 320 72, 400 106 V300 H0 Z" fill="#C3D0B8" />
          <path d="M0 160 C 60 124, 140 154, 214 130 S 330 112, 400 148 V300 H0 Z" fill="#9DB393" />
          <path d="M0 200 C 80 164, 150 200, 230 176 S 340 164, 400 194 V300 H0 Z" fill="#6E8C6A" />
          <path d="M0 244 C 90 208, 170 242, 250 220 S 350 210, 400 238 V300 H0 Z" fill="#41603F" />
          <path
            d="M40 300 C 92 262, 134 236, 182 218"
            stroke="#C8B79A"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            opacity="0.85"
          />
        </>
      )
  }
}
