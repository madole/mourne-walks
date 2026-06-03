import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import pointsOfInterest from './data/points-of-interest-mourne.json'
import { useMap } from './context/MapContext'

const API_KEY = import.meta.env.VITE_MAPBOX_KEY as string

mapboxgl.accessToken = API_KEY

export default function Mapbox() {
  const ref = useRef<HTMLDivElement>(null)
  const { setMap } = useMap()

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const mapInstance = new mapboxgl.Map({
      container,
      style: 'mapbox://styles/mapbox/satellite-v9',
      center: pointsOfInterest.features[0].geometry
        .coordinates as mapboxgl.LngLatLike,
      pitch: 60,
      zoom: 15,
    })

    setMap(mapInstance)

    mapInstance.resize()

    mapInstance.on('load', () => {
      mapInstance.resize()
      mapInstance.addSource('mapbox-dem', {
        type: 'raster-dem',
        url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
        tileSize: 512,
        maxzoom: 14,
      })
      mapInstance.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 })
      mapInstance.addLayer({
        id: 'hillshading',
        source: 'mapbox-dem',
        type: 'hillshade',
      })
      mapInstance.addSource('points-of-interest', {
        type: 'geojson',
        data: pointsOfInterest,
      })
      mapInstance.addLayer({
        id: 'points-of-interest',
        type: 'circle',
        source: 'points-of-interest',
        paint: {
          'circle-radius': ['coalesce', ['get', 'circle-radius'], 15],
          'circle-color': ['coalesce', ['get', 'circle-color'], 'red'],
          'circle-stroke-width': [
            'coalesce',
            ['get', 'circle-stroke-width'],
            5,
          ],
          'circle-stroke-color': [
            'coalesce',
            ['get', 'circle-stroke-color'],
            '#fff',
          ],
        },
      })
    })

    const resizeObserver = new ResizeObserver(() => {
      mapInstance.resize()
    })
    const mapFrame = container.parentElement
    if (mapFrame) {
      resizeObserver.observe(mapFrame)
    }

    return () => {
      resizeObserver.disconnect()
      setMap(null)
      mapInstance.remove()
    }
  }, [setMap])

  return (
    <div className="map-image pointer-events-none absolute inset-0 z-0">
      <div className="h-full w-full" ref={ref} />
    </div>
  )
}
