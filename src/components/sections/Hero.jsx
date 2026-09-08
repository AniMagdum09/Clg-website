import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer, Sparkles } from 'lucide-react'
import { COLLEGE_INFO } from '@data/constants'
import { Button } from '@components/ui'

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-primary-600/10 to-transparent" />
        <div className="absolute inset-0 bg-[url('/images/hero/pattern.svg')] bg-center bg-cover opacity-5" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl"
          animate={{ scale: [1, 1.05, 1], x: [0, -15, 0], y: [0, 15, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear', delay: 5 }}
        />
      </div>

      <div className="container-main relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>NAAC A+ Grade • NBA Accredited • Est. 1983</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display font-bold text-fluid-4xl md:text-fluid-5xl lg:text-fluid-5xl text-gray-900 dark:text-white leading-tight mb-6"
          >
            Walchand Institute of Technology, Solapur
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-fluid-lg md:text-fluid-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premier engineering institute nurturing innovation, excellence, and leadership since 1983.
            Empowering 5000+ alumni worldwide with world-class education and industry-ready skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              asChild
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              <Link to="/admissions">Apply for Admission</Link>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              asChild
            >
              <Link to="/about">Explore Campus</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-400"
          >
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 dark:text-white">NAAC A+</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 dark:text-white">NBA Accredited</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 dark:text-white">AICTE Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 dark:text-white">PAHSU Affiliated</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <Link
            href="#about"
            className="p-3 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-shadow"
            aria-label="Scroll to learn more"
          >
            <MousePointer className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}