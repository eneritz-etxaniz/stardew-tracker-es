export function LeafStamp() {
  return (
    <svg
      className="leaf-stamp"
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="50" cy="50" r="44" fill="none" strokeWidth="4" />
      <circle cx="50" cy="50" r="36" fill="none" strokeWidth="1.5" />
      <path
        d="M30 70 C30 42 48 28 72 28 C72 52 58 70 30 70 Z"
        fill="none"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M30 70 C42 58 52 48 64 36"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="68" cy="66" r="3.5" />
      <circle cx="76" cy="58" r="2.5" />
    </svg>
  )
}
