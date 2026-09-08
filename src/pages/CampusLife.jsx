import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { FACILITIES, DEPARTMENT_FACILITIES } from '@data/facilities'
import { CLUBS, CLUB_CATEGORIES, EVENTS } from '@data/events'
import { Card, Badge, Tabs, Carousel } from '@components/ui'
import { Link } from 'react-router-dom'
import { Home, BookOpen, Trophy, Users, Rocket, GraduationCap, Music, Dumbbell, Heart, Palette, Feather, Zap, Coffee, Wifi, Bus, HeartPulse, UtensilsCrossed, Building2, TreePine, ArrowRight, Calendar, MapPin, Clock, Tag, ChevronRight } from 'lucide-react'

const facilityIcons = {
  'tree-pine': <TreePine className="w-6 h-6" />,
  home: <Building2 className="w-6 h-6" />,
  'book-open': <BookOpen className="w-6 h-6" />,
  'flask-conical': <FlaskConical className="w-6 h-6" />,
  trophy: <Trophy className="w-6 h-6" />,
  wifi: <Wifi className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  'utensils-crossed': <UtensilsCrossed className="w-6 h-6" />,
  'heart-pulse': <HeartPulse className="w-6 h-6" />,
  bus: <Bus className="w-6 h-6" />
}

export default function CampusLife() {
  return (
    <>
      <SEO title="Campus Life" description="Explore campus life at WIT Solapur - hostels, library, sports complex, student clubs, events, canteen, medical facilities, and transportation." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="campus-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Campus Life</span>
            <h1 id="campus-title" className="section-title mt-2">Vibrant Campus Experience</h1>
            <p className="section-description">
              Our 22-acre green campus offers world-class facilities for learning, living, and growing.
              From modern hostels to advanced labs, sports complexes to cultural spaces.
            </p>
          </motion.div>

          <Tabs
            tabs={[
              { id: 'facilities', label: 'Facilities', icon: <Home className="w-4 h-4" />, content: <FacilitiesTab /> },
              { id: 'hostels', label: 'Hostels', icon: <Building2 className="w-4 h-4" />, content: <HostelsTab /> },
              { id: 'library', label: 'Library', icon: <BookOpen className="w-4 h-4" />, content: <LibraryTab /> },
              { id: 'sports', label: 'Sports', icon: <Trophy className="w-4 h-4" />, content: <SportsTab /> },
              { id: 'clubs', label: 'Student Clubs', icon: <Users className="w-4 h-4" />, content: <ClubsTab /> },
              { id: 'events', label: 'Events & Fests', icon: <Calendar className="w-4 h-4" />, content: <EventsTab /> }
            ]}
            variant="pills"
          />
        </div>
      </section>

      <section className="section bg-primary-600 dark:bg-primary-700" aria-labelledby="virtual-tour-title">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="virtual-tour-title" className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Experience Campus Virtually
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Take a 360° virtual tour of our campus facilities, labs, hostels, and sports complex.
            </p>
            <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-primary-50" asChild>
              <a href="/virtual-tour" target="_blank" rel="noopener noreferrer">
                <Video className="w-5 h-5 mr-2" />
                Start Virtual Tour
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function FacilitiesTab() {
  return (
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
              {facility.features.map((feature) => (
                <Badge key={feature} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">
                  {feature}
                </Badge>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1">
                View Details
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}

function HostelsTab() {
  const hostelFacility = FACILITIES.find(f => f.id === 'hostels')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="outlined" padding="xl" className="h-full">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Boys Hostel
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Capacity: 750 Students</p>
                <p className="text-sm text-gray-500 dark:text-gray-500">Triple sharing rooms</p>
              </div>
            </div>
            <ul className="space-y-3" role="list">
              {hostelFacility?.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Fee:</strong> ₹2,200/month (approx)</p>
              <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Deposit:</strong> ₹5,000 (Refundable)</p>
            </div>
          </div>
        </Card>

        <Card variant="outlined" padding="xl" className="h-full">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            Girls Hostel
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
              <Users className="w-6 h-6 text-pink-600 dark:text-pink-400" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Capacity: 260 Students</p>
                <p className="text-sm text-gray-500 dark:text-gray-500">Double sharing rooms with attached washroom</p>
              </div>
            </div>
            <ul className="space-y-3" role="list">
              {hostelFacility?.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Fee:</strong> ₹2,200/month (approx)</p>
              <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Deposit:</strong> ₹5,000 (Refundable)</p>
              <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Warden:</strong> 24/7 female warden & security</p>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Hostel Rules & Amenities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Wifi, title: 'Wi-Fi', desc: 'High-speed internet in all rooms' },
            { icon: UtensilsCrossed, title: 'Mess', desc: 'Hygienic vegetarian/non-veg meals' },
            { icon: HeartPulse, title: 'Medical', desc: 'First aid & doctor on call' },
            { icon: Shield, title: 'Security', desc: '24/7 security & CCTV surveillance' },
            { icon: Coffee, title: 'Common Room', desc: 'TV, indoor games, recreation' },
            { icon: Zap, title: 'Power Backup', desc: 'Generator & solar backup' },
            { icon: Bus, title: 'Transport', desc: 'College bus from hostel' },
            { icon: Calendar, title: 'Events', desc: 'Cultural & technical activities' }
          ].map((item, index) => (
            <Card key={index} variant="outlined" padding="md" className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-3 text-primary-600 dark:text-primary-400">
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="font-medium text-gray-900 dark:text-white">{item.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-500">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function LibraryTab() {
  const libraryFacility = FACILITIES.find(f => f.id === 'library')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="outlined" padding="xl">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Central Library Overview
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{libraryFacility?.description}</p>
          <ul className="space-y-3" role="list">
            {libraryFacility?.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="outlined" padding="xl">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Timings & Access
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <span className="font-medium text-gray-900 dark:text-white">Reading Hall</span>
              <span className="font-bold text-primary-600 dark:text-primary-400">24/7</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <span className="font-medium text-gray-900 dark:text-white">Issue/Return Counter</span>
              <span className="font-bold text-primary-600 dark:text-primary-400">9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <span className="font-medium text-gray-900 dark:text-white">Reference Section</span>
              <span className="font-bold text-primary-600 dark:text-primary-400">9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <span className="font-medium text-gray-900 dark:text-white">Digital Library</span>
              <span className="font-bold text-primary-600 dark:text-primary-400">24/7 (Remote Access)</span>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-2"><strong>Membership:</strong> All students, faculty & staff</p>
            <p className="text-sm text-gray-500 dark:text-gray-500"><strong>Book Limit:</strong> UG: 4 books | PG: 6 books | PhD: 8 books | Faculty: 10 books</p>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Database className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Digital Resources & Databases
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'IEEE Xplore', desc: 'Engineering & CS journals/conferences', icon: Globe },
            { name: 'SpringerLink', desc: 'Science, tech, medicine journals', icon: Globe },
            { name: 'ScienceDirect', desc: 'Elsevier journals & books', icon: Globe },
            { name: 'ASME/ASCE', desc: 'Mechanical & Civil engineering', icon: Building2 },
            { name: 'NPTEL', desc: 'IIT video lectures & courses', icon: GraduationCap },
            { name: 'DELNET', desc: 'Inter-library loan network', icon: BookOpen },
            { name: 'NDL India', desc: 'National Digital Library', icon: BookOpen },
            { name: 'E-books', desc: 'Pearson, McGraw-Hill, Wiley', icon: BookOpen },
            { name: 'Turnitin', desc: 'Plagiarism detection', icon: Shield }
          ].map((item, index) => (
            <Card key={index} variant="outlined" padding="md" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-500">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function SportsTab() {
  const sportsFacility = FACILITIES.find(f => f.id === 'sports')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <Card variant="outlined" padding="xl">
        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Sports Complex
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{sportsFacility?.description}</p>
        <div className="flex flex-wrap gap-3 mb-6">
          {sportsFacility?.features.map((feature) => (
            <Badge key={feature} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">
              {feature}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Indoor Facilities</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400" role="list">
              <li>• Badminton Courts (4)</li>
              <li>• Table Tennis (6 tables)</li>
              <li>• Chess & Carrom Room</li>
              <li>• Yoga & Meditation Hall</li>
              <li>• Gymnasium (Modern equipment)</li>
            </ul>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Outdoor Facilities</h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400" role="list">
              <li>• 8-lane Athletic Track (400m)</li>
              <li>• Football Ground</li>
              <li>• Cricket Ground with nets</li>
              <li>• Basketball Court</li>
              <li>• Volleyball Court</li>
              <li>• Kho-Kho & Kabaddi Ground</li>
            </ul>
          </div>
        </div>
      </Card>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Annual Sports Events
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { name: 'Annual Sports Meet', date: 'December', desc: '3-day inter-departmental championship with track & field, team sports' },
            { name: 'Inter-College Tournaments', date: 'Throughout Year', desc: 'University, state & national level competitions' },
            { name: 'Fitness Week', date: 'January', desc: 'Health awareness, yoga, marathon, fitness challenges' },
            { name: 'Adventure Sports', date: 'Post Monsoon', desc: 'Trekking, rappelling, camping activities' }
          ].map((event) => (
            <Card key={event.name} variant="outlined" padding="lg" className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{event.name}</h4>
                <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">{event.date}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{event.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'University Champions', detail: 'Overall sports championship 5 years in a row', icon: Trophy },
            { title: 'National Representation', detail: 'Students selected for All India Inter-University', icon: Award },
            { title: 'Khelo India', detail: 'Multiple athletes qualified for Khelo India Games', icon: Star }
          ].map((item, index) => (
            <Card key={index} variant="outlined" padding="lg" className="text-center">
              <div className="w-14 h-14 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4 text-amber-600 dark:text-amber-400">
                <item.icon className="w-7 h-7" />
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{item.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function ClubsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="mb-8">
        <Tabs
          tabs={CLUB_CATEGORIES.map(cat => ({
            id: cat.toLowerCase().replace('&', '').replace(/\s+/g, '-'),
            label: cat,
            content: (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {CLUBS.filter(c => cat === 'All' || c.category === cat).map((club) => (
                  <ClubCard key={club.id} club={club} />
                ))}
              </div>
            )
          }))}
          variant="line"
        />
      </div>
    </motion.div>
  )
}

function ClubCard({ club }) {
  const categoryColors = {
    Technical: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    Cultural: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
    Sports: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    Entrepreneurship: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    Social: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    Creative: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    Literary: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    Departmental: 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
    Professional: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
  }

  return (
    <Card variant="outlined" hover padding="lg" className="h-full">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-4 rounded-xl ${categoryColors[club.category]}`}>
          {club.icon && <club.icon className="w-6 h-6" />}
        </div>
        <Badge variant="outline" size="sm" className={categoryColors[club.category].replace('bg-', '').replace('dark:bg-', 'dark:')}>
          {club.category}
        </Badge>
      </div>
      <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-1">{club.name}</h3>
      <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-3">{club.shortName} • Est. {club.established}</p>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{club.description}</p>

      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500 mb-4">
        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {club.members} Members</span>
        <span className="flex items-center gap-1"><Award className="w-3 h-3" /> {club.achievements[0]}</span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {club.activities.slice(0, 3).map((activity) => (
          <Badge key={activity} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{activity}</Badge>
        ))}
      </div>

      <a href={`mailto:${club.contact}`} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
        Contact
        <ChevronRight className="w-3 h-3" />
      </a>
    </Card>
  )
}

function EventsTab() {
  const upcomingEvents = EVENTS.filter(e => e.status === 'upcoming')
  const pastEvents = EVENTS.filter(e => e.status === 'completed')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Tabs
        tabs={[
          {
            id: 'upcoming',
            label: 'Upcoming Events',
            icon: <Calendar className="w-4 h-4" />,
            content: (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )
          },
          {
            id: 'past',
            label: 'Past Events',
            icon: <Clock className="w-4 h-4" />,
            content: (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )
          }
        ]}
        variant="pills"
      />
    </motion.div>
  )
}

function EventCard({ event }) {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <Card variant="default" hover className="h-full flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br" style={{ background: `from-${event.type.toLowerCase().includes('cultural') ? 'pink' : event.type.toLowerCase().includes('technical') ? 'blue' : 'purple'}-500 to-${event.type.toLowerCase().includes('cultural') ? 'rose' : event.type.toLowerCase().includes('technical') ? 'indigo' : 'violet'}-600` }} />
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Badge variant="primary" className="text-xs">{event.type}</Badge>
          <Badge variant={event.status === 'upcoming' ? 'success' : 'secondary'} className="text-xs capitalize">{event.status}</Badge>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{event.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-1 line-clamp-2">{event.description}</p>
        <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-500 mb-4">
          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(event.date)}</span>
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.venue}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {event.highlights.slice(0, 3).map((highlight) => (
            <Badge key={highlight} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{highlight}</Badge>
          ))}
        </div>
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
          <a href={event.galleryLink || '#'} className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
            View Gallery
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </Card>
  )
}

