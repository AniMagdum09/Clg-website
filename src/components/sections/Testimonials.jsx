import { motion } from 'framer-motion'
import { TESTIMONIALS } from '@data/testimonials'
import { Carousel } from '@components/ui'
import { Card, Badge } from '@components/ui'
import { Star, Quote } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => (
  <Card variant="outlined" hover padding="lg" className="h-full min-w-[340px]">
    <div className="flex items-center gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      ))}
    </div>
    <Quote className="w-8 h-8 text-primary-200 dark:text-primary-800 mb-4" aria-hidden="true" />
    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed line-clamp-4">"{testimonial.quote}"</p>
    <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
      <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-lg overflow-hidden">
        {testimonial.image ? (
          <img src={testimonial.image} alt="" className="w-full h-full object-cover" />
        ) : (
          testimonial.name.split(' ').map(n => n[0]).join('')
        )}
      </div>
      <div>
        <p className="font-medium text-gray-900 dark:text-white text-sm">{testimonial.name}</p>
        <p className="text-gray-500 dark:text-gray-500 text-xs">{testimonial.role}</p>
        <p className="text-primary-600 dark:text-primary-400 text-xs">{testimonial.currentPosition}</p>
      </div>
    </div>
    <Badge variant="primary" size="sm" className="mt-4 inline-block">{testimonial.batch} • {testimonial.department}</Badge>
  </Card>
)

export const Testimonials = () => {
  const items = TESTIMONIALS.map(t => ({
    id: t.id,
    content: <TestimonialCard testimonial={t} />
  }))

  return (
    <section className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="testimonials-title">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="section-subtitle">Testimonials</span>
          <h2 id="testimonials-title" className="section-title mt-2">What Our Community Says</h2>
          <p className="section-description">
            Hear from students, alumni, parents, and faculty about their experience at WIT Solapur.
          </p>
        </motion.div>

        <Carousel
          items={items}
          autoPlay={true}
          interval={6000}
          showArrows={true}
          showDots={true}
          renderItem={(item) => item.content}
          itemClassName="px-2"
        />
      </div>
    </section>
  )
}