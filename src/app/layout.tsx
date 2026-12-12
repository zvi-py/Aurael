import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import BackgroundAurora from '@/components/layout/background-aurora';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'Aurael',
  description: 'Your personal AI companion for mental well-being.',
  authors: [{ name: 'Zaveriya' }],
  creator: 'Zaveriya',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  other: {
    copyright: 'Copyright (c) 2026 Zaveriya. All Rights Reserved.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <script src="/auth-gate.js?v=20261211b" />
        <script src="/zavi-shield.js?v=20261211c" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <BackgroundAurora />
          <div className="relative z-10">{children}</div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
