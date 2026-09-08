import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const Accordion = ({ items, allowMultiple = false, className = '', variant = 'default' }) => {
  const [openItems, setOpenItems] = useState(
    allowMultiple
      ? items.filter(i => i.defaultOpen).map(i => i.id)
      : items.find(i => i.defaultOpen)?.id || null
  )

  const toggleItem = (id) => {
    if (allowMultiple) {
      setOpenItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
    } else {
      setOpenItems(prev => prev === id ? null : id)
    }
  }

  const isOpen = (id) => allowMultiple ? openItems.includes(id) : openItems === id

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={isOpen(item.id)}
          onToggle={() => toggleItem(item.id)}
          variant={variant}
        />
      ))}
    </div>
  )
}

const AccordionItem = ({ item, isOpen, onToggle, variant }) => {
  const variantStyles = {
    default: 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden',
    bordered: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg',
    minimal: 'bg-transparent border-none'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={variantStyles[variant]}
    >
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset transition-colors"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
      >
        <span className="font-medium text-gray-900 dark:text-white flex-1 pr-4">
          {item.title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-400 flex-shrink-0"
          aria-hidden="true"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <motion.div
        id={`accordion-content-${item.id}`}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
        role="region"
        aria-labelledby={`accordion-header-${item.id}`}
      >
        <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
          {item.content}
        </div>
      </motion.div>
    </motion.div>
  )
}

export { Accordion }