import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactElement,
  type ReactNode,
  type SetStateAction,
} from 'react'

import type {
  TCompanyName,
  TInfoType,
  TTechnologyGroupKey,
  TProjectFilter,
  TVideoSort,
} from '#utils/types'

interface IStoreProviderProps {
  children: ReactNode
}

interface IStore {
  expandedDetails: Record<TInfoType, TState<boolean>>
  expandedSkills: TState<TTechnologyGroupKey[]>
  expandedCompanies: TState<TCompanyName[] | undefined>
  timelineStep: TState<number | undefined>
  projectFilter: TState<TProjectFilter>
  videoSort: TState<TVideoSort>
}

type TState<T> = [T, Dispatch<SetStateAction<T>>]

const useStoreValues = (): IStore => ({
  expandedDetails: {
    about: useState(false),
    skills: useState(false),
  },
  expandedSkills: useState<TTechnologyGroupKey[]>(['logic', 'ai', 'workspace']),
  expandedCompanies: useState<TCompanyName[]>(),
  timelineStep: useState<number>(),
  projectFilter: useState<TProjectFilter>('all'),
  videoSort: useState<TVideoSort>('new'),
})

const StoreContext = createContext<IStore | null>(null)

export default function StoreProvider({
  children,
}: IStoreProviderProps): ReactElement {
  const state = useStoreValues()

  return <StoreContext value={state}>{children}</StoreContext>
}

export const useStore = (): IStore => useContext(StoreContext)!
