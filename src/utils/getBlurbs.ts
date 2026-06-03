import pointsOfInterest from '../data/points-of-interest-mourne.json'

export interface BlurbType {
  link: string
  heading: string
  body: string
}

export function getBlurbs(): BlurbType[] {
  return pointsOfInterest.features.map((feature) => ({
    link: feature.properties.link,
    heading: feature.properties.heading,
    body: feature.properties.body,
  }))
}

export function getFeatureByStepId(stepId: string) {
  return pointsOfInterest.features.find(
    (feature) => feature.properties.link === stepId,
  )
}

export function getFirstStepId(): string {
  return pointsOfInterest.features[0].properties.link
}
