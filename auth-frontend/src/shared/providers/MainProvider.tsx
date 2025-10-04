'use client'

import { PropsWithChildren } from 'react'

import { TanstackQueryProvider } from './TanstackQueryProvider'
import { ThemeProvider } from './ThemeProvider'

export const MainProvider = ({ children }: PropsWithChildren<unknown>) => {
  return (
    <TanstackQueryProvider>
      <ThemeProvider
        attribute='class'
        defaultTheme='light'
        storageKey='auth-theme'
      >
        {children}
      </ThemeProvider>
    </TanstackQueryProvider>
  )
}
