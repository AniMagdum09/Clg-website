import { Link } from 'react-router-dom'
import { COLLEGE_INFO, FOOTER_LINKS } from '@data/constants'
import { Facebook, Instagram, Linkedin, Youtube, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800" role="contentinfo">
      <div className="container-main">
        <div className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3" aria-label="WIT Solapur Home">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                <span className="text-white font-display font-bold text-2xl">W</span>
              </div>
              <span className="font-display font-bold text-2xl text-gray-900 dark:text-white">WIT Solapur</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              {COLLEGE_INFO.description}
            </p>
            <div className="flex items-center gap-6 pt-4">
              <a
                href={COLLEGE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={COLLEGE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={COLLEGE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={COLLEGE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={COLLEGE_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Academics</h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.academics.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Contact Us</h3>
            <address className="not-italic space-y-4 text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm leading-relaxed">{COLLEGE_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" aria-hidden="true" />
                <a href={`tel:${COLLEGE_INFO.contact.phone[0]}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  {COLLEGE_INFO.contact.phone[0]}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${COLLEGE_INFO.contact.email}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  {COLLEGE_INFO.contact.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              © {currentYear} {COLLEGE_INFO.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <Link to="/contact#rti" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">RTI</Link>
              <Link to="/contact#grievance" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Grievance</Link>
              <Link to="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms of Use</Link>
              <Link to="/sitemap" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}