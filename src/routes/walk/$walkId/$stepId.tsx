import { createFileRoute, notFound } from '@tanstack/react-router'
import { MobileStepNav } from '../../../components/MobileStepNav'
import { WalkStepsScroll } from '../../../components/WalkStepsScroll'
import { isWalkId } from '../../../data/walks'
import { getFeatureByStepId } from '../../../utils/getBlurbs'

export const Route = createFileRoute('/walk/$walkId/$stepId')({
  ssr: false,
  loader: ({ params }) => {
    if (!isWalkId(params.walkId)) {
      throw notFound()
    }
    const feature = getFeatureByStepId(params.walkId, params.stepId)
    if (!feature) {
      throw notFound()
    }
    return { stepId: params.stepId }
  },
  component: WalkStepPage,
})

function WalkStepPage() {
  const { stepId } = Route.useLoaderData()

  return (
    <>
      <WalkStepsScroll activeStepId={stepId} />
      <MobileStepNav activeStepId={stepId} />
    </>
  )
}
