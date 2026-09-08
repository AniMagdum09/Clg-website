import { motion } from 'framer-motion'

const LoadingSpinner = ({ size = 'md', className = '', color = 'primary' }) => {
  const sizeStyles = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
    xl: 'w-16 h-16 border-4'
  }

  const colorStyles = {
    primary: 'border-primary-600 border-t-transparent',
    accent: 'border-accent-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    gray: 'border-gray-400 border-t-transparent'
  }

  return (
    <motion.div
      className={`${sizeStyles[size]} ${colorStyles[color]} rounded-full animate-spin ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </motion.div>
  )
}

const LoadingOverlay = ({ isVisible, children, message = 'Loading...' }) => {
  if (!isVisible) return <>{children}</>

  return (
    <div className="relative">
      {children}
      <div className="absolute inset-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm flex items-center justify-center z-10">
        <div className="flex flex-col items-center gap-4 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
          <LoadingSpinner size="lg" />
          <p className="text-gray-600 dark:text-gray-400">{message}</p>
        </div>
      </div>
    </div>
  )
}

const Skeleton = ({ className = '', variant = 'text', width, height, count = 1 }) => {
  const baseStyles = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded'

  const variants = {
    text: 'h-4',
    title: 'h-6 w-3/4',
    card: 'w-full h-48',
    avatar: 'w-12 h-12 rounded-full',
    button: 'h-10 w-24 rounded-lg',
    circle: 'rounded-full'
  }

  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`${baseStyles} ${variants[variant]}`}
          style={{ width, height }}
        />
      ))}
    </div>
  )
}

export { LoadingSpinner, LoadingOverlay, Skeleton }