import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { COLLEGE_INFO, FACULTY_LEADERSHIP, HEADS_OF_DEPARTMENTS } from '@data/constants'
import { Card, Button, ContactForm } from '@components/ui'
import { MapPin, Phone, Mail, Clock, Globe, Building2, GraduationCap, Users, Shield, AlertCircle, ExternalLink, ChevronRight, FlaskConical, Briefcase, FileText, Facebook, Instagram, Linkedin, Youtube, Calendar, Cpu, Database, Wifi, Cog, BookOpen } from 'lucide-react'

const officeContacts = [
  { name: 'Principal', role: 'Dr. S. S. Khedkar', email: COLLEGE_INFO.contact.email, phone: COLLEGE_INFO.contact.phone[0], ext: '101', icon: GraduationCap },
  { name: 'Registrar', role: 'Mr. A. K. Deshmukh', email: 'registrar@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '102', icon: Building2 },
  { name: 'Dean Academics', role: 'Dr. A. V. Deshpande', email: 'dean.academics@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '103', icon: BookOpen },
  { name: 'Dean R&D', role: 'Dr. P. R. Kulkarni', email: 'dean.rd@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '104', icon: FlaskConical },
  { name: 'Dean Student Affairs', role: 'Dr. M. S. Patil', email: 'dean.student@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '105', icon: Users },
  { name: 'Dean Admissions', role: 'Dr. R. K. Sharma', email: 'dean.admissions@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '106', icon: GraduationCap },
  { name: 'Training & Placement Officer', role: 'Dr. S. V. Deshpande', email: COLLEGE_INFO.contact.placementEmail, phone: COLLEGE_INFO.contact.phone[0], ext: '205', icon: Briefcase },
  { name: 'Controller of Examinations', role: 'Dr. V. K. Patil', email: COLLEGE_INFO.contact.examEmail, phone: COLLEGE_INFO.contact.phone[0], ext: '206', icon: FileText },
  { name: 'RTI Officer', role: 'Mr. S. R. Kulkarni', email: COLLEGE_INFO.contact.rtiEmail, phone: COLLEGE_INFO.contact.phone[0], ext: '107', icon: Shield },
  { name: 'Grievance Officer', role: 'Dr. M. S. Patil', email: 'grievance@witsolapur.org', phone: COLLEGE_INFO.contact.phone[0], ext: '108', icon: AlertCircle }
]

const departmentContacts = HEADS_OF_DEPARTMENTS.map(hod => ({
  name: hod.designation.replace('Head, ', ''),
  role: hod.name,
  email: hod.email,
  phone: hod.phone,
  ext: hod.phone.split('Ext: ')[1] || '',
  icon: {
    'Computer Science & Engineering': Cpu,
    'Information Technology': Database,
    'Electronics & Telecommunication': Wifi,
    'Electronics and Computer Engineering': Cpu,
    'Civil Engineering': Building2,
    'Mechanical and Automation Engineering': Cog
  }[hod.designation.replace('Head, ', '')] || GraduationCap
}))

const directions = [
  { from: 'Solapur Railway Station', distance: '3 km', time: '10 min', route: 'Via Railway Station Road → Ashok Chowk → Walchand Hirachand Marg' },
  { from: 'Solapur Bus Stand (MSRTC)', distance: '2.5 km', time: '8 min', route: 'Via Hutatma Chowk → Ashok Chowk → Walchand Hirachand Marg' },
  { from: 'Solapur Airport', distance: '8 km', time: '20 min', route: 'Via Airport Road → Vijapur Road → Ashok Chowk' },
  { from: 'Pune (by road)', distance: '245 km', time: '4.5 hrs', route: 'Via NH-65 (Pune-Solapur Highway)' },
  { from: 'Mumbai (by road)', distance: '410 km', time: '7 hrs', route: 'Via NH-48 → NH-65' },
  { from: 'Hyderabad (by road)', distance: '310 km', time: '5.5 hrs', route: 'Via NH-65' }
]

export default function Contact() {
  return (
    <>
      <SEO title="Contact Us" description="Contact Walchand Institute of Technology, Solapur. Office contacts, department contacts, location map, directions, and enquiry form." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="contact-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Contact Us</span>
            <h1 id="contact-title" className="section-title mt-2">Get in Touch</h1>
            <p className="section-description">
              We'd love to hear from you. Whether you have questions about admissions, placements,
              research collaborations, or anything else, our team is here to help.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              <Card variant="outlined" padding="xl">
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  Send us a Message
                </h3>
                <ContactForm />
              </Card>

              <Card variant="outlined" padding="xl">
                <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  Location & Map
                </h3>
                <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.443237549872!2d75.9045!3d17.6599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0b3b3b3b3b3%3A0xb3b3b3b3b3b3b3b3!2sWalchand%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="WIT Solapur Location Map"
                  />
                </div>
                <address className="not-italic space-y-3 text-gray-600 dark:text-gray-400">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0" />
                    <span>{COLLEGE_INFO.address.full}</span>
                  </div>
                </address>
              </Card>
            </div>

            <div className="space-y-6">
              <Card variant="outlined" padding="lg">
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Call Us
                </h3>
                <div className="space-y-3">
                  {COLLEGE_INFO.contact.phone.map((phone, index) => (
                    <a key={index} href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">Office Hours: Mon-Sat 9:00 AM - 5:00 PM</p>
              </Card>

              <Card variant="outlined" padding="lg">
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Email Us
                </h3>
                <div className="space-y-2">
                  {[
                    { label: 'General Enquiries', email: COLLEGE_INFO.contact.email },
                    { label: 'Admissions', email: COLLEGE_INFO.contact.admissionsEmail },
                    { label: 'Placements', email: COLLEGE_INFO.contact.placementEmail },
                    { label: 'Examinations', email: COLLEGE_INFO.contact.examEmail },
                    { label: 'RTI', email: COLLEGE_INFO.contact.rtiEmail }
                  ].map((item) => (
                    <a key={item.label} href={`mailto:${item.email}`} className="flex items-center justify-between text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-sm">{item.email}</span>
                    </a>
                  ))}
                </div>
              </Card>

              <Card variant="outlined" padding="lg">
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Connect Online
                </h3>
                <div className="flex items-center gap-4">
                  {[
                    { icon: 'facebook', url: COLLEGE_INFO.social.facebook, label: 'Facebook', component: Facebook },
                    { icon: 'instagram', url: COLLEGE_INFO.social.instagram, label: 'Instagram', component: Instagram },
                    { icon: 'linkedin', url: COLLEGE_INFO.social.linkedin, label: 'LinkedIn', component: Linkedin },
                    { icon: 'youtube', url: COLLEGE_INFO.social.youtube, label: 'YouTube', component: Youtube }
                  ].map((social) => (
                    <a key={social.icon} href={social.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-800/50 transition-colors" aria-label={social.label}>
                      <social.component className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="office-contacts" className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="office-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-10"
          >
            <span className="section-subtitle">Office Contacts</span>
            <h2 id="office-title" className="section-title mt-2">Administrative Offices</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {officeContacts.map((office, index) => (
              <motion.div key={office.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <Card variant="outlined" padding="md" className="flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                    <office.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{office.name}</h4>
                    <p className="text-sm text-primary-600 dark:text-primary-400">{office.role}</p>
                    <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <a href={`mailto:${office.email}`} className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400">{office.email}</a>
                      <span className="flex items-center gap-1">{office.phone} Ext: {office.ext}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="dept-contacts" className="section bg-white dark:bg-gray-950" aria-labelledby="dept-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-10"
          >
            <span className="section-subtitle">Department Contacts</span>
            <h2 id="dept-title" className="section-title mt-2">Heads of Departments</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {departmentContacts.map((dept, index) => (
              <motion.div key={dept.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <Card variant="outlined" padding="md" className="flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                    <dept.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{dept.name}</h4>
                    <p className="text-sm text-primary-600 dark:text-primary-400">{dept.role}</p>
                    <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <a href={`mailto:${dept.email}`} className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400">{dept.email}</a>
                      <span className="flex items-center gap-1">{dept.phone}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="directions" className="section bg-gray-50 dark:bg-gray-900" aria-labelledby="directions-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-10"
          >
            <span className="section-subtitle">How to Reach</span>
            <h2 id="directions-title" className="section-title mt-2">Directions to Campus</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-x-auto"
          >
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50">
                  <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">From</th>
                  <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Distance</th>
                  <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Time</th>
                  <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Route</th>
                </tr>
              </thead>
              <tbody>
                {directions.map((dir) => (
                  <tr key={dir.from} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 font-medium text-gray-900 dark:text-white">{dir.from}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{dir.distance}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{dir.time}</td>
                    <td className="py-3 text-sm text-gray-500 dark:text-gray-500">{dir.route}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-center"
          >
            <Button variant="secondary" size="lg" asChild>
              <a href="https://maps.google.com/?q=Walchand+Institute+of+Technology+Solapur" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                <MapPin className="w-5 h-5" />
                Open in Google Maps
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="rti" className="section bg-white dark:bg-gray-950" aria-labelledby="rti-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-10"
          >
            <span className="section-subtitle">RTI & Grievance</span>
            <h2 id="rti-title" className="section-title mt-2">Right to Information & Grievance Redressal</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <Card variant="outlined" padding="xl">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                RTI Act, 2005
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Information under the Right to Information Act, 2005 can be requested from the Public Information Officer.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <a href={`mailto:${COLLEGE_INFO.contact.rtiEmail}`} className="hover:text-primary-600 dark:hover:text-primary-400">{COLLEGE_INFO.contact.rtiEmail}</a>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <span>+91-758-857-1100 Ext: 107</span>
                </div>
              </div>
              <a href="https://rti.gov.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline">
                RTI Portal
                <ExternalLink className="w-4 h-4" />
              </a>
            </Card>

            <Card variant="outlined" padding="xl">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                Grievance Redressal
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Students, staff, and stakeholders can submit grievances through the online portal or email.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <a href="mailto:grievance@witsolapur.org" className="hover:text-primary-600 dark:hover:text-primary-400">grievance@witsolapur.org</a>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <span>+91-758-857-1100 Ext: 108</span>
                </div>
              </div>
              <a href="https://www.ugc.gov.in/grievance/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline">
                UGC Grievance Portal
                <ExternalLink className="w-4 h-4" />
              </a>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  )
}

