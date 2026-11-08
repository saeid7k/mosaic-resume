"use client";

import colors from '@/theme/colors';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd';
import { ThemeProvider as NextThemes, useTheme } from 'next-themes'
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
  const { theme } = useTheme()
  
  return <ConfigProvider
    theme={{
      token: {
        colorSplit: theme === 'dark' ? colors.stone[700] : colors.stone[300]
      },
    }}
  >
    {children}
  </ConfigProvider>
}
