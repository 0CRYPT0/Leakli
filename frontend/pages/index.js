import { useState, useEffect } from 'react'
import Head from 'next/head'
import AlertBanner from '@/components/AlertBanner'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StatsStrip from '@/components/StatsStrip'
import HowItWorks from '@/components/HowItWorks'
import SampleReport from '@/components/SampleReport'
import PricingSection from '@/components/PricingSection'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function HomePage() {
  const [dark, setDark] = useState(false)
  const [period, setPeriod] = useState('monthly')

  useEffect(() => {
    try { const s = localStorage.getItem('lk-theme'); if (s === 'dark') setDark(true) } catch (_) {}
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('lk-theme', dark ? 'dark' : 'light') } catch (_) {}
  }, [dark])

  return (
    <>
      <Head>
        <title>leakli — find your leaks</title>
        <meta name="description" content="Scan your site for exposed keys, broken auth, and data leaks in 45 seconds. Free, no signup." />
      </Head>
      <div>
        <AlertBanner />
        <Navbar dark={dark} onToggleDark={() => setDark(d => !d)} />
        <HeroSection />
        <StatsStrip />
        <div className="lk-divider" />
        <div id="how-it-works"><HowItWorks /></div>
        <div className="lk-divider" />
        <SampleReport />
        <div className="lk-divider" />
        <PricingSection period={period} onPeriodChange={setPeriod} />
        <FinalCTA />
        <Footer />
      </div>
    </>
  )
}
