import { useMemo } from 'react'
import { makeSprigs } from '../../utils/botanical'

/**
 * Tone-on-tone "embossed" grasses, like blind-pressed stationery.
 * Drawn twice (shadow + highlight) with a 1px offset to fake the emboss.
 */
export default function Botanical({ seed = 1, count = 8, className = '', emboss = true, stroke = 'rgba(255,225,215,0.10)' }) {
  const paths = useMemo(() => makeSprigs({ seed, count, width: 400, height: 700 }), [seed, count])
  const d = paths.join(' ')

  return (
    <svg
      viewBox="0 0 400 700"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      {emboss && (
        <path d={d} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="1" transform="translate(0.9 1.1)" />
      )}
      <path d={d} fill="none" stroke={stroke} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}
