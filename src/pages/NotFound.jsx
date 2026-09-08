import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { Button } from '@components/ui'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, ArrowLeft, Compass, BookOpen, Building2, Users, Mail, ExternalLink, Award, FlaskConical, FileText, GraduationCap, Shield } from 'lucide-react'

const popularLinks = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Building2, label: 'About WIT', href: '/about' },
  { icon: BookOpen, label: 'Academics', href: '/academics' },
  { icon: Compass, label: 'Admissions', href: '/admissions' },
  { icon: Users, label: 'Campus Life', href: '/campus-life' },
  { icon: Award, label: 'Placements', href: '/placements' },
  { icon: FlaskConical, label: 'Research', href: '/research' },
  { icon: Mail, label: 'Contact Us', href: '/contact' }
]

const quickActions = [
  { icon: Search, label: 'Search Site', href: '#search' },
  { icon: FileText, label: 'Academic Calendar', href: '/assets/academic-calendar.pdf', external: true },
  { icon: GraduationCap, label: 'Admissions Portal', href: 'https://admissions.witsolapur.org', external: true },
  { icon: Users, label: 'Alumni Portal', href: 'https://alumni.witsolapur.org', external: true },
  { icon: Mail, label: 'Student Grievance', href: 'mailto:grievance@witsolapur.org' },
  { icon: Shield, label: 'RTI Portal', href: 'https://rti.gov.in/', external: true }
]

export default function NotFound() {
  const location = useLocation()
  const attemptedPath = location.pathname

  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist. Walchand Institute of Technology, Solapur - 404 Error Page" noIndex={true} />

      <section className="section min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-950 dark:to-primary-950/20" aria-labelledby="notfound-title">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.17, 0.67, 0.83, 0.67] }}
          >
            <div className="relative mb-8">
              <motion.div
                animate={{ rotate: [0, 5, -5, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary-500 to-primary-700"
              >
                <span className="font-display font-bold text-4xl text-white">404</span>
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 w-32 h-32 rounded-full border-2 border-primary-500/30"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-0 w-32 h-32 rounded-full border-2 border-primary-500/20"
              />
            </div>

            <h1 id="notfound-title" className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white mb-4">
              Page Not Found
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Sorry, we couldn't find the page you're looking for. The URL <code className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-sm font-mono text-primary-600 dark:text-primary-400">{attemptedPath}</code> doesn't exist or has been moved.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" asChild>
                <Link to="/" className="flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Back to Home
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Us
                </Link>
              </Button>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-500 mb-8">
              Or explore popular sections of our website:
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 max-w-4xl mx-auto">
              {popularLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  className="p-4 rounded-xl bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg transition-all duration-300 group"
                >
                  <link.icon className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{link.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="border-t border-gray-100 dark:border-gray-800 pt-8"
          >
            <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
              {quickActions.map((action, index) => (
                <motion.a
                  key={action.label}
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  className="p-3 rounded-lg bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <action.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
                  {action.external && <ExternalLink className="w-3 h-3 text-gray-400" />}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
          >
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">
              Still can't find what you're looking for?
            </p>
            <a href="mailto:webmaster@witsolapur.org" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center justify-center gap-1">
              <Mail className="w-4 h-4" />
              Contact Webmaster
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}