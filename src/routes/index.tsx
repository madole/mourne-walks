import { createFileRoute, redirect } from '@tanstack/react-router'
import { getFirstStepId } from '../utils/getBlurbs'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({
      to: '/walk/$stepId',
      params: { stepId: getFirstStepId() },
    })
  },
})
