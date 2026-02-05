import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { EnergyProvider } from '@/lib/context/EnergyContext'
import { ToastProvider } from '@/lib/context/ToastContext'
import ToastContainer from '@/components/ToastContainer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Smart Energy Monitor',
  description: 'Monitor and control your energy consumption in real-time',
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <ToastProvider>
          <EnergyProvider>
            {children}
            <ToastContainer />
          </EnergyProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
