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
      <div className="grid h-screen grid-rows-[auto_1fr_auto] overflow-hidden">
        <nav className="flex flex-col items-center justify-center bg-white p-4 md:pl-60">
          <h1 className="prose prose-2xl text-5xl text-center uppercase">
            Mourne walks
          </h1>
          <h2 className="prose prose-xl text-center">Slieve Donard</h2>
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
        <footer className="flex justify-center bg-white p-4 md:pl-60">
          <div>
            Made by
            <a
              className="pl-1 text-sky-400 underline"
              href="https://madole.xyz"
              rel="noreferrer"
              target="_blank"
            >
              @madole
            </a>
            <span role="img" className="pl-2 text-xl" aria-label="wave">
              👋
            </span>
          </div>
        </footer>
      </div>
    </MapProvider>
  )
}
