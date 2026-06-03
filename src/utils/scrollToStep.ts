export function scrollToStep(
  stepId: string,
  scrollContainer: HTMLElement | null,
  behavior: ScrollBehavior = 'smooth',
) {
  const element = document.getElementById(stepId)
  if (!element || !scrollContainer) return false

  if (!scrollContainer.contains(element)) return false

  const scrollBehavior = behavior === 'instant' ? 'auto' : behavior
  const containerRect = scrollContainer.getBoundingClientRect()
  const elementRect = element.getBoundingClientRect()
  const top =
    scrollContainer.scrollTop + (elementRect.top - containerRect.top)

  scrollContainer.scrollTo({ top, behavior: scrollBehavior })
  return true
}

function isStepAligned(
  stepId: string,
  scrollContainer: HTMLElement,
  tolerance = 4,
) {
  const element = document.getElementById(stepId)
  if (!element) return false

  const offset =
    element.getBoundingClientRect().top -
    scrollContainer.getBoundingClientRect().top

  return Math.abs(offset) <= tolerance
}

/** Single scroll; one layout correction if the target is not aligned yet. */
export function scrollToStepOnce(
  stepId: string,
  scrollContainer: HTMLElement | null,
  behavior: ScrollBehavior = 'smooth',
) {
  if (!scrollContainer) return

  scrollToStep(stepId, scrollContainer, behavior)

  if (behavior === 'auto') return

  requestAnimationFrame(() => {
    if (isStepAligned(stepId, scrollContainer)) return
    scrollToStep(stepId, scrollContainer, behavior)
  })
}
