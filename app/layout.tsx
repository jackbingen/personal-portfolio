import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Jack Bingen — Economics, Data & Finance',
  description: 'Jack Bingen is an Economics student and Data Science minor at UNC Chapel Hill, building financial models and analytical tools.',
  keywords: ['Jack Bingen', 'financial analyst', 'data analyst', 'UNC Chapel Hill', 'financial modeling', 'portfolio analysis'],
  openGraph: {
    title: 'Jack Bingen — Economics, Data & Finance',
    description: 'Building analytical tools and financial models at the intersection of economics, data, and markets.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f5f6f3' }, { media: '(prefers-color-scheme: dark)', color: '#111b24' }],
  colorScheme: 'light dark',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background font-sans`} data-theme="light"><body className="font-sans">{children}</body></html>
}
