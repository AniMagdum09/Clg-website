import { motion } from 'framer-motion'
import { FACILITIES } from '@data/facilities'
import { Card } from '@components/ui'

const facilityIcons = {
  'tree-pine': <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  home: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12" /></svg>,
  'book-open': <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>,
  'flask-conical': <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14.067V16a1 1 0 01-1 1h-1a1 1 0 01-1-1v-4.313a4 4 0 01.82-2.126 12.06 12.06 0 00.532-1.55 2 2 0 00-1.106-1.106 13.56 13.56 0 01-1.55.53 4 4 0 01-2.126-.82l-2.104 2.104a10.07 10.07 0 01.616 4.786 4 4 0 002.979 3.524M7 12h10" /></svg>,
  trophy: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  wifi: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  users: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  'utensils-crossed': <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  'heart-pulse': <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.731 5.61a10 10 0 01-3.429 8.193 3 3 0 01-4.243 0 3 3 0 01-.353-4.54 3 3 0 014.437-4.242 3 3 0 013.13.955M4 13a2 2 0 012-2h1a2 2 0 002-2V7a2 2 0 014 0v2a2 2 0 002 2h1a2 2 0 012 2v6a1 1 0 01-1 1H7a1 1 0 01-1-1v-2.757M4 13v6a1 1 0 001 1h10" /></svg>,
  bus: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.827 12.163a4 4 0 010 3.674M14 11V9a2 2 0 114 0v2m-4 0h4m-4 0l4.59-4.59M11 16.94V19a2 2 0 002 2h2a2 2 0 002-2v-2.06M7 9a2 2 0 100-4H2v10h10v-4" /></svg>
}

export const FacilitiesGrid = () => {
  return (
    <section className="section bg-white dark:bg-gray-950" aria-labelledby="facilities-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="section-subtitle">Campus Facilities</span>
          <h2 id="facilities-title" className="section-title mt-2">World-Class Infrastructure</h2>
          <p className="section-description">
            Our 22-acre green campus provides state-of-the-art facilities for academic excellence,
            research, sports, and student well-being.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FACILITIES.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="outlined" hover padding="lg" className="h-full">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 text-primary-600 dark:text-primary-400">
                  {facilityIcons[facility.icon] || facilityIcons['tree-pine']}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{facility.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{facility.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {facility.features.slice(0, 4).map((feature) => (
                    <Badge key={feature} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Card>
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
          <a href="/campus-life#facilities" className="text-primary-600 dark:text-primary-400 hover:underline font-medium flex items-center justify-center gap-1">
            View All Facilities
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}