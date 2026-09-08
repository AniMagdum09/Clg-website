import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@components/ui'
import { ArrowRight, Download, Video, Mail } from 'lucide-react'

export const CTASection = () => {
  return (
    <section className="section relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-900" />
      <div className="absolute inset-0 bg-[url('/images/hero/pattern.svg')] bg-center bg-cover opacity-10" />
      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 id="cta-title" className="font-display font-bold text-fluid-3xl md:text-fluid-4xl text-white mb-6">
            Ready to Shape Your Future?
          </h2>
          <p className="text-primary-100 text-fluid-lg md:text-fluid-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 5000+ successful alumni. Experience world-class education, vibrant campus life,
            and exceptional career opportunities at WIT Solapur.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" variant="secondary" className="bg-white text-primary-600 hover:bg-primary-50" asChild>
              <Link to="/admissions">
                <Download className="w-5 h-5 mr-2" />
                Apply Now
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="text-white border-white hover:bg-white/10" asChild>
              <Link to="/campus-life#virtual-tour">
                <Video className="w-5 h-5 mr-2" />
                Virtual Tour
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="text-white border-white hover:bg-white/10" asChild>
              <Link to="/contact">
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="font-display font-bold text-3xl text-white mb-1">40+</div>
              <div className="text-primary-200">Years of Excellence</div>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="font-display font-bold text-3xl text-white mb-1">65%+</div>
              <div className="text-primary-200">Placement Rate</div>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="font-display font-bold text-3xl text-white mb-1">30 LPA</div>
              <div className="text-primary-200">Highest Package</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

