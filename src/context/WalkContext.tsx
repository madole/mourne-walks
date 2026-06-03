import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { getWalkConfig, type WalkId } from '../data/walks'
import type { Feature } from '../types'

interface WalkContextValue {
  walkId: WalkId
  walkName: string
  features: Feature[]
}

const WalkContext = createContext<WalkContextValue | null>(null)

export function WalkProvider({
  walkId,
  children,
}: {
  walkId: WalkId
  children: ReactNode
}) {
  const value = useMemo(() => {
    const { name, collection } = getWalkConfig(walkId)
    return {
      walkId,
      walkName: name,
      features: collection.features as Feature[],
    }
  }, [walkId])

  return (
    <WalkContext.Provider value={value}>{children}</WalkContext.Provider>
  )
}

export function useWalk() {
  const context = useContext(WalkContext)
  if (!context) {
    throw new Error('useWalk must be used within WalkProvider')
  }
  return context
}
