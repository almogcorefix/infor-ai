import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import PasswordGate from '@/components/auth/password-gate'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Infor-AI | AI-Powered Investment Banking for SMBs',
  description: 'Revolutionary agentic AI platform providing investment banking services tailored for Small & Medium businesses.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PasswordGate>
          {children}
        </PasswordGate>
      </body>
    </html>
  )
}
