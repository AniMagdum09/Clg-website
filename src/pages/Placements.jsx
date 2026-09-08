import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { PLACEMENT_STATS, TOP_RECRUITERS, RECRUITER_CATEGORIES, TRAINING_PROGRAMS, PLACEMENT_CELL, ALUMNI_STORIES, PLACEMENT_PROCESS } from '@data/placements'
import { Card, Badge, Tabs, Button, Carousel } from '@components/ui'
import { Link } from 'react-router-dom'
import { Trophy, DollarSign, Briefcase, Building2, TrendingUp, Target, Award, Users, GraduationCap, ArrowRight, ChevronRight, CheckCircle, Star, Zap, Rocket, BookOpen, Factory, Shield, LineChart, PieChart, Calendar, Cpu, Database, Wifi, Cog, CheckCircle as CheckCircleIcon } from 'lucide-react'

const sectorColors = {
  'IT Services': 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  'Product Companies': 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  'Core Engineering': 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  'FinTech/Banking': 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
  'Others': 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
}

const tierColors = {
  Dream: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  'Super Dream': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  Core: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
}

export default function Placements() {
  return (
    <>
      <SEO title="Placements" description="WIT Solapur placement statistics, top recruiters, training programs, and alumni success stories. 65%+ placement rate, ₹5.1 LPA median, ₹30 LPA highest package." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="placements-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Training & Placements</span>
            <h1 id="placements-title" className="section-title mt-2">Launching Successful Careers</h1>
            <p className="section-description">
              Our dedicated Training & Placement Cell ensures students are industry-ready with 60+ companies visiting annually.
              Consistent placement record across IT, Core Engineering, FinTech, and Product domains.
            </p>
          </motion.div>

          <Tabs
            tabs={[
              { id: 'stats', label: 'Statistics', icon: <LineChart className="w-4 h-4" />, content: <StatsTab /> },
              { id: 'recruiters', label: 'Top Recruiters', icon: <Building2 className="w-4 h-4" />, content: <RecruitersTab /> },
              { id: 'training', label: 'Training Programs', icon: <BookOpen className="w-4 h-4" />, content: <TrainingTab /> },
              { id: 'cell', label: 'Placement Cell', icon: <Users className="w-4 h-4" />, content: <CellTab /> },
              { id: 'alumni', label: 'Alumni Stories', icon: <GraduationCap className="w-4 h-4" />, content: <AlumniTab /> },
              { id: 'process', label: 'Process', icon: <Zap className="w-4 h-4" />, content: <ProcessTab /> }
            ]}
            variant="pills"
          />
        </div>
      </section>
    </>
  )
}

function StatsTab() {
  const statCards = [
    { icon: Award, label: 'Placement Rate', value: PLACEMENT_STATS.overview.placementPercentage, suffix: '%', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', trend: '+3.81% YoY', iconColor: 'text-blue-600 dark:text-blue-400' },
    { icon: DollarSign, label: 'Median Package (UG)', value: PLACEMENT_STATS.overview.medianSalaryUG, suffix: ' LPA', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400', trend: '+5.69% YoY', iconColor: 'text-green-600 dark:text-green-400' },
    { icon: Trophy, label: 'Highest Package', value: PLACEMENT_STATS.overview.highestPackage, suffix: ' LPA', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', trend: '₹30 LPA', iconColor: 'text-purple-600 dark:text-purple-400' },
    { icon: Building2, label: 'Recruiters', value: PLACEMENT_STATS.overview.companies || 62, suffix: '+', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400', trend: '60+ Companies', iconColor: 'text-orange-600 dark:text-orange-400' },
    { icon: Briefcase, label: 'Students Placed', value: PLACEMENT_STATS.overview.totalPlaced, suffix: '', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400', trend: `${PLACEMENT_STATS.overview.totalPlaced}/${PLACEMENT_STATS.overview.totalGraduated}`, iconColor: 'text-pink-600 dark:text-pink-400' },
    { icon: TrendingUp, label: 'Higher Studies', value: PLACEMENT_STATS.overview.higherStudies, suffix: '', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400', trend: '26 Students', iconColor: 'text-indigo-600 dark:text-indigo-400' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
            <Card variant="outlined" hover padding="lg" className="h-full text-center">
              <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-7 h-7 ${stat.iconColor}`} aria-hidden="true" />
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <PieChart className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Year-wise Placement Trends
          </h3>
          <div className="space-y-4">
            {PLACEMENT_STATS.yearWise.map((year) => (
              <div key={year.year} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-gray-900 dark:text-white w-24">{year.year}</span>
                  <div className="w-48 h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-600 rounded-full transition-all duration-1000" style={{ width: `${year.percentage}%` }} />
                  </div>
                  <span className="font-bold text-primary-600 dark:text-primary-400 w-16 text-right">{year.percentage}%</span>
                </div>
                <div className="text-right text-sm text-gray-500 dark:text-gray-500">
                  <p>Median: ₹{year.medianSalary} LPA</p>
                  <p>Highest: ₹{year.highestPackage} LPA</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Factory className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Branch-wise Placement (2023-24)
          </h3>
          <div className="space-y-4">
            {PLACEMENT_STATS.branchWise.map((branch) => (
              <div key={branch.branch} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900 dark:text-white">{branch.branch}</span>
                  <Badge variant="primary">{branch.percentage}% Placed</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-2 bg-white dark:bg-gray-900 rounded">
                    <p className="font-bold text-green-600 dark:text-green-400">{branch.medianSalary} LPA</p>
                    <p className="text-gray-500 dark:text-gray-500">Median</p>
                  </div>
                  <div className="text-center p-2 bg-white dark:bg-gray-900 rounded">
                    <p className="font-bold text-purple-600 dark:text-purple-400">{branch.highestPackage} LPA</p>
                    <p className="text-gray-500 dark:text-gray-500">Highest</p>
                  </div>
                  <div className="text-center p-2 bg-white dark:bg-gray-900 rounded">
                    <p className="font-bold text-blue-600 dark:text-blue-400">{branch.avgPackage} LPA</p>
                    <p className="text-gray-500 dark:text-gray-500">Average</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <PieChart className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Sector-wise Distribution
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PLACEMENT_STATS.sectorWise.map((sector) => (
            <Card key={sector.sector} variant="outlined" padding="md" className="text-center">
              <Badge variant="outline" className={`${sectorColors[sector.sector]} mb-3`}>{sector.sector}</Badge>
              <div className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-1">{sector.percentage}%</div>
              <div className="text-sm text-gray-500 dark:text-gray-500">Avg: ₹{sector.avgPackage} LPA</div>
              <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                {sector.companies.slice(0, 3).join(', ')}
                {sector.companies.length > 3 && '...'}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function RecruitersTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="flex flex-wrap gap-2 mb-8">
        {RECRUITER_CATEGORIES.map((cat) => (
          <Badge key={cat.id} variant={cat.id === 'all' ? 'primary' : 'outline'} className="cursor-pointer">
            {cat.label} ({cat.count})
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {TOP_RECRUITERS.map((recruiter) => (
          <Card key={recruiter.name} variant="outlined" hover padding="md" className="text-center h-full">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
              {recruiter.logo ? (
                <img src={recruiter.logo} alt={recruiter.name} className="w-16 h-16 object-contain" />
              ) : (
                <span className="font-bold text-gray-500 dark:text-gray-400">{recruiter.name}</span>
              )}
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{recruiter.name}</h4>
            <Badge variant="outline" size="sm" className={tierColors[recruiter.tier] || 'bg-gray-100 dark:bg-gray-800'} mb-2>
              {recruiter.tier}
            </Badge>
            <Badge variant="outline" size="sm" className={sectorColors[recruiter.sector] || 'bg-gray-100 dark:bg-gray-800'} mb-2>
              {recruiter.sector}
            </Badge>
            <div className="text-xs text-gray-500 dark:text-gray-500 mb-2">
              {recruiter.packages.map(p => `₹${p} LPA`).join(' | ')}
            </div>
            <Badge variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{recruiter.hired} Hired</Badge>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}

function TrainingTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      {TRAINING_PROGRAMS.map((program, index) => (
        <motion.div key={program.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
          <Card variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-4 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                {program.id === 'aptitude' && <BookOpen className="w-6 h-6" />}
                {program.id === 'soft-skills' && <Users className="w-6 h-6" />}
                {program.id === 'technical' && <Factory className="w-6 h-6" />}
                {program.id === 'coding' && <Zap className="w-6 h-6" />}
                {program.id === 'mock-interviews' && <Target className="w-6 h-6" />}
                {program.id === 'internships' && <Briefcase className="w-6 h-6" />}
              </div>
              <Badge variant="primary" size="sm">{program.duration}</Badge>
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">{program.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{program.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Semester</p>
                <p className="font-medium text-gray-900 dark:text-white">{program.semester}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Frequency</p>
                <p className="font-medium text-gray-900 dark:text-white">{program.frequency}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Partner</p>
                <p className="font-medium text-gray-900 dark:text-white text-sm">{program.partner}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {program.topics.map((topic) => (
                <Badge key={topic} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{topic}</Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function CellTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {PLACEMENT_CELL.map((member, index) => (
        <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
          <Card variant="outlined" hover padding="lg" className="h-full text-center">
            <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400 overflow-hidden">
              {member.photo ? (
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              ) : (
                <Users className="w-10 h-10" />
              )}
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">{member.name}</h3>
            <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-3">{member.role}</p>
            <div className="space-y-2 text-sm text-gray-500 dark:text-gray-500">
              <a href={`mailto:${member.email}`} className="flex items-center justify-center gap-1 hover:text-primary-600 dark:hover:text-primary-400">{member.email}</a>
              <span className="flex items-center justify-center gap-1">{member.phone}</span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function AlumniTab() {
  const items = ALUMNI_STORIES.map(alumni => ({
    id: alumni.id,
    content: (
      <Card variant="outlined" hover padding="lg" className="h-full min-w-[340px] text-center">
        <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400 overflow-hidden">
          {alumni.image ? (
            <img src={alumni.image} alt={alumni.name} className="w-full h-full object-cover" />
          ) : (
            <GraduationCap className="w-10 h-10" />
          )}
        </div>
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-1">{alumni.name}</h3>
        <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-1">{alumni.currentPosition} at {alumni.company}</p>
        <p className="text-gray-500 dark:text-gray-500 text-sm mb-2">{alumni.batch} • {alumni.branch} • {alumni.location}</p>
        <Badge variant="accent" className="mb-4">{alumni.package}</Badge>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 italic">"{alumni.quote}"</p>
        <a href={alumni.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center justify-center gap-1">
          <ArrowRight className="w-4 h-4" />
          LinkedIn
        </a>
      </Card>
    )
  }))

  return (
    <Carousel
      items={items}
      autoPlay={true}
      interval={7000}
      showArrows={true}
      showDots={true}
      renderItem={(item) => item.content}
      itemClassName="px-2"
    />
  )
}

function ProcessTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      {PLACEMENT_PROCESS.map((step, index) => (
        <motion.div key={step.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
          <Card variant="outlined" padding="lg" className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-display font-bold text-2xl flex-shrink-0">
              {step.step}
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-1">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
            </div>
            <div className="text-right">
              <Badge variant="outline" size="sm" className="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300">
                {step.duration}
              </Badge>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

