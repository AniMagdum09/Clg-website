import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { COLLEGE_INFO } from '@data/constants'
import { Button, Card } from '@components/ui'
import { Award, Target, Shield, BookOpen, GraduationCap, Users } from 'lucide-react'

const features = [
  { icon: Award, title: 'NAAC A+ Grade', description: 'Accredited with A+ grade by National Assessment and Accreditation Council' },
  { icon: Shield, title: 'NBA Accredited', description: 'All UG programs accredited by National Board of Accreditation' },
  { icon: Target, title: 'Vision & Mission', description: 'Committed to excellence in technical education and research' },
  { icon: BookOpen, title: 'Quality Education', description: 'Industry-aligned curriculum with hands-on learning approach' },
  { icon: GraduationCap, title: 'Experienced Faculty', description: '200+ qualified faculty with industry and research experience' },
  { icon: Users, title: 'Strong Alumni Network', description: '5000+ alumni leading in top companies globally' }
]

export const AboutPreview = () => {
  return (
    <section id="about" className="section bg-white dark:bg-gray-950" aria-labelledby="about-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="section-subtitle">About WIT Solapur</span>
          <h2 id="about-title" className="section-title mt-2">Excellence in Technical Education Since 1983</h2>
          <p className="section-description">
            Established in July 1983 by Shri Aillak Pannalal Digambar Jain Pathashala Trust, WIT Solapur has been
            a beacon of quality engineering education for over four decades. Named after the visionary industrialist
            Seth Walchand Hirachand, the institute continues his legacy of innovation and nation-building.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="outlined" hover padding="lg" className="h-full text-center">
                <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400">
                  <feature.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">NAAC A+ Accreditation</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Recognized for excellence in governance, teaching, and infrastructure</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">NBA Accredited Programs</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">All undergraduate engineering programs meet national quality standards</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">PAHSU Affiliation</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Affiliated to Punyashlok Ahilyadevi Holkar Solapur University</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button variant="secondary" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/about">Learn More About Us <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { ArrowRight } from 'lucide-react'