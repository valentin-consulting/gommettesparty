import { createContext, useContext, useMemo } from 'react'

type SafeArea = {
  top: number
  bottom: number
  left: number
  right: number
}

const SafeAreaContext = createContext<SafeArea>({
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
})

export function SafeAreaProvider({ children }: { children: React.ReactNode }) {
  const safeArea = useMemo<SafeArea>(
    () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
    [],
  )
  return (
    <SafeAreaContext.Provider value={safeArea}>
      {children}
    </SafeAreaContext.Provider>
  )
}

export function useSafeArea() {
  return useContext(SafeAreaContext)
}
