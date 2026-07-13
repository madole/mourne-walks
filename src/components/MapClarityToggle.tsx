/**
 * Floating control over the map that hides/shows the step text overlay, so the
 * map underneath can be seen clearly. Toggles back to the default (text shown).
 */
export function MapClarityToggle({
  textVisible,
  onToggle,
}: {
  textVisible: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!textVisible}
      aria-label={textVisible ? 'Hide text to see the map' : 'Show text'}
      title={textVisible ? 'Hide text' : 'Show text'}
      className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-grid bg-buff/95 text-ink shadow-lg backdrop-blur transition-colors hover:bg-buff focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heather"
    >
      {textVisible ? <EyeOffIcon /> : <EyeIcon />}
    </button>
  )
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M9.88 4.24A9.3 9.3 0 0 1 12 4c6.5 0 10 8 10 8a13.4 13.4 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.3 9.3 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  )
}
