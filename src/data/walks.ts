import type { FeatureCollection, Point } from 'geojson'
import binnianCollection from './points-of-interest-binnian.json'
import donardCollection from './points-of-interest-mourne.json'
import seafinDonardCollection from './points-of-interest-seafin-donard.json'

export const DEFAULT_WALK_ID = 'donard' as const

export const WALKS = {
  donard: {
    id: 'donard',
    name: 'Slieve Donard',
    collection: donardCollection as FeatureCollection<Point>,
  },
  binnian: {
    id: 'binnian',
    name: 'Slieve Binnian',
    collection: binnianCollection as FeatureCollection<Point>,
  },
  'seafin-donard': {
    id: 'seafin-donard',
    name: 'Seafin to Donard',
    collection: seafinDonardCollection as FeatureCollection<Point>,
  },
} as const

export type WalkId = keyof typeof WALKS

const walkIds = Object.keys(WALKS) as WalkId[]

export function isWalkId(value: string): value is WalkId {
  return walkIds.includes(value as WalkId)
}

export function getWalkConfig(walkId: WalkId) {
  return WALKS[walkId]
}

export function getWalkOptions() {
  return walkIds.map((id) => ({ id, name: WALKS[id].name }))
}
