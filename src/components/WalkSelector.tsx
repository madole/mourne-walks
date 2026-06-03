import { useNavigate } from '@tanstack/react-router'
import { useWalk } from '../context/WalkContext'
import { getWalkOptions, isWalkId } from '../data/walks'
import { getFirstStepId } from '../utils/getBlurbs'

const walkOptions = getWalkOptions()

export function WalkSelector() {
  const navigate = useNavigate()
  const { walkId } = useWalk()

  return (
    <label className="mt-2 flex flex-col items-center gap-1">
      <span className="sr-only">Choose a walk</span>
      <select
        className="font-sans cursor-pointer appearance-none rounded-md border border-contour/30 bg-buff/90 px-4 py-1.5 text-center text-sm font-medium tracking-[0.15em] text-ink uppercase shadow-sm transition-colors hover:border-contour/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heather"
        value={walkId}
        onChange={(e) => {
          const nextWalkId = e.target.value
          if (!isWalkId(nextWalkId) || nextWalkId === walkId) return

          void navigate({
            to: '/walk/$walkId/$stepId',
            params: {
              walkId: nextWalkId,
              stepId: getFirstStepId(nextWalkId),
            },
          })
        }}
      >
        {walkOptions.map((walk) => (
          <option key={walk.id} value={walk.id}>
            {walk.name}
          </option>
        ))}
      </select>
    </label>
  )
}
