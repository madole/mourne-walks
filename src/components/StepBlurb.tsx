import type { Feature } from '../types'

export function StepBlurb({ feature }: { feature: Feature }) {
  const { heading, body } = feature.properties

  return (
    <div className="flex flex-col gap-4 bg-white p-8 md:p-10 rounded-xl md:rounded-3xl shadow-lg w-11/12 md:w-2/3">
      <h2 className="prose prose-lg font-bold max-w-none">{heading}</h2>
      <p className="prose max-w-none">{body}</p>
    </div>
  )
}
