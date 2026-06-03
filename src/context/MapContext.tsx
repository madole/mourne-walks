import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type mapboxgl from 'mapbox-gl'

interface MapContextValue {
  accessToken: string
  map: mapboxgl.Map | null
  setMap: (map: mapboxgl.Map | null) => void
}

const MapContext = createContext<MapContextValue | null>(null)

export function MapProvider({
  accessToken,
  children,
}: {
  accessToken: string
  children: ReactNode
}) {
  const [map, setMapState] = useState<mapboxgl.Map | null>(null)

  const setMap = useCallback((instance: mapboxgl.Map | null) => {
    setMapState(instance)
  }, [])

  const value = useMemo(
    () => ({ accessToken, map, setMap }),
    [accessToken, map, setMap],
  )

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>
}

export function useMap() {
  const context = useContext(MapContext)
  if (!context) {
    throw new Error('useMap must be used within MapProvider')
  }
  return context
}
