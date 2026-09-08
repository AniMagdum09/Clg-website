import { forwardRef } from 'react'

const Card = forwardRef(
  (
    {
      children,
      className = '',
      variant = 'default',
      hover = false,
      padding = 'md',
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-card hover:shadow-card-hover',
      outlined: 'bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700',
      elevated: 'bg-white dark:bg-gray-900 border-none shadow-lg hover:shadow-xl',
      glass: 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border border-white/20 dark:border-gray-800/50',
      gradient: 'gradient-border bg-white dark:bg-gray-900'
    }

    const paddingStyles = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10'
    }

    const hoverStyles = hover
      ? 'cursor-pointer transform transition-all duration-300 hover:-translate-y-1'
      : ''

    return (
      <div
        ref={ref}
        className={`${variantStyles[variant]} ${paddingStyles[padding]} ${hoverStyles} rounded-xl overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export const CardHeader = forwardRef(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={`mb-4 ${className}`} {...props}>
      {children}
    </div>
  )
)
CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef(
  ({ children, className = '', ...props }, ref) => (
    <h3 ref={ref} className={`font-display font-bold text-xl text-gray-900 dark:text-white ${className}`} {...props}>
      {children}
    </h3>
  )
)
CardTitle.displayName = 'CardTitle'

export const CardDescription = forwardRef(
  ({ children, className = '', ...props }, ref) => (
    <p ref={ref} className={`mt-1 text-gray-600 dark:text-gray-400 ${className}`} {...props}>
      {children}
    </p>
  )
)
CardDescription.displayName = 'CardDescription'

export const CardContent = forwardRef(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
)
CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={`mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 ${className}`} {...props}>
      {children}
    </div>
  )
)
CardFooter.displayName = 'CardFooter'

export { Card }