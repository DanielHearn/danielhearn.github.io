import * as React from "react"

/** Stands in for the cover of a post that has no thumbnail. */
const CoverPlaceholder = () => (
  <svg className="cover-placeholder" viewBox="0 0 120 120" aria-hidden="true">
    {/* Two cards fanned out, with a die in front */}
    <rect x="24" y="22" width="46" height="66" rx="7" fill="#c9bdf5" transform="rotate(-12 47 55)" />
    <rect x="50" y="20" width="46" height="66" rx="7" fill="#a996ee" transform="rotate(10 73 53)" />
    <rect x="38" y="48" width="48" height="48" rx="11" fill="#5b3fd1" />
    <g fill="#fff">
      <circle cx="50" cy="60" r="4.5" />
      <circle cx="74" cy="60" r="4.5" />
      <circle cx="62" cy="72" r="4.5" />
      <circle cx="50" cy="84" r="4.5" />
      <circle cx="74" cy="84" r="4.5" />
    </g>
  </svg>
)

export default CoverPlaceholder
