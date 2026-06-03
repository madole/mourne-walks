import { Link, useNavigate } from '@tanstack/react-router'
import { useMap } from './context/MapContext'
import { useScrollArea } from './context/ScrollAreaContext'
import { getBlurbs, getFeatureByStepId } from './utils/getBlurbs'
import { flyToLocation } from './utils/flyToLocation'
import { scrollToStepOnce } from './utils/scrollToStep'
import type { Feature } from './types'

const blurbs = getBlurbs()

const stepLinkBase =
  'flex w-full items-center gap-3 rounded-md p-3 text-sm text-ink transition-colors hover:bg-grid/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heather'

const stepBadgeBase =
  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-contour text-xs font-semibold tabular-nums text-contour'

export default function Navigation() {
  const navigate = useNavigate()
  const { scrollRef, lockScrollSync } = useScrollArea()
  const { map } = useMap()

  return (
    <div className="relative z-10 hidden min-h-0 w-full flex-shrink-0 flex-grow-0 flex-col border-r border-grid bg-buff topo-pattern sm:w-1/4 md:flex md:w-1/5">
      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="font-display pb-5 text-sm font-semibold tracking-widest text-contour uppercase">
          Steps
        </div>
        <ul className="flex content-center justify-between sm:flex-col">
          {blurbs.map(({ link, heading }, index) => (
            <li className="flex-shrink-0 flex-grow-0" key={link}>
              <Link
                to="/walk/$stepId"
                params={{ stepId: link }}
                className={stepLinkBase}
                activeProps={{
                  className: `${stepLinkBase} border-l-4 border-heather bg-parchment/80 pl-2 font-semibold hover:bg-parchment/80 [&>span:first-child]:border-heather [&>span:first-child]:bg-heather [&>span:first-child]:text-parchment`,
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
                <span className={stepBadgeBase}>{index + 1}</span>
                <span className="leading-snug">{heading}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <footer className="shrink-0 border-t border-grid/80 p-4 text-sm text-contour flex items-center justify-center">
        <div>
        Made by
        </div>
        <div>
          <a
            className="pl-1 text-water underline decoration-grid underline-offset-2 transition-colors hover:text-moss"
            href="https://madole.xyz"
            rel="noreferrer"
            target="_blank"
          >
            @madole
          </a>
        </div>
      </footer>
    </div>
  )
}
