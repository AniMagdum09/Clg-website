import { motion } from 'framer-motion'
import { PLACEMENT_STATS, TOP_RECRUITERS } from '@data/placements'
import { Card, Badge, Button } from '@components/ui'
import { Link } from 'react-router-dom'
import { Trophy, DollarSign, Briefcase, Building2, ArrowRight, TrendingUp, Target, Award } from 'lucide-react'

const statCards = [
  { icon: Award, label: 'Placement Rate', value: PLACEMENT_STATS.overview.placementPercentage, suffix: '%', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', trend: '+3.81% YoY' },
  { icon: DollarSign, label: 'Median Package (UG)', value: PLACEMENT_STATS.overview.medianSalaryUG, suffix: ' LPA', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400', trend: '+5.69% YoY' },
  { icon: Trophy, label: 'Highest Package', value: PLACEMENT_STATS.overview.highestPackage, suffix: ' LPA', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', trend: '₹30 LPA' },
  { icon: Building2, label: 'Recruiters', value: PLACEMENT_STATS.overview.companies || 62, suffix: '+', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400', trend: '60+ Companies' },
  { icon: Briefcase, label: 'Students Placed', value: PLACEMENT_STATS.overview.totalPlaced, suffix: '', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400', trend: '358/570' },
  { icon: TrendingUp, label: 'Higher Studies', value: PLACEMENT_STATS.overview.higherStudies, suffix: '', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400', trend: '26 Students' }
]

const recruiterCategories = [
  { id: 'dream', label: 'Dream (>10 LPA)', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300', icon: Trophy },
  { id: 'super-dream', label: 'Super Dream (6-10 LPA)', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300', icon: Target },
  { id: 'core', label: 'Core (4-6 LPA)', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300', icon: Building2 }
]

export const PlacementsShowcase = () => {
  return (
    <section className="section bg-white dark:bg-gray-950" aria-labelledby="placements-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="section-subtitle">Placements</span>
          <h2 id="placements-title" className="section-title mt-2">Exceptional Career Outcomes</h2>
          <p className="section-description">
            Consistent placement record with top-tier companies across IT, Core Engineering, FinTech, and Product domains.
            Our dedicated Training & Placement Cell ensures students are industry-ready.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="outlined" hover padding="lg" className="h-full text-center">
                <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white mb-1">
                  {stat.value}<span className="text-gray-500 dark:text-gray-400">{stat.suffix}</span>
                </div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">{stat.label}</h3>
                <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
                  {stat.trend}
                </Badge>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white text-center mb-8">Top Recruiter Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recruiterCategories.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" hover padding="lg" className="h-full text-center">
                  <div className={`w-14 h-14 rounded-xl ${cat.color} flex items-center justify-center mx-auto mb-4`}>
                    <cat.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">{cat.label}</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {TOP_RECRUITERS.filter(r => r.tier.toLowerCase().includes(cat.id.replace('-', '')) || (cat.id === 'dream' && r.tier === 'Dream') || (cat.id === 'super-dream' && r.tier === 'Super Dream') || (cat.id === 'core' && r.tier === 'Core')).slice(0, 5).map((recruiter) => (
                      <Badge key={recruiter.name} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">
                        {recruiter.name}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Button variant="primary" size="lg" asChild className="mr-4">
            <Link to="/placements">View Detailed Statistics <ArrowRight className="w-5 h-5" /></Link>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link to="/placements#recruiters">See All Recruiters <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}