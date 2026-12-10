import {createContext, useContext, useState, type ReactNode} from 'react'

import type {TCompanyName, TKey, TProjectFilter, TVideoSort} from '#utils/types'

const useStoreValues = () => ({
  expandedDetails: {
    about: useState(false),
    skills: useState(false),
  },
  expandedSkills: useState<TKey[]>(['logic', 'ai', 'hardware']),
  expandedCompanies: useState<TCompanyName[]>(),
  timelineStep: useState<number>(),
  projectFilter: useState<TProjectFilter>('all'),
  videoSort: useState<TVideoSort>('new'),
})

const StoreContext = createContext<ReturnType<typeof useStoreValues> | null>(
  null
)

export default function StoreProvider({children}: {children: ReactNode}) {
  const state = useStoreValues()

  return <StoreContext value={state}>{children}</StoreContext>
}

export const useStore = () => {
  const state = useContext(StoreContext)
  if (!state) throw new Error('useStore requires StoreProvider')

  return state
}
