import { Check, Flag, MapPin as PinIcon } from '@phosphor-icons/react'
import type { Trail } from '../data/types'
import { t } from '../i18n'

export type PinKind = 'plain' | 'planned' | 'visited'

export interface MapPinData {
  id: string
  x: number
  y: number
  /** The whole accessible name, such as "Dipsea Trail, 7.4 km, planned". */
  label: string
  kind: PinKind
}

interface Props {
  /** Draw one trail's route. */
  route?: Trail['route']
  /** A chip in the corner, such as "7.4 km loop". */
  routeTag?: string
  pins?: MapPinData[]
  selectedPin?: string | null
  onSelectPin?: (id: string) => void
  className?: string
  /** The three place names, which only fit on a larger map. */
  showLabels?: boolean
  children?: React.ReactNode
}

/**
 * A different simple route for each trail. The drawing is stretched to fill its
 * box, so the shapes are drawn narrow on purpose and come out balanced.
 */
const ROUTES: Record<Trail['route'], { d: string; start: { x: number; y: number } }> = {
  loop: {
    d: 'M36 82 C 32 62, 38 44, 50 40 C 63 36, 70 50, 66 64 C 62 78, 44 94, 36 82 Z',
    start: { x: 36, y: 82 },
  },
  'short-loop': {
    d: 'M30 76 C 26 62, 32 50, 41 50 C 51 50, 54 62, 48 72 C 43 81, 33 86, 30 76 Z',
    start: { x: 30, y: 76 },
  },
  'figure-eight': {
    d: 'M64 26 C 76 26, 80 40, 72 48 C 64 56, 56 50, 58 40 C 60 30, 52 28, 48 38 C 44 48, 52 58, 62 56',
    start: { x: 64, y: 26 },
  },
  'out-and-back': {
    d: 'M34 86 C 42 70, 38 56, 44 44 C 48 36, 54 32, 58 24',
    start: { x: 34, y: 86 },
  },
  'ridge-line': {
    d: 'M34 90 C 44 76, 44 62, 54 52 C 64 42, 64 30, 72 20',
    start: { x: 34, y: 90 },
  },
  shore: {
    d: 'M32 24 C 42 38, 36 56, 46 70 C 54 81, 60 86, 68 92',
    start: { x: 32, y: 24 },
  },
  ascent: {
    d: 'M36 88 C 46 74, 42 58, 52 44 C 58 35, 60 28, 58 18',
    start: { x: 36, y: 88 },
  },
}

/** The caller may position the box itself; only add `relative` if it has not. */
function positionFor(className: string): string {
  return /\b(absolute|fixed)\b/.test(className) ? '' : 'relative'
}

/**
 * One drawn map, used on the trail page, the Map screen and My Trips.
 * It is deliberately not a real map: the caption says so.
 */
export function TrailMap({
  route,
  routeTag,
  pins = [],
  selectedPin = null,
  onSelectPin,
  className = '',
  showLabels = true,
  children,
}: Props) {
  const drawn = route ? ROUTES[route] : null

  return (
    <div className={`${positionFor(className)} overflow-hidden bg-map-land ${className}`}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="absolute inset-0 h-full w-full"
      >
        <rect width="100" height="100" fill="var(--color-map-land)" />

        {/* A darker rounded hill, with fine contour lines over it. */}
        <ellipse cx="42" cy="54" rx="40" ry="34" fill="var(--color-map-hill)" />
        <ellipse cx="78" cy="22" rx="26" ry="20" fill="var(--color-map-hill)" opacity="0.7" />
        <g
          fill="none"
          stroke="var(--color-map-contour)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity="0.9"
        >
          <ellipse cx="42" cy="54" rx="31" ry="26" />
          <ellipse cx="42" cy="54" rx="22" ry="19" />
          <ellipse cx="42" cy="54" rx="13" ry="11" />
          <ellipse cx="78" cy="22" rx="18" ry="13" />
          <ellipse cx="78" cy="22" rx="10" ry="7" />
        </g>

        {/* The lake. */}
        <path
          d="M86 30 C 96 28, 102 38, 98 50 C 95 60, 82 62, 78 52 C 75 43, 78 32, 86 30 Z"
          fill="var(--color-map-lake)"
          stroke="var(--color-green-ink)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* The road. */}
        <path
          d="M-4 96 C 24 86, 40 74, 58 58 C 72 46, 84 26, 104 10"
          stroke="var(--color-map-road)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />

        {drawn ? (
          <path
            d={drawn.d}
            stroke="var(--color-green)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        ) : null}
      </svg>

      {/* Place names are HTML, so they never stretch with the drawing. */}
      {showLabels ? (
        <>
          <MapLabel x={6} y={17}>
            {t.map.labels.tam}
          </MapLabel>
          <MapLabel x={6} y={66}>
            {t.map.labels.muir}
          </MapLabel>
          <MapLabel x={70} y={62}>
            {t.map.labels.lake}
          </MapLabel>
        </>
      ) : null}

      {drawn ? (
        <span
          className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-green text-surface shadow-float"
          style={{ left: `${drawn.start.x}%`, top: `${drawn.start.y}%` }}
          aria-hidden
        >
          <Check size={16} weight="bold" />
        </span>
      ) : null}

      {routeTag ? (
        <span className="absolute right-3 top-3 rounded-full bg-surface px-3 py-[6px] text-label font-semibold text-ink shadow-card">
          {routeTag}
        </span>
      ) : null}

      {pins.map((pin) => (
        <MapPin
          key={pin.id}
          pin={pin}
          selected={selectedPin === pin.id}
          onSelect={onSelectPin ? () => onSelectPin(pin.id) : undefined}
        />
      ))}

      <span className="absolute bottom-2 right-3 text-label font-semibold text-green-ink">
        {t.map.caption}
      </span>

      {children}
    </div>
  )
}

function MapLabel({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <span
      className="pointer-events-none absolute text-label font-semibold tracking-[0.02em] text-green-ink"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {children}
    </span>
  )
}

/** Every pin carries a dark green outline, so its shape reads on pale land. */
const PIN_STYLES: Record<PinKind, string> = {
  plain: 'bg-surface text-green-press border-2 border-green-press',
  planned: 'bg-orange text-ink border-2 border-green-press',
  visited: 'bg-green text-surface border-2 border-green-press',
}

export function MapPin({
  pin,
  selected,
  onSelect,
}: {
  pin: MapPinData
  selected: boolean
  onSelect?: () => void
}) {
  const Icon = pin.kind === 'visited' ? Check : pin.kind === 'planned' ? Flag : PinIcon
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        'absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full',
        'shadow-float transition-colors duration-150',
        selected ? 'ring-4 ring-ink/25' : '',
        PIN_STYLES[pin.kind],
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
    >
      <Icon size={20} weight={pin.kind === 'plain' ? 'light' : 'fill'} aria-hidden />
      <span className="sr-only">{pin.label}</span>
    </button>
  )
}
