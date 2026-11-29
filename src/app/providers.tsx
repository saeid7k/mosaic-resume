"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd';
import { ThemeProvider as NextThemes } from 'next-themes'
import { ReactNode, useState } from 'react'

export function NextThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemes>
  )
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient())
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

export function AntdConfigProvider({ children }: { children: ReactNode }) {
  // Zero-runtime mode uses the prebuilt antd.css instead of generating styles (and reading the clock) while rendering.
  // The key must match the scope that antd.css was built with.
  return <ConfigProvider
    theme={{
      zeroRuntime: true,
      cssVar: { key: 'css-var-_R_0_' },
    }}
  >
    {children}
  </ConfigProvider>
}
