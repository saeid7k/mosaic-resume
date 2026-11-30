"use client";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd';
import { ThemeProvider as NextThemes, useTheme } from 'next-themes'
import { ReactNode, useState } from 'react'
import { StyleProvider } from '@ant-design/cssinjs';
import colors from '@/theme/colors';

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

  const { theme } = useTheme();

  return (
    <StyleProvider layer>
      <ConfigProvider
        theme={{
          token: {
            colorSplit: theme === 'dark' ? colors.stone[700] : colors.stone[300]
          }
        }}
      >
        {children}
      </ConfigProvider>
    </StyleProvider>
  )
}
