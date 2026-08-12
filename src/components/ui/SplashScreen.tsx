import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface SplashScreenProps {
  onComplete: () => void
  duration?: number
}

export function SplashScreen({ onComplete, duration = 2200 }: SplashScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Lock scroll during splash screen
    document.body.style.overflow = 'hidden'

    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100))
      setProgress(pct)

      if (elapsed >= duration) {
        clearInterval(interval)
        setTimeout(() => {
          document.body.style.overflow = ''
          onComplete()
        }, 150)
      }
    }, 20)

    return () => {
      clearInterval(interval)
      document.body.style.overflow = ''
    }
  }, [onComplete, duration])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white px-6 select-none"
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Subtle background aura for premium look */}
        <div className="pointer-events-none absolute -inset-10 rounded-full bg-amber-500/5 blur-3xl" />

        {/* Brand Logo - logoo.png */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          <img
            src="/brand/logoo.png"
            alt="HYDRAMECH Loading..."
            className="h-20 sm:h-28 md:h-36 w-auto max-w-[85vw] object-contain drop-shadow-sm"
          />
        </motion.div>

        {/* Minimalist modern progress indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <div className="h-[3px] w-36 sm:w-48 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
