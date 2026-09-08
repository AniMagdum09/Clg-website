import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { DEPARTMENTS_UG } from '@data/constants'
import { Card, Badge } from '@components/ui'
import { ArrowRight, Users, FlaskConical, Building2 } from 'lucide-react'

const departmentIcons = {
  cpu: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />,
  database: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />,
  wifi: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />,
  'building-2': <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
  cog: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
}

export const DepartmentsGrid = () => {
  return (
    <section className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="departments-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="section-subtitle">Academic Departments</span>
          <h2 id="departments-title" className="section-title mt-2">Undergraduate Engineering Programs</h2>
          <p className="section-description">
            Six comprehensive B.Tech programs designed to meet industry demands and foster innovation.
            Each department offers state-of-the-art laboratories, experienced faculty, and industry collaborations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DEPARTMENTS_UG.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={dept.website} className="block">
                <Card
                  variant="default"
                  hover
                  padding="lg"
                  className="h-full group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ background: dept.color }} />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={dept.bgColor + ' p-4 rounded-xl'}>
                        {departmentIcons[dept.icon] || departmentIcons.cpu}
                      </div>
                      <Badge variant="primary" className="text-xs">
                        Est. {dept.established}
                      </Badge>
                    </div>
                    <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{dept.name}</h3>
                    <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">{dept.shortName}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{dept.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Intake</p>
                        <p className="font-bold text-gray-900 dark:text-white">{dept.intake}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">Faculty</p>
                        <p className="font-bold text-gray-900 dark:text-white">{dept.faculty}</p>
                      </div>
                    </div>

                    {dept.specializations.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">Specializations</p>
                        <div className="flex flex-wrap gap-1.5">
                          {dept.specializations.map((spec) => (
                            <Badge key={spec} variant="accent" size="sm">{spec}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800 group-hover:border-primary-300 dark:group-hover:border-primary-700 transition-colors">
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:underline">Explore Department</span>
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-primary-600 dark:text-primary-400"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button variant="secondary" size="lg" asChild>
            <Link to="/academics">View All Programs <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

