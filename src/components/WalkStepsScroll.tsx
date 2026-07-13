import { useNavigate } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useMap } from '../context/MapContext'
import { useScrollArea } from '../context/ScrollAreaContext'
import { useWalk } from '../context/WalkContext'
import useIntersectionObserver from '../hooks/useIntersectionObserver'
import type { WalkId } from '../data/walks'
import type { Feature } from '../types'
import { flyToLocation } from '../utils/flyToLocation'
import { scrollToStepOnce } from '../utils/scrollToStep'
import { StepBlurb } from './StepBlurb'

const SCROLL_SYNC_DEBOUNCE_MS = 120

function ScrollStep({
  feature,
  activeStepId,
  walkId,
}: {
  feature: Feature
  activeStepId: string
  walkId: WalkId
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollRef, getScrollSyncLock, isUserScrolling } = useScrollArea()
  const { map } = useMap()
  const navigate = useNavigate()
  const stepId = feature.properties.link
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const entry = useIntersectionObserver(ref, {
    threshold: 0.6,
    scrollRootRef: scrollRef,
    rootMargin: '0px 0px -20% 0px',
  })

  useEffect(() => {
    const isIntersecting = !!entry?.isIntersecting

    if (!isIntersecting || !map) return

    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current)
    }

    const syncFromScroll = () => {
      if (!ref.current || !entry?.isIntersecting) return

      if (isUserScrolling()) {
        syncTimerRef.current = setTimeout(syncFromScroll, SCROLL_SYNC_DEBOUNCE_MS)
        return
      }

      const lockTarget = getScrollSyncLock()

      if (lockTarget) {
        if (stepId !== lockTarget) return
        flyToLocation(map, feature)
        return
      }

      if (activeStepId !== stepId) {
        void navigate({
          to: '/walk/$walkId/$stepId',
          params: { walkId, stepId },
          replace: true,
        })
      }

      flyToLocation(map, feature)
    }

    syncTimerRef.current = setTimeout(syncFromScroll, SCROLL_SYNC_DEBOUNCE_MS)

    return () => {
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current)
      }
    }
  }, [
    entry?.isIntersecting,
    map,
    feature,
    stepId,
    activeStepId,
    walkId,
    navigate,
    getScrollSyncLock,
    isUserScrolling,
  ])

  return (
    <div
      ref={ref}
      id={stepId}
      className="scroll-mt-4 snap-start pointer-events-auto"
    >
      <StepBlurb feature={feature} />
    </div>
  )
}

export function WalkStepsScroll({ activeStepId }: { activeStepId: string }) {
  const { scrollRef, getScrollSyncLock, isUserScrolling } = useScrollArea()
  const { walkId, features } = useWalk()
  const prevStepId = useRef<string | null>(null)

  useLayoutEffect(() => {
    if (getScrollSyncLock()) return
    if (isUserScrolling()) return

    const scroll = scrollRef.current
    const element = document.getElementById(activeStepId)
    if (!scroll || !element) return

    const isRouteChange =
      prevStepId.current !== null && prevStepId.current !== activeStepId
    prevStepId.current = activeStepId

    if (!isRouteChange) {
      scrollToStepOnce(activeStepId, scroll, 'auto')
      return
    }

    const offset =
      element.getBoundingClientRect().top - scroll.getBoundingClientRect().top
    if (Math.abs(offset) > 50) {
      scrollToStepOnce(activeStepId, scroll, 'smooth')
    }
  }, [activeStepId, scrollRef, getScrollSyncLock, isUserScrolling])

  return (
    <div
      key={walkId}
      className="relative mb-108 flex flex-col gap-108"
    >
      {features.map((feature) => (
        <ScrollStep
          key={feature.properties.link}
          feature={feature}
          activeStepId={activeStepId}
          walkId={walkId}
        />
      ))}
    </div>
  )
}
