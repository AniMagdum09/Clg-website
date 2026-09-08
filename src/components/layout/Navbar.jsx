import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '@data/constants'
import { useTheme } from '@context/ThemeContext'
import { Button } from '@components/ui'

const Navbar = () => {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleDropdownToggle = (href) => {
    if (window.innerWidth < 1024) {
      setActiveDropdown(prev => prev === href ? null : href)
    }
  }

  const handleDropdownItemClick = () => {
    if (window.innerWidth < 1024) {
      setActiveDropdown(null)
    }
  }

  return (
    <nav
      ref={navRef}
      className={`
        fixed top-0 left-0 right-0 z-40 transition-all duration-300
        ${scrolled ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}
        border-b ${scrolled ? 'border-gray-100 dark:border-gray-800' : 'border-transparent'}
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 z-10" aria-label="WIT Solapur Home">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl">W</span>
            </div>
            <span className="hidden sm:block font-display font-bold text-xl text-gray-900 dark:text-white">
              WIT Solapur
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isActive={location.pathname === item.href || (item.hasDropdown && location.pathname.startsWith(item.href))}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="p-2"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </Button>

            <Link to="/admissions" className="btn-primary hidden sm:inline-flex">
              Apply Now
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        location={location}
      />
    </nav>
  )
}

const NavItem = ({ item, activeDropdown, setActiveDropdown, isActive }) => {
  const isDropdownOpen = activeDropdown === item.href

  if (!item.hasDropdown) {
    return (
      <Link
        to={item.href}
        className={`
          relative px-3 py-2 font-medium text-sm transition-colors
          ${isActive
            ? 'text-primary-600 dark:text-primary-400'
            : 'text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'}
        `}
        aria-current={isActive ? 'page' : undefined}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="relative" onMouseEnter={() => setActiveDropdown(item.href)} onMouseLeave={() => setActiveDropdown(null)}>
      <button
        onClick={() => handleDropdownToggle(item.href)}
        className={`
          flex items-center gap-1 px-3 py-2 font-medium text-sm transition-colors
          ${isActive || isDropdownOpen
            ? 'text-primary-600 dark:text-primary-400'
            : 'text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'}
        `}
        aria-haspopup="true"
        aria-expanded={isDropdownOpen}
        aria-controls={`dropdown-${item.href}`}
      >
        {item.label}
        <motion.span
          animate={{ rotate: isDropdownOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-400"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            id={`dropdown-${item.href}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full mt-2 min-w-[220px] bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 py-2 z-50"
            role="menu"
          >
            {item.dropdown.map((subItem) => (
              <Link
                key={subItem.href}
                to={subItem.href}
                onClick={handleDropdownItemClick}
                className="block px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400"
                role="menuitem"
              >
                {subItem.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const MobileMenu = ({ isOpen, onClose, activeDropdown, setActiveDropdown, location }) => {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 md:hidden"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-gray-950 shadow-xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
            <span className="font-display font-bold text-xl text-gray-900 dark:text-white">Menu</span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                isActive={location.pathname === item.href || (item.hasDropdown && location.pathname.startsWith(item.href))}
              />
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
            <Link to="/admissions" className="btn-primary w-full text-center" onClick={onClose}>
              Apply Now
            </Link>
            <Link to="/contact" className="btn-secondary w-full text-center" onClick={onClose}>
              Contact Us
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const MobileNavItem = ({ item, activeDropdown, setActiveDropdown, isActive }) => {
  const isDropdownOpen = activeDropdown === item.href

  if (!item.hasDropdown) {
    return (
      <Link
        to={item.href}
        onClick={onClose}
        className={`
          block px-4 py-3 rounded-lg font-medium transition-colors
          ${isActive
            ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
        `}
        aria-current={isActive ? 'page' : undefined}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden">
      <button
        onClick={() => setActiveDropdown(isDropdownOpen ? null : item.href)}
        className={`
          w-full flex items-center justify-between px-4 py-3 font-medium transition-colors
          ${isActive || isDropdownOpen
            ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
        `}
        aria-expanded={isDropdownOpen}
      >
        {item.label}
        <motion.span
          animate={{ rotate: isDropdownOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-400"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>

      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800"
          >
            {item.dropdown.map((subItem) => (
              <Link
                key={subItem.href}
                to={subItem.href}
                onClick={() => { setActiveDropdown(null); onClose(); }}
                className="block px-6 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
              >
                {subItem.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Navbar }