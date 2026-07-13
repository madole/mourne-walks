import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useMap } from './context/MapContext'
import { useScrollArea } from './context/ScrollAreaContext'
import { useWalk } from './context/WalkContext'
import { getWalkConfig } from './data/walks'

function hasZoomModifier(event: { metaKey: boolean; ctrlKey: boolean }) {
  return event.metaKey || event.ctrlKey
}

function wheelDeltaY(event: WheelEvent) {
  const scale =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? window.innerHeight
        : 1
  return event.deltaY * scale
}

export default function Mapbox({ textVisible = true }: { textVisible?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { accessToken, setMap } = useMap()
  const { scrollRef } = useScrollArea()
  const { walkId } = useWalk()
  const collection = getWalkConfig(walkId).collection

  // Read by the wheel handler without re-initialising the map on every toggle.
  const textVisibleRef = useRef(textVisible)
  useEffect(() => {
    textVisibleRef.current = textVisible
  }, [textVisible])

  useEffect(() => {
    const container = ref.current
    if (!container || !accessToken) return

    mapboxgl.accessToken = accessToken

    const onWheelCapture = (event: WheelEvent) => {
      const target = event.target
      if (!(target instanceof Node) || !container.contains(target)) {
        return
      }

      // Text hidden: leave the wheel to the map so it can be explored freely.
      if (!textVisibleRef.current) {
        return
      }

      if (hasZoomModifier(event)) {
        return
      }

      const scrollEl = scrollRef.current
      if (!scrollEl) return

      event.preventDefault()
      event.stopImmediatePropagation()
      scrollEl.scrollBy({
        top: wheelDeltaY(event),
        left: 0,
        behavior: 'instant',
      })
    }

    document.addEventListener('wheel', onWheelCapture, {
      capture: true,
      passive: false,
    })

    const mapInstance = new mapboxgl.Map({
      container,
      style: 'mapbox://styles/mapbox/satellite-v9',
      center: collection.features[0].geometry.coordinates as mapboxgl.LngLatLike,
      pitch: 60,
      zoom: 15,
      interactive: true,
      cooperativeGestures: true,
      scrollZoom: true,
      boxZoom: false,
      doubleClickZoom: false,
      touchZoomRotate: true,
      touchPitch: false,
      dragRotate: true,
    })

    setMap(mapInstance)

    mapInstance.resize()

    mapInstance.on('load', () => {
      mapInstance.dragPan.enable()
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
        data: collection,
      })
      mapInstance.addLayer({
        id: 'points-of-interest',
        type: 'circle',
        source: 'points-of-interest',
        paint: {
          'circle-radius': ['coalesce', ['get', 'circle-radius'], 15],
          'circle-color': '#4F6B52',
          'circle-stroke-width': 3,
          'circle-stroke-color': '#F4EFE4',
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
      document.removeEventListener('wheel', onWheelCapture, { capture: true })
      resizeObserver.disconnect()
      setMap(null)
      mapInstance.remove()
    }
  }, [accessToken, collection, scrollRef, setMap])

  return (
    <div className="map-image absolute inset-0 z-0">
      <div className="h-full w-full" ref={ref} />
    </div>
  )
}
