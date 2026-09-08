import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Tabs = ({ tabs, defaultTab, className = '', variant = 'line', onChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)
  const indicatorRef = useRef(null)
  const tabsRef = useRef(null)

  useEffect(() => {
    updateIndicator()
  }, [activeTab, tabs])

  const updateIndicator = () => {
    if (!indicatorRef.current || !tabsRef.current) return
    const activeButton = tabsRef.current.querySelector(`[data-tab="${activeTab}"]`)
    if (activeButton && variant === 'line') {
      const { offsetLeft, offsetWidth } = activeButton
      indicatorRef.current.style.transform = `translateX(${offsetLeft}px)`
      indicatorRef.current.style.width = `${offsetWidth}px`
    }
  }

  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
    onChange?.(tabId)
  }

  return (
    <div className={className}>
      <div
        ref={tabsRef}
        className="flex gap-1 overflow-x-auto scrollbar-hide pb-1"
        role="tablist"
        aria-label="Tabs"
      >
        {variant === 'line' && (
          <motion.div
            ref={indicatorRef}
            className="absolute bottom-0 h-0.5 bg-primary-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: 0, transform: 'translateX(0)' }}
          />
        )}
        {tabs.map((tab) => (
          <button
            key={tab.id}
            data-tab={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => handleTabClick(tab.id)}
            className={`
              relative flex-shrink-0 px-4 py-3 font-medium text-sm transition-all duration-200
              whitespace-nowrap rounded-t-lg
              ${variant === 'pills'
                ? 'rounded-lg'
                : 'rounded-t-lg'}
              ${activeTab === tab.id
                ? variant === 'pills'
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-primary-600 dark:text-primary-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}
            `}
          >
            {tab.icon && <span className="inline-flex items-center gap-2">{tab.icon}</span>}
            {tab.label}
            {tab.badge && (
              <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {tabs.map((tab) => (
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={activeTab === tab.id ? 'block' : 'hidden'}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
          >
            {tab.content}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export { Tabs }