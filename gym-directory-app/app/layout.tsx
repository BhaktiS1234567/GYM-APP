import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AuthProvider } from '@/contexts/auth-context'
import { UserProvider } from '@/contexts/user-context'
import { OnboardingProvider } from '@/contexts/onboarding-context'
import { GymProvider } from '@/contexts/gym-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: 'GymFinder - Discover Premium Fitness Centers Near You',
  description:
    'Browse through curated selection of top-rated gyms. Compare pricing, amenities, locations and find your ideal fitness destination.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          <OnboardingProvider>
            <UserProvider>
              <GymProvider>
                {children}
              </GymProvider>
            </UserProvider>
          </OnboardingProvider>
        </AuthProvider>

        <Analytics />
      </body>
    </html>
  )
}
