'use client'

import { useState, useEffect } from 'react'
import LoadingPage from '@/components/LoadingPage'
import HeroSection from '@/components/HeroSection'
import NewsSection from '@/components/NewsSection'
import SponsorsSection from '@/components/SponsorsSection'
import SocialMediaStats from '@/components/SocialMediaStats'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingPage />
  }

  return (
    <div>
      <HeroSection />
      <NewsSection />
      <SocialMediaStats />
      <SponsorsSection />
    </div>
  )
}