import { useState } from 'react'

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
      <rect width="800" height="450" fill="#14171D"/>
      <path d="M0 360 L220 210 L390 310 L570 160 L800 320 L800 450 L0 450 Z" fill="#1C2029"/>
      <circle cx="630" cy="110" r="36" fill="#EF4444" fill-opacity="0.25"/>
      <circle cx="630" cy="110" r="14" fill="#EF4444" fill-opacity="0.7"/>
    </svg>`
  )

export function ImageWithFallback({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      src={failed || !src ? FALLBACK_SVG : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (!failed) setFailed(true)
      }}
    />
  )
}
