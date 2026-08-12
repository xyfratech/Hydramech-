interface BrandMarkProps {
  className?: string
  title?: string
}

/**
 * The HYDRAMECH icon: gold plate, H/M monogram, hydraulic pin through the
 * crossbar.
 *
 * NOTE — this is a reconstruction, drawn to match the supplied logo rather than
 * traced from it, because only the wordmark was provided as a file. It is close
 * but not pixel-exact. To use the real artwork instead, drop the icon into
 * `public/brand/hydramech-icon.png` (square, transparent background) and swap
 * the two `<BrandMark />` usages in `layout/Navbar.tsx` for:
 *
 *   <img src="/brand/hydramech-icon.png" alt="" className="h-8 w-8" />
 *
 * The favicon in `index.html` carries the same shape and would need the same
 * treatment.
 */
export function BrandMark({ className, title }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={title ?? 'HYDRAMECH'}>
      <rect width="100" height="100" rx="22" fill="#e9b33d" />
      <g fill="#111318">
        {/* uprights */}
        <rect x="20" y="20" width="15" height="60" />
        <rect x="65" y="20" width="15" height="60" />
        {/* the M's centre fold */}
        <path d="M35 20 L50 42 L65 20 L65 33 L50 55 L35 33 Z" />
        {/* crossbar, and the rod breaking out to the left */}
        <rect x="20" y="52" width="60" height="8" />
        <rect x="10" y="53.5" width="12" height="5" rx="1" />
      </g>
      {/* pin eye */}
      <circle cx="50" cy="56" r="9" fill="#111318" />
      <circle cx="50" cy="56" r="5" fill="#e9b33d" />
      <circle cx="50" cy="56" r="2.4" fill="#111318" />
    </svg>
  )
}
