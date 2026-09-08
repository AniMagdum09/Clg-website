import { motion } from 'framer-motion'
import { COLLEGE_INFO } from '@data/constants'
import { Calendar, Megaphone, AlertCircle, FileText, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'

const newsItems = [
  { id: 1, type: 'Admission', title: 'B.Tech Admissions 2024-25 Open', description: 'CAP Round 1 registration started. Apply through MHT CET/JEE Main scores.', date: '2024-06-15', link: '/admissions', icon: Megaphone, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  { id: 2, type: 'Placement', title: 'TCS Digital Hiring Drive', description: 'Package: ₹7.5 LPA. Eligibility: 60% throughout. Register by June 20.', date: '2024-06-10', link: '/placements', icon: Briefcase, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
  { id: 3, type: 'Event', title: 'ACCELERATION 2025 Registrations Open', description: 'National Technical Fest - Hackathon, Coding, Robotics, Paper Presentation.', date: '2024-06-05', link: '/campus-life#events', icon: Calendar, color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
  { id: 4, type: 'Exam', title: 'Semester Exam Timetable Released', description: 'Even semester examination schedule available on student portal.', date: '2024-06-01', link: '#', icon: FileText, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
  { id: 5, type: 'Scholarship', title: 'Maharashtra State Scholarship Portal Open', description: 'Apply for various government scholarships. Last date: July 31, 2024.', date: '2024-05-28', link: COLLEGE_INFO.quickLinks.mahadbt, icon: AlertCircle, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400', external: true },
  { id: 6, type: 'Research', title: 'National Conference: AI and Beyond', description: 'Call for papers open. Conference dates: March 15-16, 2026.', date: '2024-05-20', link: '/research#conferences', icon: FileText, color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' }
]

const NewsCard = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="flex-shrink-0 w-80 md:w-96 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 hover:shadow-lg transition-shadow"
  >
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>
        <item.icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="primary" size="sm">{item.type}</Badge>
          <span className="text-xs text-gray-500 dark:text-gray-500">{format(new Date(item.date), 'MMM d, yyyy')}</span>
        </div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">{item.description}</p>
        <a
          href={item.link}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline mt-2"
        >
          Read More
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  </motion.div>
)

export const NewsTicker = () => {
  return (
    <section className="section bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800" aria-labelledby="news-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <span className="section-subtitle">Latest Updates</span>
            <h2 id="news-title" className="section-title mt-1">News & Announcements</h2>
          </div>
          <a href="/news" className="text-primary-600 dark:text-primary-400 hover:underline font-medium flex items-center gap-1">
            View All News
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {newsItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { Badge } from '@components/ui'
import { Briefcase } from 'lucide-react'