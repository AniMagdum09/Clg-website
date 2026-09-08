import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EVENTS } from '@data/events'
import { Carousel, Button, Tabs, Badge } from '@components/ui'
import { Calendar, MapPin, Clock, ArrowRight, Tag } from 'lucide-react'
import { format } from 'date-fns'

const formatDate = (dateStr) => {
  return format(new Date(dateStr), 'MMM d, yyyy')
}

const EventCard = ({ event }) => (
  <Link
    to={event.galleryLink || '#'}
    className="block group h-full"
    onClick={(e) => {
      if (event.registrationLink && event.registrationLink !== '#') {
        e.preventDefault()
        window.open(event.registrationLink, '_blank')
      }
    }}
  >
    <Card variant="default" hover className="h-full flex flex-col overflow-hidden group">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br" style={{ background: `from-${event.type.toLowerCase().includes('cultural') ? 'pink' : event.type.toLowerCase().includes('technical') ? 'blue' : 'purple'}-500 to-${event.type.toLowerCase().includes('cultural') ? 'rose' : event.type.toLowerCase().includes('technical') ? 'indigo' : 'violet'}-600` }} />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <span className="text-white text-6xl font-display font-bold opacity-50">
            {event.title.charAt(0)}
          </span>
        </div>
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Badge variant="primary" className="text-xs">{event.type}</Badge>
          <Badge variant={event.status === 'upcoming' ? 'success' : 'secondary'} className="text-xs capitalize">{event.status}</Badge>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 text-white text-sm">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(event.date)}</span>
            {event.endDate !== event.date && <span className="flex items-center gap-1">– {formatDate(event.endDate)}</span>}
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{event.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-1 line-clamp-2">{event.description}</p>
        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-500 mb-4">
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.venue}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {event.highlights.slice(0, 3).map((highlight) => (
            <Badge key={highlight} variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">{highlight}</Badge>
          ))}
          {event.highlights.length > 3 && (
            <Badge variant="outline" size="sm" className="bg-gray-50 dark:bg-gray-800">+{event.highlights.length - 3} more</Badge>
          )}
        </div>
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <span className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 group-hover:gap-2 transition-all">
            View Details
            <ArrowRight className="w-4 h-4" />
          </span>
          {event.registrationLink && event.registrationLink !== '#' && (
            <Button size="sm" variant="primary" className="ml-auto">Register</Button>
          )}
        </div>
      </div>
    </Card>
  )
);

export const EventsCarousel = () => {
  const upcomingEvents = EVENTS.filter(e => e.status === 'upcoming').slice(0, 6)
  const pastEvents = EVENTS.filter(e => e.status === 'completed').slice(0, 6)

  const tabs = [
    {
      id: 'upcoming',
      label: 'Upcoming',
      icon: <Calendar className="w-4 h-4" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => <EventCard key={event.id} event={event} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <Calendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No upcoming events at the moment</p>
            </div>
          )}
        </div>
      )
    },
    {
      id: 'past',
      label: 'Past Events',
      icon: <Clock className="w-4 h-4" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pastEvents.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      )
    }
  ]

  return (
    <section className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="events-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-10"
        >
          <span className="section-subtitle">Campus Events</span>
          <h2 id="events-title" className="section-title mt-2">Events & Festivals</h2>
          <p className="section-description">
            Vibrant campus life with cultural festivals, technical symposiums, sports meets, and academic conferences.
          </p>
        </motion.div>

        <Tabs tabs={tabs} variant="pills" className="w-full" />
      </div>
    </section>
  )
}

