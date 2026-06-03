import type { LngLatLike, Map } from 'mapbox-gl'
import type { Feature } from '../types'

export function flyToLocation(map: Map, feature: Feature) {
  const {
    properties: { zoom, bearing },
    geometry: { coordinates },
  } = feature

  map.flyTo({
    offset: [10, 150],
    center: coordinates as LngLatLike,
    zoom: zoom ?? 17,
    essential: true,
    bearing: bearing ?? 180,
    speed: 0.5,
  })
}
