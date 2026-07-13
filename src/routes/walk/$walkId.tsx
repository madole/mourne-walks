import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { MapClarityToggle } from '../../components/MapClarityToggle'
import { WalkSelector } from '../../components/WalkSelector'
import { MapProvider } from '../../context/MapContext'
import { ScrollAreaProvider } from '../../context/ScrollAreaContext'
import { WalkProvider } from '../../context/WalkContext'
import { isWalkId } from '../../data/walks'
import Mapbox from '../../map'
import Navigation from '../../navigation'
import { getMapboxAccessToken } from '../../server/mapbox'

export const Route = createFileRoute('/walk/$walkId')({
  ssr: false,
  loader: () => getMapboxAccessToken(),
  beforeLoad: ({ params }) => {
    if (!isWalkId(params.walkId)) {
      throw notFound()
    }
  },
  component: WalkLayout,
})

function WalkLayout() {
  const { accessToken } = Route.useLoaderData()
  const { walkId } = Route.useParams()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [textVisible, setTextVisible] = useState(true)

  if (!isWalkId(walkId)) {
    return null
  }

  return (
    <WalkProvider walkId={walkId}>
      <MapProvider accessToken={accessToken}>
        <div className="grid h-screen grid-rows-[auto_1fr] overflow-hidden">
          <nav className="topo-chrome relative z-20 flex flex-col items-center justify-center px-4 py-6">
            <h1 className="font-display text-center text-4xl font-bold tracking-wide text-ink uppercase md:text-5xl">
              Mourne walks
            </h1>
            <div className="mt-2 h-px w-24 bg-grid" aria-hidden />
            <WalkSelector />
          </nav>
          <ScrollAreaProvider scrollRef={scrollRef}>
            <div className="flex min-h-0 flex-col overflow-hidden sm:flex-row">
              <Navigation />
              <main
                role="main"
                className="relative min-h-0 flex-1 overflow-hidden"
              >
                <Mapbox key={walkId} textVisible={textVisible} />
                <div
                  ref={scrollRef}
                  className={`steps-scroll absolute inset-0 z-10 snap-y snap-mandatory overflow-y-auto overscroll-contain md:snap-none${
                    textVisible ? '' : ' invisible'
                  }`}
                >
                  <div className="mx-auto w-11/12 p-3 md:w-2/3">
                    <Outlet />
                  </div>
                </div>
                <MapClarityToggle
                  textVisible={textVisible}
                  onToggle={() => setTextVisible((visible) => !visible)}
                />
              </main>
            </div>
          </ScrollAreaProvider>
        </div>
      </MapProvider>
    </WalkProvider>
  )
}
