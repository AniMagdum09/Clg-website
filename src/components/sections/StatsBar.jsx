import { motion } from 'framer-motion'
import { COLLEGE_INFO } from '@data/constants'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const StatItem = ({ label, value, suffix = '', icon, delay = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center text-center"
    >
      {icon && (
        <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 text-primary-600 dark:text-primary-400">
          {icon}
        </div>
      )}
      <div className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white">
        <span className="counter" data-target={value}>{isInView ? value : 0}</span>
        <span className="text-gray-500 dark:text-gray-400">{suffix}</span>
      </div>
      <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
    </motion.div>
  )
}

export const StatsBar = () => {
  const stats = [
    { label: 'Years of Excellence', value: COLLEGE_INFO.stats.yearsOfExcellence.replace('+', ''), suffix: '+', icon: ( <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> ) },
    { label: 'Alumni Worldwide', value: COLLEGE_INFO.stats.alumni.replace('+', ''), suffix: '+', icon: ( <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> ) },
    { label: 'Recruiters', value: COLLEGE_INFO.stats.recruiters.replace('+', ''), suffix: '+', icon: ( <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> ) },
    { label: 'Campus Acres', value: COLLEGE_INFO.stats.campusAcres, suffix: '', icon: ( <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12" /></svg> ) },
    { label: 'Faculty Members', value: COLLEGE_INFO.stats.facultyStrength.replace('+', ''), suffix: '+', icon: ( <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg> ) }
  ]

  return (
    <section className="relative py-16 md:py-20 bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800" aria-label="Key Statistics">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              {...stat}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}