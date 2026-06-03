import { Link, useNavigate } from '@tanstack/react-router'
import { useMap } from './context/MapContext'
import { useScrollArea } from './context/ScrollAreaContext'
import { getBlurbs, getFeatureByStepId } from './utils/getBlurbs'
import { flyToLocation } from './utils/flyToLocation'
import { scrollToStepOnce } from './utils/scrollToStep'
import type { Feature } from './types'

const blurbs = getBlurbs()

export default function Navigation() {
  const navigate = useNavigate()
  const { scrollRef, lockScrollSync } = useScrollArea()
  const { map } = useMap()

  return (
    <div className="relative z-10 hidden w-full flex-shrink-0 flex-grow-0 bg-white px-2 sm:w-1/4 md:block md:w-1/5 md:-mt-28">
      <div className="sticky top-0 overflow-scroll p-4">
        <div className="prose prose-lg pb-5 font-bold">Steps</div>
        <ul className="flex content-center justify-between sm:flex-col">
          {blurbs.map(({ link, heading }) => (
            <li className="flex-shrink-0 flex-grow-0" key={link}>
              <Link
                to="/walk/$stepId"
                params={{ stepId: link }}
                className="prose block w-full cursor-pointer rounded-lg p-4 hover:bg-gray-200"
                activeProps={{
                  className:
                    'prose block w-full cursor-pointer rounded-lg bg-gray-100 p-4 hover:bg-gray-200',
                }}
                onClick={async (e) => {
                  e.preventDefault()
                  lockScrollSync(link)
                  const feature = getFeatureByStepId(link)
                  if (map && feature) {
                    flyToLocation(map, feature as Feature)
                  }
                  await navigate({
                    to: '/walk/$stepId',
                    params: { stepId: link },
                    replace: true,
                  })
                  scrollToStepOnce(link, scrollRef.current, 'smooth')
                }}
              >
                {heading}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
