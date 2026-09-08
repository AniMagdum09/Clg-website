import { motion } from 'framer-motion'
import { SEO } from '@components/common'
import { COLLEGE_INFO } from '@data/constants'
import { Card, Badge, Accordion, Button, Tabs } from '@components/ui'
import { Link } from 'react-router-dom'
import { GraduationCap, FileText, Clock, DollarSign, Award, Shield, UserCheck, ArrowRight, ChevronRight, CheckCircle, ExternalLink } from 'lucide-react'

const ugAdmission = {
  title: 'B.Tech Admissions',
  subtitle: 'Four-Year Undergraduate Engineering Programs',
  eligibility: [
    'Passed 10+2 (HSC) or equivalent with Physics, Mathematics, and English as compulsory subjects',
    'Minimum 50% aggregate marks (45% for reserved category candidates from Maharashtra)',
    'Must have appeared and qualified in MHT CET 2024 or JEE Main 2024 (Paper 1)',
    'Non-zero score in MHT CET/JEE Main is mandatory'
  ],
  process: [
    { step: 1, title: 'Appear for Entrance Exam', description: 'Take MHT CET (Maharashtra) or JEE Main (National level) examination' },
    { step: 2, title: 'CAP Registration', description: 'Register for Centralized Admission Process (CAP) on Maharashtra CET Cell portal' },
    { step: 3, title: 'Fill Options', description: 'Select WIT Solapur and preferred branches in order of preference during option filling' },
    { step: 4, title: 'Merit List', description: 'State merit list published based on entrance exam scores and category' },
    { step: 5, title: 'Seat Allotment', description: 'Provisional allotment rounds - accept/decline/freeze/float options' },
    { step: 6, title: 'Document Verification', description: 'Report to FC (Facilitation Center) for document verification and confirmation' },
    { step: 7, title: 'Admission Confirmation', description: 'Pay fees and complete admission formalities at the institute' }
  ],
  documents: [
    'MHT CET/JEE Main 2024 Scorecard',
    '10th Standard Marksheet & Certificate',
    '12th Standard Marksheet & Certificate',
    'School Leaving/Transfer Certificate',
    'Domicile Certificate (for Maharashtra candidates)',
    'Caste Certificate (if applicable)',
    'Caste Validity Certificate (if applicable)',
    'Non-Creamy Layer Certificate (for OBC/SBC/VJNT)',
    'EWS Certificate (if applicable)',
    'Income Certificate (for fee concession)',
    'Aadhaar Card',
    'Passport Size Photographs (6 copies)',
    'Migration Certificate (if applicable)',
    'Gap Certificate (if applicable, on ₹100 stamp paper)'
  ],
  importantDates: [
    { event: 'MHT CET 2024 Exam', date: 'May 2024' },
    { event: 'JEE Main 2024 Session 2', date: 'April 2024' },
    { event: 'CAP Registration Starts', date: 'June 2024' },
    { event: 'Option Filling Round 1', date: 'June-July 2024' },
    { event: 'Round 1 Seat Allotment', date: 'July 2024' },
    { event: 'Round 2 Seat Allotment', date: 'July 2024' },
    { event: 'Final Round / Institute Level', date: 'August 2024' },
    { event: 'Commencement of Classes', date: 'August 2024' }
  ]
}

const pgAdmission = {
  title: 'M.Tech Admissions',
  subtitle: 'Two-Year Postgraduate Engineering Programs',
  eligibility: [
    'B.E./B.Tech degree in relevant branch with minimum 50% marks (45% for reserved category)',
    'Valid GATE score in appropriate paper (qualifying marks as per GATE 2024)',
    'Sponsored candidates from industry/academia with 2 years experience (GATE not mandatory if seats vacant)',
    'Maharashtra domicile preferred for state quota seats'
  ],
  process: [
    { step: 1, title: 'GATE Examination', description: 'Appear for GATE in relevant engineering discipline' },
    { step: 2, title: 'CAP Registration', description: 'Register for M.Tech CAP on Maharashtra CET Cell portal' },
    { step: 3, title: 'Option Filling', description: 'Select specialization and institute preferences' },
    { step: 4, title: 'Merit & Allotment', description: 'Merit based on GATE score, seat allotment through CAP rounds' },
    { step: 5, title: 'Admission', description: 'Document verification and fee payment at institute' }
  ],
  specializations: [
    { name: 'M.E. Civil - Structural Engineering', dept: 'Civil Engineering', intake: 18 },
    { name: 'M.E. Mechanical - Design Engineering', dept: 'Mechanical Engineering', intake: 18 },
    { name: 'M.E. Computer Science & Engineering', dept: 'CSE', intake: 18 },
    { name: 'M.E. Electronics Engineering', dept: 'Electronics', intake: 18 }
  ]
}

const phdAdmission = {
  title: 'Ph.D. Admissions',
  subtitle: 'Doctoral Research Programs',
  eligibility: [
    'Master\'s degree in Engineering/Technology/Science with 55% marks (50% for SC/ST/OBC/PWD)',
    'Valid GATE/NET score or PET (Ph.D. Entrance Test) conducted by PAHSU',
    'Recognized research guide availability in the department',
    'Course work completion as per UGC/PAHSU regulations'
  ],
  process: [
    { step: 1, title: 'Check Vacancies', description: 'Verify available seats and research guides on PAHSU website' },
    { step: 2, title: 'Apply for PET', description: 'Register for Ph.D. Entrance Test (if not GATE/NET qualified)' },
    { step: 3, title: 'Interview', description: 'Presentation and interview before Research Advisory Committee' },
    { step: 4, title: 'Registration', description: 'Provisional registration, course work, and confirmation' }
  ],
  centers: [
    'Civil Engineering (8 supervisors, 24 scholars)',
    'Mechanical Engineering (10 supervisors, 30 scholars)',
    'Electronics Engineering (9 supervisors, 27 scholars)',
    'Computer Science & Engineering (12 supervisors, 36 scholars)'
  ]
}

const feeStructure = {
  btech: [
    { category: 'Open', tuition: '₹1,25,000', development: '₹15,000', other: '₹10,000', total: '₹1,50,000' },
    { category: 'OBC/EWS', tuition: '₹62,500', development: '₹15,000', other: '₹10,000', total: '₹87,500' },
    { category: 'SC/ST/VJNT/SBC', tuition: '₹0', development: '₹15,000', other: '₹10,000', total: '₹25,000' },
    { category: 'TFWS', tuition: '₹0', development: '₹15,000', other: '₹10,000', total: '₹25,000' },
    { category: 'J&K Migrant', tuition: '₹15,000', development: '₹15,000', other: '₹10,000', total: '₹40,000' }
  ],
  mtech: [
    { category: 'Open', tuition: '₹75,000', development: '₹10,000', other: '₹8,000', total: '₹93,000' },
    { category: 'Reserved', tuition: '₹37,500', development: '₹10,000', other: '₹8,000', total: '₹55,500' }
  ],
  hostel: [
    { type: 'Boys Hostel (Triple Sharing)', fee: '₹22,000/year', deposit: '₹5,000' },
    { type: 'Girls Hostel (Double Sharing)', fee: '₹22,000/year', deposit: '₹5,000' },
    { type: 'Mess Charges', fee: '₹40,000/year (approx)', deposit: '₹3,000' }
  ]
}

const scholarships = [
  { name: 'Government of India Scholarship', eligibility: 'SC/ST/OBC/SBC/VJNT students', amount: 'Full tuition fee + maintenance', apply: 'Maharashtra DBT Portal' },
  { name: 'EBC Scholarship (Rajarshi Shahu)', eligibility: 'Family income < ₹8 Lakh, Open category', amount: '50% tuition fee', apply: 'Maharashtra DBT Portal' },
  { name: 'Minority Scholarship', eligibility: 'Minority community students', amount: '₹20,000-25,000/year', apply: 'NSP Portal' },
  { name: 'Central Sector Scholarship', eligibility: 'Top 80th percentile in 12th, income < ₹8L', amount: '₹10,000/year (UG), ₹20,000/year (PG)', apply: 'NSP Portal' },
  { name: 'AICTE Pragati/Saksham', eligibility: 'Girl students / Differently-abled', amount: '₹50,000/year', apply: 'AICTE Portal' },
  { name: 'Merit Scholarship (Institute)', eligibility: 'Top 3 rank holders each branch', amount: 'Tuition fee waiver', apply: 'Automatic' },
  { name: 'Freedishp/JEE Merit', eligibility: 'JEE Main top rankers', amount: 'As per state policy', apply: 'Through CAP' }
]

const faqs = [
  {
    question: 'What is the minimum percentile required for B.Tech admission?',
    answer: 'There is no fixed percentile cutoff. Admission is based on merit rank in MHT CET/JEE Main through CAP rounds. Cutoffs vary each year by branch and category. Generally, CSE/IT require higher percentiles (90+), while core branches may have lower cutoffs.'
  },
  {
    question: 'Can I apply with only JEE Main score?',
    answer: 'Yes, JEE Main (Paper 1) score is accepted for B.Tech admissions through CAP. You need to register for Maharashtra CAP and select "JEE Main" as your entrance exam during registration.'
  },
  {
    question: 'Is there a management quota?',
    answer: 'As an unaided private institute, 20% seats are available under Institute Level Quota after CAP rounds. These are filled based on merit (MHT CET/JEE Main score) as per government guidelines.'
  },
  {
    question: 'What is TFWS scheme?',
    answer: 'Tuition Fee Waiver Scheme (TFWS) provides full tuition fee waiver for economically weaker sections (family income < ₹8 Lakh). 5% seats per branch are reserved under this scheme, allotted through CAP.'
  },
  {
    question: 'How to apply for hostel accommodation?',
    answer: 'Hostel application forms are available after admission confirmation. Admission to hostel is based on merit and distance from home. Forms can be submitted at the hostel office or online through student portal.'
  },
  {
    question: 'What is the refund policy?',
    answer: 'Refund follows AICTE/UGC guidelines. If seat is surrendered before cutoff date, full fee refund (minus processing charges). After cutoff, only security deposit is refundable. Check latest notification for exact dates.'
  }
]

export default function Admissions() {
  return (
    <>
      <SEO title="Admissions" description="Complete admission guide for B.Tech, M.Tech, and Ph.D. programs at WIT Solapur. Eligibility, CAP process, fee structure, scholarships, and required documents." />

      <section className="section bg-white dark:bg-gray-950" aria-labelledby="admissions-title">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <span className="section-subtitle">Admissions 2024-25</span>
            <h1 id="admissions-title" className="section-title mt-2">Join WIT Solapur</h1>
            <p className="section-description">
              Your gateway to quality engineering education. Admissions through MHT CET/JEE Main (UG) and GATE (PG) via CAP.
            </p>
          </motion.div>

          <Tabs
            tabs={[
              { id: 'btech', label: 'B.Tech (UG)', icon: <GraduationCap className="w-4 h-4" />, content: <UGAdmission /> },
              { id: 'mtech', label: 'M.Tech (PG)', icon: <Award className="w-4 h-4" />, content: <PGAdmission /> },
              { id: 'phd', label: 'Ph.D.', icon: <FlaskConical className="w-4 h-4" />, content: <PhDAdmission /> },
              { id: 'fees', label: 'Fee Structure', icon: <DollarSign className="w-4 h-4" />, content: <FeeStructure /> },
              { id: 'scholarships', label: 'Scholarships', icon: <Shield className="w-4 h-4" />, content: <Scholarships /> },
              { id: 'faqs', label: 'FAQs', icon: <FileText className="w-4 h-4" />, content: <FAQs /> }
            ]}
            variant="pills"
          />
        </div>
      </section>

      <section className="section bg-primary-600 dark:bg-primary-700" aria-labelledby="contact-admissions-title">
        <div className="container-main text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 id="contact-admissions-title" className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Need Help with Admissions?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Our admission counselors are here to guide you through the process. Contact us for any queries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="secondary" size="lg" asChild className="bg-white text-primary-600 hover:bg-primary-50">
                <Link to="/contact">Contact Admissions Office</Link>
              </Button>
              <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white/10" asChild>
                <a href="mailto:admissions@witsolapur.org" className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function UGAdmission() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Eligibility Criteria
          </h3>
          <ul className="space-y-4" role="list">
            {ugAdmission.eligibility.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Required Documents
          </h3>
          <ul className="space-y-2 max-h-96 overflow-y-auto" role="list">
            {ugAdmission.documents.map((doc, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Admission Process (CAP)
        </h3>
        <div className="space-y-4">
          {ugAdmission.process.map((step) => (
            <Card key={step.step} variant="outlined" padding="md" className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-display font-bold text-xl flex-shrink-0">
                {step.step}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white">{step.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Important Dates (Tentative)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="pb-3 font-semibold text-gray-900 dark:text-white">Event</th>
                <th className="pb-3 font-semibold text-gray-900 dark:text-white">Tentative Timeline</th>
              </tr>
            </thead>
            <tbody>
              {ugAdmission.importantDates.map((item) => (
                <tr key={item.event} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 text-gray-600 dark:text-gray-400">{item.event}</td>
                  <td className="py-3 font-medium text-gray-900 dark:text-white">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">* Dates are tentative. Check official CET Cell website for confirmed schedule.</p>
      </div>
    </motion.div>
  )
}

function PGAdmission() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Eligibility Criteria
          </h3>
          <ul className="space-y-4" role="list">
            {pgAdmission.eligibility.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Admission Process
          </h3>
          <div className="space-y-4">
            {pgAdmission.process.map((step) => (
              <div key={step.step} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{step.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Available Specializations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pgAdmission.specializations.map((spec) => (
            <Card key={spec.name} variant="outlined" padding="md" className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{spec.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-500">{spec.dept} • Intake: {spec.intake}</p>
              </div>
              <Badge variant="primary">18 Seats</Badge>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function PhDAdmission() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Eligibility Criteria
          </h3>
          <ul className="space-y-4" role="list">
            {phdAdmission.eligibility.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="outlined" padding="lg">
          <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            Admission Process
          </h3>
          <div className="space-y-4">
            {phdAdmission.process.map((step) => (
              <div key={step.step} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{step.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <FlaskConical className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Research Centers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {phdAdmission.centers.map((center, index) => (
            <Card key={index} variant="outlined" padding="md" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className="text-gray-600 dark:text-gray-400">{center}</span>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function FeeStructure() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          B.Tech Fee Structure (Per Year)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Category</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Tuition Fee</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Development Fee</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Other Fees</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Total</th>
              </tr>
            </thead>
            <tbody>
              {feeStructure.btech.map((fee) => (
                <tr key={fee.category} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 font-medium text-gray-900 dark:text-white">{fee.category}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.tuition}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.development}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.other}</td>
                  <td className="py-3 font-bold text-primary-600 dark:text-primary-400">{fee.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          M.Tech Fee Structure (Per Year)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Category</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Tuition Fee</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Development Fee</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Other Fees</th>
                <th className="pb-3 pt-4 font-semibold text-gray-900 dark:text-white">Total</th>
              </tr>
            </thead>
            <tbody>
              {feeStructure.mtech.map((fee) => (
                <tr key={fee.category} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 font-medium text-gray-900 dark:text-white">{fee.category}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.tuition}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.development}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{fee.other}</td>
                  <td className="py-3 font-bold text-primary-600 dark:text-primary-400">{fee.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          Hostel & Mess Fees (Per Year)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {feeStructure.hostel.map((item) => (
            <Card key={item.type} variant="outlined" padding="lg" className="text-center">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">{item.type}</h4>
              <p className="font-display font-bold text-2xl text-primary-600 dark:text-primary-400 mb-1">{item.fee}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">Deposit: {item.deposit} (Refundable)</p>
            </Card>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-500 text-center">
        * Fees are indicative for 2024-25. Subject to revision as per FRA/State Government norms.
        <br />Exact fee structure will be published on the institute website and CET Cell portal.
      </p>
    </motion.div>
  )
}

function Scholarships() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((scholarship) => (
          <Card key={scholarship.name} variant="outlined" hover padding="lg" className="h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                <Award className="w-6 h-6" />
              </div>
              <Badge variant="primary" size="sm">Apply Now</Badge>
            </div>
            <h4 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{scholarship.name}</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3"><strong>Eligibility:</strong> {scholarship.eligibility}</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3"><strong>Amount:</strong> {scholarship.amount}</p>
            <a
              href={scholarship.apply.includes('http') ? scholarship.apply : '#'}
              target={scholarship.apply.includes('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline"
            >
              Apply via {scholarship.apply}
              {scholarship.apply.includes('http') && <ExternalLink className="w-3 h-3" />}
            </a>
          </Card>
        ))}
      </div>
    </motion.div>
  )
}

function FAQs() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Accordion
        items={faqs.map((faq, index) => ({
          id: `faq-${index}`,
          title: faq.question,
          content: <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
        }))}
        variant="bordered"
      />
    </motion.div>
  )
}

