import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useRef } from 'react'
import { MapProvider } from '../context/MapContext'
import { ScrollAreaProvider } from '../context/ScrollAreaContext'
import Mapbox from '../map'
import Navigation from '../navigation'
import { getMapboxAccessToken } from '../server/mapbox'

export const Route = createFileRoute('/walk')({
  ssr: false,
  loader: () => getMapboxAccessToken(),
  component: WalkLayout,
})

function WalkLayout() {
  const { accessToken } = Route.useLoaderData()
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <MapProvider accessToken={accessToken}>
      <div className="grid h-screen grid-rows-[auto_1fr] overflow-hidden">
        <nav className="topo-chrome relative z-20 flex flex-col items-center justify-center px-4 py-6">
          <h1 className="font-display text-center text-4xl font-bold tracking-wide text-ink uppercase md:text-5xl">
            Mourne walks
          </h1>
          <div className="mt-2 h-px w-24 bg-grid" aria-hidden />
          <h2 className="mt-2 text-center text-sm font-medium tracking-[0.2em] text-contour uppercase">
            Slieve Donard
          </h2>
        </nav>
        <ScrollAreaProvider scrollRef={scrollRef}>
          <div className="flex min-h-0 overflow-hidden flex-col sm:flex-row">
            <Navigation />
            <main role="main" className="relative min-h-0 flex-1 overflow-hidden">
              <Mapbox />
              <div
                ref={scrollRef}
                className="absolute inset-0 z-10 overflow-y-auto overscroll-contain scroll-smooth p-3"
              >
                <Outlet />
              </div>
            </main>
          </div>
        </ScrollAreaProvider>
      </div>
    </MapProvider>
  )
}
