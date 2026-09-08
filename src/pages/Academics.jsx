import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { COLLEGE_INFO, DEPARTMENTS_UG, DEPARTMENTS_PG, PHD_CENTERS, SPECIALIZATIONS, FACULTY_BY_DEPARTMENT } from '@data/constants'
import { Card, Badge, Tabs, Accordion } from '@components/ui'
import { Link } from 'react-router-dom'
import { BookOpen, GraduationCap, FlaskConical, Users, Cpu, Database, Wifi, Building2, Cog, ArrowRight, Award, Target, Star, ChevronRight, Download } from 'lucide-react'

const departmentIcons = {
  cse: <Cpu className="w-7 h-7" />,
  it: <Database className="w-7 h-7" />,
  entc: <Wifi className="w-7 h-7" />,
  ece: <Cpu className="w-7 h-7" />,
  civil: <Building2 className="w-7 h-7" />,
  'mech-auto': <Cog className="w-7 h-7" />
}

const deptColors = {
  cse: 'from-blue-500 to-blue-700',
  it: 'from-green-500 to-green-700',
  entc: 'from-purple-500 to-purple-700',
  ece: 'from-orange-500 to-orange-700',
  civil: 'from-amber-500 to-amber-700',
  'mech-auto': 'from-red-500 to-red-700'
}

export default function Academics() {
  return (
    <>
      <SEO title="Academics" description="Explore B.Tech, M.Tech, and Ph.D. programs at WIT Solapur. Six UG departments, four PG programs, four Ph.D. research centers, and specializations in AI/ML and Data Science." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="academics-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="section-subtitle">Academic Programs</span>
            <h1 id="academics-title" className="section-title mt-2">Comprehensive Engineering Education</h1>
            <p className="section-description">
              From undergraduate to doctoral studies, our programs are designed to create industry-ready engineers
              and researchers equipped for the challenges of tomorrow.
            </p>
          </motion.div>

          <Tabs
            tabs={[
              { id: 'btech', label: 'B.Tech Programs', icon: <GraduationCap className="w-4 h-4" />, content: <BTechPrograms /> },
              { id: 'mtech', label: 'M.Tech Programs', icon: <BookOpen className="w-4 h-4" />, content: <MTechPrograms /> },
              { id: 'phd', label: 'Ph.D. Programs', icon: <FlaskConical className="w-4 h-4" />, content: <PhDPrograms /> },
              { id: 'specializations', label: 'Specializations', icon: <Star className="w-4 h-4" />, content: <Specializations /> },
              { id: 'faculty', label: 'Faculty Directory', icon: <Users className="w-4 h-4" />, content: <FacultyDirectory /> }
            ]}
            variant="pills"
          />
        </div>
      </section>

      <section className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="calendar-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Academic Calendar</span>
            <h2 id="calendar-title" className="section-title mt-2">Important Dates & Schedule</h2>
          </motion.div>

          <Accordion
            items={[
              {
                id: 'odd-sem',
                title: 'Odd Semester (July - December)',
                defaultOpen: true,
                content: (
                  <ul className="space-y-3" role="list">
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Commencement of Classes</span><span className="font-medium">July 15</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>First Mid-Semester Exam</span><span className="font-medium">September 15-20</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Second Mid-Semester Exam</span><span className="font-medium">November 10-15</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>End of Classes</span><span className="font-medium">November 30</span></li>
                    <li className="flex items-center justify-between py-3"><span>University Examinations</span><span className="font-medium">December 1-20</span></li>
                  </ul>
                )
              },
              {
                id: 'even-sem',
                title: 'Even Semester (January - June)',
                content: (
                  <ul className="space-y-3" role="list">
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Commencement of Classes</span><span className="font-medium">January 15</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>First Mid-Semester Exam</span><span className="font-medium">March 15-20</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Second Mid-Semester Exam</span><span className="font-medium">May 10-15</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>End of Classes</span><span className="font-medium">May 31</span></li>
                    <li className="flex items-center justify-between py-3"><span>University Examinations</span><span className="font-medium">June 1-20</span></li>
                  </ul>
                )
              },
              {
                id: 'holidays',
                title: 'Major Holidays & Breaks',
                content: (
                  <ul className="space-y-3" role="list">
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Ganesh Chaturthi Break</span><span className="font-medium">10 days in Sep</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Diwali Vacation</span><span className="font-medium">10 days in Oct/Nov</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Winter Break</span><span className="font-medium">Dec 25 - Jan 5</span></li>
                    <li className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800"><span>Summer Vacation</span><span className="font-medium">June 21 - July 14</span></li>
                    <li className="flex items-center justify-between py-3"><span>National Holidays</span><span className="font-medium">As per Govt. Calendar</span></li>
                  </ul>
                )
              }
            ]}
            variant="bordered"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <Button variant="secondary" size="lg" asChild>
              <Link to="/assets/academic-calendar-2024-25.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="w-5 h-5 mr-2" />
                Download Full Calendar (PDF)
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function BTechPrograms() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {DEPARTMENTS_UG.map((dept) => (
        <motion.div key={dept.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Link to={dept.website} className="block">
            <Card variant="default" hover padding="lg" className="h-full group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ background: deptColors[dept.id] }} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${deptColors[dept.id]} text-white`}>
                    {departmentIcons[dept.id]}
                  </div>
                  <Badge variant="primary" className="text-xs">Est. {dept.established}</Badge>
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{dept.name}</h3>
                <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">{dept.shortName}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{dept.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Annual Intake</p>
                    <p className="font-bold text-gray-900 dark:text-white">{dept.intake}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Faculty Strength</p>
                    <p className="font-bold text-gray-900 dark:text-white">{dept.faculty}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Laboratories</p>
                    <p className="font-bold text-gray-900 dark:text-white">{dept.labs}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">Duration</p>
                    <p className="font-bold text-gray-900 dark:text-white">4 Years</p>
                  </div>
                </div>

                {dept.specializations.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">Specializations Available</p>
                    <div className="flex flex-wrap gap-1.5">
                      {dept.specializations.map((spec) => (
                        <Badge key={spec} variant="accent" size="sm">{spec}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800 group-hover:border-primary-300 dark:group-hover:border-primary-700 transition-colors">
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:underline">Explore Department</span>
                  <ArrowRight className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}

function MTechPrograms() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {DEPARTMENTS_PG.map((dept) => (
        <motion.div key={dept.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Card variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 text-white">
                <BookOpen className="w-7 h-7" />
              </div>
              <Badge variant="primary">M.E. Program</Badge>
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{dept.name}</h3>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">{dept.department}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{dept.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Intake</p>
                <p className="font-bold text-gray-900 dark:text-white">{dept.intake}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Duration</p>
                <p className="font-bold text-gray-900 dark:text-white">{dept.duration}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Faculty</p>
                <p className="font-bold text-gray-900 dark:text-white">{dept.faculty}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Established</p>
                <p className="font-bold text-gray-900 dark:text-white">{dept.established}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <a href={`/academics/mtech/${dept.id}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                View Details
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function PhDPrograms() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {PHD_CENTERS.map((center) => (
        <motion.div key={center.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Card variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-white">
                <FlaskConical className="w-7 h-7" />
              </div>
              <Badge variant="accent">Ph.D. Center</Badge>
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">Ph.D. in {center.name}</h3>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">{center.department}</p>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Recognized Supervisors</p>
                <p className="font-bold text-gray-900 dark:text-white">{center.supervisors}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Research Scholars</p>
                <p className="font-bold text-gray-900 dark:text-white">{center.scholars}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">Research Areas</p>
              <div className="flex flex-wrap gap-1.5">
                {center.areas.map((area) => (
                  <Badge key={area} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{area}</Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <a href={`/research/phd/${center.id}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                View Research Details
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function Specializations() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {SPECIALIZATIONS.map((spec) => (
        <motion.div key={spec.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Card variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                <Star className="w-7 h-7" />
              </div>
              <Badge variant="accent">{spec.type}</Badge>
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-1">{spec.name}</h3>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-4">Department: {spec.department}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{spec.description}</p>

            <div className="mb-4">
              <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">Credits Required: {spec.credits}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">Key Courses:</p>
              <div className="flex flex-wrap gap-1.5">
                {spec.courses.map((course) => (
                  <Badge key={course} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{course}</Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <a href={`/academics/specialization/${spec.id}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                View Curriculum
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function FacultyDirectory() {
  const departments = Object.keys(FACULTY_BY_DEPARTMENT)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Tabs
        tabs={departments.map(dept => ({
          id: dept,
          label: DEPARTMENTS_UG.find(d => d.id === dept)?.name || dept.toUpperCase(),
          content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {FACULTY_BY_DEPARTMENT[dept].map((faculty) => (
                <Card key={faculty.name} variant="outlined" padding="md" className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-lg flex-shrink-0">
                    {getInitials(faculty.name)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{faculty.name}</h4>
                    <p className="text-sm text-primary-600 dark:text-primary-400">{faculty.designation}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{faculty.qualification} • {faculty.specialization}</p>
                    <a href={`mailto:${faculty.email}`} className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block">{faculty.email}</a>
                  </div>
                </Card>
              ))}
            </div>
          )
        }))}
        variant="line"
      />
    </motion.div>
  )
}

