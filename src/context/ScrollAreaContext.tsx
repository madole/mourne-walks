import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'

interface ScrollAreaContextValue {
  scrollRef: RefObject<HTMLDivElement | null>
  lockScrollSync: (targetStepId: string) => void
  clearScrollSyncLock: () => void
  getScrollSyncLock: () => string | null
  isUserScrolling: () => boolean
}

const ScrollAreaContext = createContext<ScrollAreaContextValue | null>(null)

export function ScrollAreaProvider({
  scrollRef,
  children,
}: {
  scrollRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}) {
  const lockTargetRef = useRef<string | null>(null)
  const userScrollingRef = useRef(false)
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const lockScrollSync = useCallback((targetStepId: string) => {
    lockTargetRef.current = targetStepId
  }, [])

  const clearScrollSyncLock = useCallback(() => {
    lockTargetRef.current = null
  }, [])

  const getScrollSyncLock = useCallback(() => lockTargetRef.current, [])

  const isUserScrolling = useCallback(() => userScrollingRef.current, [])

  useEffect(() => {
    const scrollEl = scrollRef.current
    if (!scrollEl) return

    const markScrolling = () => {
      userScrollingRef.current = true
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current)
      }
      scrollIdleTimerRef.current = setTimeout(() => {
        userScrollingRef.current = false
      }, 150)
    }

    const onScrollEnd = () => {
      userScrollingRef.current = false
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current)
        scrollIdleTimerRef.current = null
      }
      if (lockTargetRef.current) {
        lockTargetRef.current = null
      }
    }

    scrollEl.addEventListener('scroll', markScrolling, { passive: true })
    scrollEl.addEventListener('scrollend', onScrollEnd)

    return () => {
      scrollEl.removeEventListener('scroll', markScrolling)
      scrollEl.removeEventListener('scrollend', onScrollEnd)
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current)
      }
    }
  }, [scrollRef])

  const value = useMemo(
    () => ({
      scrollRef,
      lockScrollSync,
      clearScrollSyncLock,
      getScrollSyncLock,
      isUserScrolling,
    }),
    [
      scrollRef,
      lockScrollSync,
      clearScrollSyncLock,
      getScrollSyncLock,
      isUserScrolling,
    ],
  )

  return (
    <ScrollAreaContext.Provider value={value}>{children}</ScrollAreaContext.Provider>
  )
}

export function useScrollArea() {
  const context = useContext(ScrollAreaContext)
  if (!context) {
    throw new Error('useScrollArea must be used within ScrollAreaProvider')
  }
  return context
}
