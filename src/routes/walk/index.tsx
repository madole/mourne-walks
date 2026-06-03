import { createFileRoute, redirect } from '@tanstack/react-router'
import { DEFAULT_WALK_ID } from '../../data/walks'
import { getFirstStepId } from '../../utils/getBlurbs'

export const Route = createFileRoute('/walk/')({
  beforeLoad: () => {
    throw redirect({
      to: '/walk/$walkId/$stepId',
      params: {
        walkId: DEFAULT_WALK_ID,
        stepId: getFirstStepId(DEFAULT_WALK_ID),
      },
    })
  },
})
