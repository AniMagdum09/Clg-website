import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { PHD_CENTERS } from '@data/constants'
import { Card, Badge, Tabs, Accordion } from '@components/ui'
import { Link } from 'react-router-dom'
import { FlaskConical, BookOpen, Award, Users, Lightbulb, Target, Globe, FileText, ChevronRight, ArrowRight, Star, DollarSign, Building2, GraduationCap, Cpu, Database, Wifi, Cog, LineChart, Calendar, CheckCircle, Rocket, Shield, Zap } from 'lucide-react'

const publications = [
  { year: '2023-24', international: 127, national: 45, conferences: 38, books: 12, patents: 8 },
  { year: '2022-23', international: 112, national: 41, conferences: 35, books: 10, patents: 6 },
  { year: '2021-22', international: 98, national: 38, conferences: 32, books: 8, patents: 5 },
  { year: '2020-21', international: 85, national: 35, conferences: 28, books: 7, patents: 4 },
  { year: '2019-20', international: 72, national: 30, conferences: 25, books: 5, patents: 3 }
]

const fundedProjects = [
  { title: 'AI-based Structural Health Monitoring', pi: 'Dr. P.V. Joshi (Civil)', agency: 'DST-SERB', amount: '₹42 Lakhs', duration: '2022-2025', status: 'Ongoing' },
  { title: '5G-enabled IoT for Smart Agriculture', pi: 'Dr. A.P. Kulkarni (E&TC)', agency: 'MeitY', amount: '₹65 Lakhs', duration: '2023-2026', status: 'Ongoing' },
  { title: 'ML-based Predictive Maintenance', pi: 'Dr. V.S. Patil (CSE)', agency: 'AICTE-RPS', amount: '₹28 Lakhs', duration: '2021-2024', status: 'Completed' },
  { title: 'Green Concrete with Industrial Waste', pi: 'Dr. A.S. Deshmukh (Civil)', agency: 'DST', amount: '₹35 Lakhs', duration: '2022-2025', status: 'Ongoing' },
  { title: 'Robotics for Hazardous Environments', pi: 'Dr. S.N. Patil (Mech Auto)', agency: 'DRDO', amount: '₹55 Lakhs', duration: '2023-2026', status: 'Ongoing' },
  { title: 'Low-power VLSI for Edge AI', pi: 'Dr. M.R. Joshi (ECE)', agency: 'MeitY', amount: '₹48 Lakhs', duration: '2022-2025', status: 'Ongoing' }
]

const collaborations = [
  { name: 'Infosys', type: 'Industry', logo: '/images/logos/infosys.svg', details: 'Campus Connect, Faculty Development, Student Projects', since: '2015' },
  { name: 'Red Hat Academy', type: 'Industry', logo: '/images/logos/redhat.svg', details: 'Open Source Training, Certification Programs', since: '2018' },
  { name: 'Eywa Solutions', type: 'Industry', logo: '/images/logos/eywa.svg', details: 'AI/ML Research, Internships, Placements', since: '2020' },
  { name: 'Earth Analytics', type: 'Industry', logo: '/images/logos/earth.svg', details: 'Geospatial Data Science, Research Collab', since: '2021' },
  { name: 'IIT Bombay', type: 'Academic', logo: '/images/logos/iitb.svg', details: 'NPTEL Local Chapter, Joint Research', since: '2010' },
  { name: 'COEP Pune', type: 'Academic', logo: '/images/logos/coep.svg', details: 'Faculty Exchange, Joint Conferences', since: '2016' },
  { name: 'VNIT Nagpur', type: 'Academic', logo: '/images/logos/vnit.svg', details: 'Research Collaboration, PhD Co-supervision', since: '2018' },
  { name: 'Tata Motors', type: 'Industry', logo: '/images/logos/tata-motors.svg', details: 'Sponsored Projects, Internships, Placements', since: '2012' }
]

const conferences = [
  { name: 'AI and Beyond 2026', date: 'March 15-16, 2026', type: 'National Conference', dept: 'CSE', topics: ['Generative AI', 'MLOps', 'Computer Vision', 'NLP', 'AI Ethics'], status: 'Upcoming' },
  { name: 'ICETE 2025', date: 'October 2025', type: 'International Conference', dept: 'E&TC', topics: ['5G/6G', 'IoT', 'Signal Processing', 'VLSI'], status: 'Upcoming' },
  { name: 'NCSCE 2024', date: 'September 2024', type: 'National Conference', dept: 'Civil', topics: ['Sustainable Construction', 'Smart Materials', 'Earthquake Engineering'], status: 'Completed' },
  { name: 'ICMED 2024', date: 'August 2024', type: 'International Conference', dept: 'Mech Auto', topics: ['Robotics', 'Automation', 'Additive Manufacturing', 'Industry 4.0'], status: 'Completed' }
]

const innovationStats = {
  startupsIncubated: 12,
  patentsFiled: 24,
  patentsGranted: 8,
  hackathonsWon: 15,
  fundingRaised: '₹2.5 Cr',
  edCellMembers: 150
}

export default function Research() {
  return (
    <>
      <SEO title="Research & Innovation" description="WIT Solapur research centers, Ph.D. programs, publications, funded projects, industry collaborations, conferences, and entrepreneurship development cell." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="research-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Research & Innovation</span>
            <h1 id="research-title" className="section-title mt-2">Advancing Knowledge Through Research</h1>
            <p className="section-description">
              Four recognized Ph.D. research centers, 300+ publications annually, industry-sponsored projects,
              and a thriving entrepreneurship ecosystem driving innovation.
            </p>
          </motion.div>

          <Tabs
            tabs={[
              { id: 'phd-centers', label: 'Ph.D. Centers', icon: <FlaskConical className="w-4 h-4" />, content: <PhDCentersTab /> },
              { id: 'publications', label: 'Publications', icon: <BookOpen className="w-4 h-4" />, content: <PublicationsTab /> },
              { id: 'projects', label: 'Funded Projects', icon: <DollarSign className="w-4 h-4" />, content: <ProjectsTab /> },
              { id: 'collaborations', label: 'Collaborations', icon: <Globe className="w-4 h-4" />, content: <CollaborationsTab /> },
              { id: 'conferences', label: 'Conferences', icon: <Award className="w-4 h-4" />, content: <ConferencesTab /> },
              { id: 'innovation', label: 'Innovation & ED Cell', icon: <Lightbulb className="w-4 h-4" />, content: <InnovationTab /> }
            ]}
            variant="pills"
          />
        </div>
      </section>

      <section className="section bg-primary-600 dark:bg-primary-700" aria-labelledby="research-cta-title">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="research-cta-title" className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Interested in Research Collaboration?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Partner with our research centers for joint projects, sponsored research, or technology transfer.
            </p>
            <Button variant="secondary" size="lg" asChild className="bg-white text-primary-600 hover:bg-primary-50">
              <Link to="/contact">Contact Dean R&D</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function PhDCentersTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {PHD_CENTERS.map((center, index) => (
        <motion.div key={center.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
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
                <p className="text-xs text-gray-500 dark:text-gray-500">Supervisors</p>
                <p className="font-bold text-gray-900 dark:text-white">{center.supervisors}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500">Scholars</p>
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
                View Supervisors & Scholars
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function PublicationsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'International Journals', value: '127', icon: Globe, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
          { label: 'National Journals', value: '45', icon: BookOpen, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30' },
          { label: 'Conferences', value: '38', icon: Users, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30' },
          { label: 'Books/Chapters', value: '12', icon: FileText, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30' },
          { label: 'Patents Filed', value: '8', icon: Award, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30' }
        ].map((item, index) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
            <Card variant="outlined" padding="lg" className="text-center h-full">
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-3`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-1">{item.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-500">{item.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <LineChart className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          5-Year Publication Trend
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Year</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">International</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">National</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Conferences</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Books/Chapters</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Patents</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Total</th>
              </tr>
            </thead>
            <tbody>
              {publications.map((pub) => (
                <tr key={pub.year} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 font-semibold text-gray-900 dark:text-white">{pub.year}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{pub.international}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{pub.national}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{pub.conferences}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{pub.books}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{pub.patents}</td>
                  <td className="py-3 font-bold text-primary-600 dark:text-primary-400">{pub.international + pub.national + pub.conferences + pub.books}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Card variant="outlined" padding="lg">
        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Research Focus Areas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { area: 'Artificial Intelligence & ML', dept: 'CSE', icon: Cpu },
            { area: 'Data Science & Big Data', dept: 'CSE/IT', icon: Database },
            { area: '5G/6G Communications', dept: 'E&TC', icon: Wifi },
            { area: 'VLSI & Embedded Systems', dept: 'ECE/E&TC', icon: Cpu },
            { area: 'Structural Health Monitoring', dept: 'Civil', icon: Building2 },
            { area: 'Robotics & Automation', dept: 'Mech Auto', icon: Cog },
            { area: 'Renewable Energy Systems', dept: 'Mechanical', icon: Zap },
            { area: 'Cybersecurity & Blockchain', dept: 'CSE/IT', icon: Shield }
          ].map((item, index) => (
            <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-3">
                <item.icon className="w-5 h-5" />
              </div>
              <h4 className="font-medium text-gray-900 dark:text-white">{item.area}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-500">Department: {item.dept}</p>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}

function ProjectsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <Accordion
        items={fundedProjects.map((project, index) => ({
          id: `project-${index}`,
          title: project.title,
          defaultOpen: index === 0,
          content: (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Principal Investigator</p>
                <p className="font-medium text-gray-900 dark:text-white">{project.pi}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Funding Agency</p>
                <p className="font-medium text-gray-900 dark:text-white">{project.agency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Sanctioned Amount</p>
                <p className="font-bold text-primary-600 dark:text-primary-400">{project.amount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Duration</p>
                <p className="font-medium text-gray-900 dark:text-white">{project.duration}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">Status</p>
                <Badge variant={project.status === 'Ongoing' ? 'success' : 'primary'}>{project.status}</Badge>
              </div>
            </div>
          )
        }))}
        variant="bordered"
      />
    </motion.div>
  )
}

function CollaborationsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {collaborations.map((collab, index) => (
        <motion.div key={collab.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
          <Card variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                {collab.logo ? (
                  <img src={collab.logo} alt={collab.name} className="w-12 h-12 object-contain" />
                ) : (
                  <Building2 className="w-8 h-8 text-gray-400" />
                )}
              </div>
              <Badge variant={collab.type === 'Industry' ? 'primary' : 'secondary'} size="sm">{collab.type}</Badge>
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{collab.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">Partner since {collab.since}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{collab.details}</p>
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <a href="#" className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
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

function ConferencesTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      {conferences.map((conf, index) => (
        <motion.div key={conf.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
          <Card variant="outlined" hover padding="lg" className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="primary">{conf.type}</Badge>
                <Badge variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{conf.dept}</Badge>
                <Badge variant={conf.status === 'Upcoming' ? 'success' : 'secondary'} size="sm">{conf.status}</Badge>
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">{conf.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {conf.date}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {conf.topics.map((topic) => (
                <Badge key={topic} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{topic}</Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function InnovationTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { icon: Rocket, label: 'Startups Incubated', value: innovationStats.startupsIncubated, color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
          { icon: Award, label: 'Patents Filed', value: innovationStats.patentsFiled, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
          { icon: Star, label: 'Patents Granted', value: innovationStats.patentsGranted, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' },
          { icon: Zap, label: 'Hackathons Won', value: innovationStats.hackathonsWon, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
          { icon: DollarSign, label: 'Funding Raised', value: innovationStats.fundingRaised, color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' },
          { icon: Users, label: 'ED Cell Members', value: innovationStats.edCellMembers, color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' }
        ].map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
            <Card variant="outlined" padding="lg" className="text-center h-full">
              <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div className="font-display font-bold text-3xl text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-500">{stat.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="outlined" padding="xl">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Rocket className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Entrepreneurship Development Cell
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The ED Cell at WIT Solapur fosters entrepreneurial mindset through comprehensive support:
            ideation workshops, mentorship from industry experts, seed funding, incubation space, and legal/compliance guidance.
          </p>
          <div className="space-y-3">
            {[
              'Startup Bootcamps & Ideation Workshops',
              'Mentor Sessions with Successful Entrepreneurs',
              'Pitch Competitions with Cash Prizes',
              'Incubation Space with Infrastructure Support',
              'Seed Funding up to ₹10 Lakhs',
              'Legal, IP & Compliance Guidance',
              'Industry Visits & Networking Events',
              'Annual E-Summit with Investors'
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="outlined" padding="xl">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Notable Student Startups
          </h3>
          <div className="space-y-4">
            {[
              { name: 'TechStart AI', founder: 'Anjali Gupta (CSE 2021)', domain: 'AI-powered EdTech', funding: '₹5 Cr valuation', status: 'Scaling' },
              { name: 'AgriSense IoT', founder: 'Rahul Patil (E&TC 2022)', domain: 'Smart Agriculture IoT', funding: '₹50 Lakhs grant', status: 'Pilot Stage' },
              { name: 'MediConnect', founder: 'Priya Sharma (IT 2020)', domain: 'Healthcare Platform', funding: '₹25 Lakhs seed', status: 'Revenue Generating' },
              { name: 'GreenBuild Materials', founder: 'Amit Joshi (Civil 2023)', domain: 'Sustainable Construction', funding: '₹15 Lakhs grant', status: 'Incubated' }
            ].map((startup, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{startup.name}</h4>
                  <Badge variant={startup.status === 'Scaling' || startup.status === 'Revenue Generating' ? 'success' : 'primary'} size="sm">{startup.status}</Badge>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Founder:</strong> {startup.founder}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Domain:</strong> {startup.domain} • <strong>Funding:</strong> {startup.funding}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  )
}

