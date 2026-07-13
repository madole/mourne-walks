import { useNavigate } from '@tanstack/react-router'
import { useMap } from '../context/MapContext'
import { useScrollArea } from '../context/ScrollAreaContext'
import { useWalk } from '../context/WalkContext'
import { flyToLocation } from '../utils/flyToLocation'
import { scrollToStepOnce } from '../utils/scrollToStep'

const buttonBase =
  'flex h-11 items-center gap-1 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heather disabled:pointer-events-none disabled:opacity-40'

/**
 * Fixed Prev/Next controls shown only on mobile, where the step-list sidebar is
 * hidden. Guarantees a way to move between steps even when a flick leaves the
 * scroll area resting in an empty gap between cards (where touches would
 * otherwise fall through to the map).
 */
export function MobileStepNav({ activeStepId }: { activeStepId: string }) {
  const navigate = useNavigate()
  const { map } = useMap()
  const { walkId, features } = useWalk()
  const { scrollRef, lockScrollSync } = useScrollArea()

  const index = features.findIndex((f) => f.properties.link === activeStepId)
  if (index === -1) return null

  const prevStepId = index > 0 ? features[index - 1].properties.link : null
  const nextStepId =
    index < features.length - 1 ? features[index + 1].properties.link : null

  const goToStep = async (stepId: string) => {
    lockScrollSync(stepId)
    const feature = features.find((f) => f.properties.link === stepId)
    if (map && feature) {
      flyToLocation(map, feature)
    }
    await navigate({
      to: '/walk/$walkId/$stepId',
      params: { walkId, stepId },
      replace: true,
    })
    scrollToStepOnce(stepId, scrollRef.current, 'smooth')
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 md:hidden">
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-grid bg-buff/95 p-1 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={() => prevStepId && goToStep(prevStepId)}
          disabled={!prevStepId}
          aria-label="Previous step"
          className={`${buttonBase} text-ink hover:bg-grid/40`}
        >
          <span aria-hidden>‹</span>
          Prev
        </button>
        <span className="px-2 text-sm font-semibold tabular-nums text-contour">
          {index + 1} / {features.length}
        </span>
        <button
          type="button"
          onClick={() => nextStepId && goToStep(nextStepId)}
          disabled={!nextStepId}
          aria-label="Next step"
          className={`${buttonBase} bg-heather text-parchment hover:bg-heather/90`}
        >
          Next
          <span aria-hidden>›</span>
        </button>
      </div>
    </div>
  )
}
