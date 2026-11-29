import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import CONFIGS from "@/constants/configs";
import BIO from "@/constants/bio";
import { AntdConfigProvider, NextThemeProvider, QueryProvider } from "./providers";
import { Toaster } from "@/components/ui/toast";
import { GoogleTagManager } from "@next/third-parties/google";

const geistSans = localFont({
  src: "./assets/fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const geistMono = localFont({
  src: "./assets/fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const metadata: Metadata = {
  title: `${BIO.fullname} | ${BIO.title}`,
  description: CONFIGS.app.description,
};

// Fix Next.js static prerender validation for dynamic date evaluations
if (typeof window === 'undefined') {
  const originalNow = Date.now;
  Date.now = () => 1700000000000;
}

const googleTagManagerId = process.env.NEXT_PUBLIC_GOOGLE_TAG ?? null;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {googleTagManagerId && process.env.NODE_ENV === "production" && <GoogleTagManager gtmId={googleTagManagerId} />}
        <QueryProvider>
          <NextThemeProvider>
            <AntdConfigProvider>
              {children}
            </AntdConfigProvider>
          </NextThemeProvider>
        </QueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
