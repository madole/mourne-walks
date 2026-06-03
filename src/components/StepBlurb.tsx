import type { Feature } from '../types'

export function StepBlurb({ feature }: { feature: Feature }) {
  const { heading, body } = feature.properties

  return (
    <div className="topo-card flex w-full flex-col gap-3">
      <h2 className="prose-mourne font-display max-w-none text-2xl font-bold text-ink">
        {heading}
      </h2>
      <div className="border-t border-grid pt-2">
        <p className="prose-mourne max-w-none leading-relaxed text-ink/90">
          {body}
        </p>
      </div>
    </div>
  )
}
