import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SplashScreen } from '@/components/ui/SplashScreen'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Cursor } from '@/components/ui/Cursor'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Products } from '@/components/sections/Products'
import { Stats } from '@/components/sections/Stats'
import { Services } from '@/components/sections/Services'
import { Industries } from '@/components/sections/Industries'
import { Why } from '@/components/sections/Why'
import { Contact } from '@/components/sections/Contact'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <Stats />
        <Services />
        <Industries />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

