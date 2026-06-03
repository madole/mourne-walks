import { getWalkConfig, type WalkId } from '../data/walks'
import type { Feature } from '../types'

export interface BlurbType {
  link: string
  heading: string
  body: string
}

export function getBlurbs(walkId: WalkId): BlurbType[] {
  const { collection } = getWalkConfig(walkId)
  return (collection.features as Feature[]).map((feature) => ({
    link: feature.properties.link,
    heading: feature.properties.heading,
    body: feature.properties.body,
  }))
}

export function getFeatureByStepId(
  walkId: WalkId,
  stepId: string,
): Feature | undefined {
  const { collection } = getWalkConfig(walkId)
  return (collection.features as Feature[]).find(
    (feature) => feature.properties.link === stepId,
  )
}

export function getFirstStepId(walkId: WalkId): string {
  const { collection } = getWalkConfig(walkId)
  return (collection.features as Feature[])[0].properties.link
}
