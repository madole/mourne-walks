import { useEffect, useState, type RefObject } from 'react'

interface Args extends IntersectionObserverInit {
  freezeOnceVisible?: boolean
  scrollRootRef?: RefObject<Element | null>
}

export default function useIntersectionObserver(
  elementRef: RefObject<Element | null>,
  {
    threshold = 0,
    root = null,
    rootMargin = '0%',
    freezeOnceVisible = false,
    scrollRootRef,
  }: Args,
): IntersectionObserverEntry | undefined {
  const [entry, setEntry] = useState<IntersectionObserverEntry>()

  const frozen = entry?.isIntersecting && freezeOnceVisible

  useEffect(() => {
    const node = elementRef.current
    const hasIOSupport = !!window.IntersectionObserver

    if (!hasIOSupport || frozen || !node) return

    let observer: IntersectionObserver

    const setup = () => {
      observer?.disconnect()
      const scrollRoot = scrollRootRef?.current ?? root
      observer = new IntersectionObserver(
        ([observedEntry]) => setEntry(observedEntry),
        { threshold, root: scrollRoot, rootMargin },
      )
      observer.observe(node)
    }

    setup()
    const frame = requestAnimationFrame(setup)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [elementRef, scrollRootRef, threshold, root, rootMargin, frozen])

  return entry
}
