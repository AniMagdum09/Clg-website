import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { COLLEGE_INFO, FACULTY_LEADERSHIP, HEADS_OF_DEPARTMENTS } from '@data/constants'
import { Card, Badge, Button } from '@components/ui'
import { Link } from 'react-router-dom'
import { Award, Target, Shield, BookOpen, Users, Building2, GraduationCap, ChevronRight, MapPin, Calendar, Star } from 'lucide-react'

const visionMission = [
  {
    icon: Target,
    title: 'Vision',
    description: 'To be a globally recognized institution of excellence in technical education, research, and innovation, producing socially responsible engineers who contribute to nation-building and sustainable development.',
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
  },
  {
    icon: BookOpen,
    title: 'Mission',
    items: [
      'Impart quality technical education through innovative teaching-learning processes',
      'Foster research, innovation, and entrepreneurship culture',
      'Develop industry-ready professionals with strong ethical values',
      'Establish collaborations with industry and academia for mutual growth',
      'Contribute to societal development through technology and outreach'
    ],
    color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
  },
  {
    icon: Shield,
    title: 'Quality Policy',
    description: 'We are committed to providing quality technical education by continual improvement in teaching-learning processes, research, and infrastructure to meet stakeholder expectations and comply with applicable requirements.',
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
  }
]

const history = [
  { year: '1983', title: 'Foundation', description: 'Established by Shri Aillak Pannalal Digambar Jain Pathashala Trust, named after Seth Walchand Hirachand' },
  { year: '1985', title: 'First Batch', description: 'Civil Engineering and Electronics Engineering programs commenced with first batch of students' },
  { year: '1999', title: 'Expansion', description: 'CSE, IT, and E&TC programs added to meet growing demand for IT professionals' },
  { year: '2010', title: 'PG Programs', description: 'M.E. programs in Structural Engineering and Design Engineering started' },
  { year: '2012', title: 'More PG', description: 'M.E. in CSE and Electronics Engineering added to curriculum' },
  { year: '2018', title: 'NAAC A Grade', description: 'Accredited with A Grade by NAAC in first cycle' },
  { year: '2021', title: 'Mech Auto', description: 'Mechanical and Automation Engineering program launched' },
  { year: '2023', title: 'NAAC A+', description: 'Upgraded to NAAC A+ Grade with 3.51 CGPA in second cycle' },
  { year: '2024', title: 'NBA All UG', description: 'All undergraduate programs accredited by National Board of Accreditation' }
]

const accreditations = [
  { name: 'NAAC', grade: 'A+', cgpa: '3.51', description: 'National Assessment and Accreditation Council - Second Cycle', logo: '/images/logos/naac.svg' },
  { name: 'NBA', grade: 'Accredited', detail: 'All 6 UG Programs', description: 'National Board of Accreditation - Tier I', logo: '/images/logos/nba.svg' },
  { name: 'AICTE', grade: 'Approved', detail: 'All Programs', description: 'All India Council for Technical Education', logo: '/images/logos/aicte.svg' },
  { name: 'PAHSU', grade: 'Affiliated', detail: 'Since 2004', description: 'Punyashlok Ahilyadevi Holkar Solapur University', logo: '/images/logos/pahsu.svg' },
  { name: 'UGC', grade: 'Recognized', detail: '2(f) & 12(B)', description: 'University Grants Commission', logo: '/images/logos/ugc.svg' },
  { name: 'DTE', grade: 'Approved', detail: 'Govt. of Maharashtra', description: 'Directorate of Technical Education', logo: '/images/logos/dte.svg' }
]

export default function About() {
  return (
    <>
      <SEO title="About Us" description="Learn about WIT Solapur's history, vision, mission, accreditations, leadership, and governing body. Established in 1983, NAAC A+ Grade, NBA Accredited." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="history-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="section-subtitle">Our Journey</span>
            <h2 id="history-title" className="section-title mt-2">History & Legacy</h2>
            <p className="section-description">
              Over four decades of excellence in technical education, shaped by visionary leadership and dedicated faculty.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500" />
            {history.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-start gap-6 mb-12 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 ${index % 2 === 1 ? 'text-right pr-8' : 'pl-8'} lg:flex-[45%]`}>
                  <div className={`relative ${index % 2 === 1 ? 'text-right' : ''}`}>
                    <span className="font-display font-bold text-2xl text-primary-600 dark:text-primary-400">{item.year}</span>
                    <div className="absolute left-1/2 -translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-gray-950 z-10" />
                    <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mt-4">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
                  </div>
                </div>
                <div className="lg:flex-[10%] flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-display font-bold text-2xl">
                    {item.year.slice(-2)}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="vision-mission" className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="vision-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="section-subtitle">Our Core</span>
            <h2 id="vision-title" className="section-title mt-2">Vision, Mission & Quality Policy</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {visionMission.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" hover padding="lg" className="h-full">
                  <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-4">{item.title}</h3>
                  {item.description && (
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
                  )}
                  {item.items && (
                    <ul className="space-y-3" role="list">
                      {item.items.map((missionItem, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                          <ChevronRight className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                          <span>{missionItem}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="accreditations" className="section bg-white dark:bg-gray-950" aria-labelledby="accreditations-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Recognitions</span>
            <h2 id="accreditations-title" className="section-title mt-2">Accreditations & Affiliations</h2>
            <p className="section-description">
              Recognized by national and state bodies for academic excellence and quality standards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {accreditations.map((acc, index) => (
              <motion.div
                key={acc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" hover padding="lg" className="h-full text-center">
                  <div className="w-16 h-16 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{acc.name}</h3>
                  <Badge variant="primary" className="mb-2">{acc.grade}</Badge>
                  {acc.detail && <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">{acc.detail}</p>}
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{acc.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="leadership" className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="leadership-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Leadership</span>
            <h2 id="leadership-title" className="section-title mt-2">Principal & Deans</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {FACULTY_LEADERSHIP.map((leader, index) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" hover padding="lg" className="h-full text-center">
                  <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400 overflow-hidden">
                    {leader.photo ? (
                      <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover" />
                    ) : (
                      <GraduationCap className="w-10 h-10" />
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">{leader.name}</h3>
                  <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-1">{leader.designation}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs mb-3">{leader.qualification}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{leader.message || leader.specialization.join(', ')}</p>
                  <div className="flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-500">
                    <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {leader.email}</span>
                    <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {leader.phone}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white text-center mb-8">Heads of Departments</h3>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {HEADS_OF_DEPARTMENTS.map((hod, index) => (
              <motion.div
                key={hod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" hover padding="lg" className="h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400 overflow-hidden">
                    {hod.photo ? (
                      <img src={hod.photo} alt={hod.name} className="w-full h-full object-cover" />
                    ) : (
                      <GraduationCap className="w-8 h-8" />
                    )}
                  </div>
                  <h4 className="font-display font-bold text-base text-gray-900 dark:text-white mb-1">{hod.name}</h4>
                  <p className="text-primary-600 dark:text-primary-400 text-xs font-medium mb-2">{hod.designation}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs mb-2">{hod.qualification} • {hod.experience}</p>
                  <div className="flex items-center justify-center gap-4 text-xs text-gray-500 dark:text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {hod.facultyCount} Faculty</span>
                    <span className="flex items-center gap-1"><FlaskConical className="w-3 h-3" /> {hod.labsCount} Labs</span>
                  </div>
                  <a href={`mailto:${hod.email}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">Contact</a>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="governing-body" className="section bg-white dark:bg-gray-950" aria-labelledby="governing-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Governance</span>
            <h2 id="governing-title" className="section-title mt-2">Governing Body & Trust</h2>
            <p className="section-description">
              WIT Solapur is managed by Shri Aillak Pannalal Digambar Jain Pathashala Trust, established in 1885.
              The Governing Body comprises eminent academicians, industry leaders, and government nominees.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <Card variant="outlined" padding="xl">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                Trust Information
              </h3>
              <dl className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <dt className="text-gray-500 dark:text-gray-500">Trust Name</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">Shri Aillak Pannalal Digambar Jain Pathashala Trust</dd>
                  <dt className="text-gray-500 dark:text-gray-500">Established</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">1885</dd>
                  <dt className="text-gray-500 dark:text-gray-500">Registration</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">Bombay Public Trust Act, 1950</dd>
                  <dt className="text-gray-500 dark:text-gray-500">Trustees</dt>
                  <dd className="font-medium text-gray-900 dark:text-white">Eminent industrialists & educationists</dd>
                </div>
              </dl>
            </Card>

            <Card variant="outlined" padding="xl">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                Governing Body Composition
              </h3>
              <ul className="space-y-3" role="list">
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> Chairman - Nominee of Trust</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> Member Secretary - Principal</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> 2 Nominees - AICTE/State Govt</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> 1 Nominee - University (PAHSU)</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> 2 Faculty Representatives</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> 2 Industry Experts</li>
                <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400"><span className="w-2 h-2 rounded-full bg-primary-500" /> 1 Educationist</li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="section bg-primary-600 dark:bg-primary-700" aria-labelledby="contact-cta-title">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="contact-cta-title" className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Want to Know More About WIT Solapur?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Visit our campus, schedule a meeting with our leadership team, or explore our virtual tour.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="secondary" size="lg" asChild className="bg-white text-primary-600 hover:bg-primary-50">
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white/10" asChild>
                <Link to="/campus-life#virtual-tour">Virtual Tour</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}