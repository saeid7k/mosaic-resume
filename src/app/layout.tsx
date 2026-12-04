import ConditionalGoogleTagManager from "@/components/analytics/ConditionalGoogleTagManager";
import { Toaster } from "@/components/ui/toast";
import BIO from "@/constants/bio";
import CONFIGS from "@/constants/configs";
import { APP_URL } from "@/lib/app";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AntdConfigProvider, NextThemeProvider, QueryProvider } from "./providers";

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
  metadataBase: new URL(APP_URL),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: `${BIO.fullname} | ${BIO.title}`,
    description: CONFIGS.app.description,
    url: "/",
    images: [{ url: "/avatar-512.png", width: 512, height: 512, alt: BIO.fullname }],
  },
  twitter: { card: "summary" },
  title: `${BIO.fullname} | ${BIO.title}`,
  description: CONFIGS.app.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConditionalGoogleTagManager />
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
