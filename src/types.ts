import type { GeoJSON } from 'geojson'

export interface Feature extends GeoJSON.Feature<GeoJSON.Point> {
  properties: {
    link: string
    zoom?: number
    bearing?: number
    heading: string
    body: string
    'circle-radius'?: number
    'circle-color'?: string
    'circle-stroke-width'?: number
    'circle-stroke-color'?: string
  }
}
