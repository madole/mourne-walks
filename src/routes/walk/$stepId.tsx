import { createFileRoute, notFound } from '@tanstack/react-router'
import { WalkStepsScroll } from '../../components/WalkStepsScroll'
import { getFeatureByStepId } from '../../utils/getBlurbs'

export const Route = createFileRoute('/walk/$stepId')({
  ssr: false,
  loader: ({ params }) => {
    const feature = getFeatureByStepId(params.stepId)
    if (!feature) {
      throw notFound()
    }
    return { stepId: params.stepId }
  },
  component: WalkStepPage,
})

function WalkStepPage() {
  const { stepId } = Route.useLoaderData()

  return <WalkStepsScroll activeStepId={stepId} />
}
