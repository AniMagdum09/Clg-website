export const COLLEGE_INFO = {
  name: 'Walchand Institute of Technology',
  shortName: 'WIT Solapur',
  established: 1983,
  tagline: 'Excellence in Technical Education Since 1983',
  description: 'Premier engineering institute affiliated to Punyashlok Ahilyadevi Holkar Solapur University, recognized for academic excellence, industry-ready graduates, and vibrant campus life.',
  address: {
    street: 'P.B. No. 634, Walchand Hirachand Marg, Ashok Chowk',
    city: 'Solapur',
    state: 'Maharashtra',
    pincode: '413006',
    country: 'India',
    full: 'P.B. No. 634, Walchand Hirachand Marg, Ashok Chowk, Solapur – 413006, Maharashtra, India'
  },
  contact: {
    phone: ['+91-758-857-1100', '+91-758-858-1100'],
    email: 'principal@witsolapur.org',
    admissionsEmail: 'admissions@witsolapur.org',
    placementEmail: 'training.placement@witsolapur.org',
    examEmail: 'exam@witsolapur.org',
    rtiEmail: 'rti@witsolapur.org'
  },
  social: {
    facebook: 'https://www.facebook.com/witsolapur',
    instagram: 'https://www.instagram.com/witsolapur',
    linkedin: 'https://www.linkedin.com/school/walchand-institute-of-technology-solapur',
    youtube: 'https://www.youtube.com/@witsolapur',
    twitter: 'https://twitter.com/witsolapur'
  },
  accreditations: [
    { name: 'NAAC', grade: 'A+', logo: '/images/logos/naac.svg' },
    { name: 'NBA', detail: 'All UG Courses Accredited', logo: '/images/logos/nba.svg' },
    { name: 'AICTE', detail: 'Approved', logo: '/images/logos/aicte.svg' },
    { name: 'PAHSU', detail: 'Affiliated to Punyashlok Ahilyadevi Holkar Solapur University', logo: '/images/logos/pahsu.svg' }
  ],
  stats: {
    yearsOfExcellence: '40+',
    alumni: '5000+',
    recruiters: '60+',
    campusAcres: '22',
    facultyStrength: '200+',
    labsCount: '80+',
    libraryBooks: '50000+',
    hostelCapacity: '1000+'
  },
  quickLinks: {
    nirf: 'https://www.nirfindia.org/',
    aicte: 'https://www.aicte-india.org/',
    ugc: 'https://www.ugc.gov.in/',
    mahadbt: 'https://mahadbt.maharashtra.gov.in/',
    scholarship: 'https://scholarships.gov.in/',
    antiRagging: 'https://www.antiragging.in/',
    grievance: 'https://www.ugc.gov.in/grievance/'
  }
}

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', hasDropdown: true, dropdown: [
    { label: 'History & Legacy', href: '/about#history' },
    { label: 'Vision & Mission', href: '/about#vision-mission' },
    { label: 'Accreditations', href: '/about#accreditations' },
    { label: 'Leadership', href: '/about#leadership' },
    { label: 'Governing Body', href: '/about#governing-body' }
  ]},
  { label: 'Academics', href: '/academics', hasDropdown: true, dropdown: [
    { label: 'B.Tech Programs', href: '/academics#btech' },
    { label: 'M.Tech Programs', href: '/academics#mtech' },
    { label: 'Ph.D. Programs', href: '/academics#phd' },
    { label: 'Specializations', href: '/academics#specializations' },
    { label: 'Faculty Directory', href: '/academics#faculty' },
    { label: 'Academic Calendar', href: '/academics#calendar' }
  ]},
  { label: 'Admissions', href: '/admissions', hasDropdown: true, dropdown: [
    { label: 'B.Tech Admissions', href: '/admissions#btech' },
    { label: 'M.Tech Admissions', href: '/admissions#mtech' },
    { label: 'Ph.D. Admissions', href: '/admissions#phd' },
    { label: 'Fee Structure', href: '/admissions#fees' },
    { label: 'Scholarships', href: '/admissions#scholarships' },
    { label: 'FAQs', href: '/admissions#faqs' }
  ]},
  { label: 'Campus Life', href: '/campus-life', hasDropdown: true, dropdown: [
    { label: 'Hostels', href: '/campus-life#hostels' },
    { label: 'Library', href: '/campus-life#library' },
    { label: 'Sports', href: '/campus-life#sports' },
    { label: 'Student Clubs', href: '/campus-life#clubs' },
    { label: 'Events & Fests', href: '/campus-life#events' },
    { label: 'Facilities', href: '/campus-life#facilities' }
  ]},
  { label: 'Placements', href: '/placements', hasDropdown: true, dropdown: [
    { label: 'Statistics', href: '/placements#stats' },
    { label: 'Top Recruiters', href: '/placements#recruiters' },
    { label: 'Training Programs', href: '/placements#training' },
    { label: 'Placement Cell', href: '/placements#cell' },
    { label: 'Alumni Stories', href: '/placements#alumni' }
  ]},
  { label: 'Research', href: '/research', hasDropdown: true, dropdown: [
    { label: 'Ph.D. Centers', href: '/research#phd-centers' },
    { label: 'Publications', href: '/research#publications' },
    { label: 'Funded Projects', href: '/research#projects' },
    { label: 'Collaborations', href: '/research#collaborations' },
    { label: 'Conferences', href: '/research#conferences' },
    { label: 'Innovation & ED Cell', href: '/research#innovation' }
  ]},
  { label: 'Contact', href: '/contact' }
]

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Placements', href: '/placements' },
    { label: 'Research', href: '/research' },
    { label: 'Contact Us', href: '/contact' }
  ],
  academics: [
    { label: 'B.Tech Programs', href: '/academics#btech' },
    { label: 'M.Tech Programs', href: '/academics#mtech' },
    { label: 'Ph.D. Programs', href: '/academics#phd' },
    { label: 'Faculty Directory', href: '/academics#faculty' },
    { label: 'Academic Calendar', href: '/academics#calendar' },
    { label: 'Syllabus', href: '/academics#syllabus' }
  ],
  campusLife: [
    { label: 'Hostel Facilities', href: '/campus-life#hostels' },
    { label: 'Library', href: '/campus-life#library' },
    { label: 'Sports Complex', href: '/campus-life#sports' },
    { label: 'Student Clubs', href: '/campus-life#clubs' },
    { label: 'Annual Events', href: '/campus-life#events' },
    { label: 'Canteen & Mess', href: '/campus-life#canteen' }
  ],
  important: [
    { label: 'NIRF Ranking', href: COLLEGE_INFO.quickLinks.nirf, external: true },
    { label: 'AICTE Approval', href: COLLEGE_INFO.quickLinks.aicte, external: true },
    { label: 'Scholarships', href: COLLEGE_INFO.quickLinks.scholarship, external: true },
    { label: 'Anti-Ragging', href: COLLEGE_INFO.quickLinks.antiRagging, external: true },
    { label: 'Grievance Redressal', href: COLLEGE_INFO.quickLinks.grievance, external: true },
    { label: 'RTI', href: '/contact#rti' }
  ]
}

export const DEPARTMENTS_UG = [
  {
    id: 'cse',
    name: 'Computer Science & Engineering',
    shortName: 'CSE',
    icon: 'cpu',
    intake: 180,
    established: 1985,
    description: 'Core computing principles, algorithms, software engineering, and emerging technologies.',
    specializations: ['Artificial Intelligence & Machine Learning', 'Data Science'],
    faculty: 35,
    labs: 10,
    website: '/cse',
    color: 'from-blue-500 to-blue-700',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20'
  },
  {
    id: 'it',
    name: 'Information Technology',
    shortName: 'IT',
    icon: 'database',
    intake: 120,
    established: 1999,
    description: 'Information systems, web technologies, database management, and IT infrastructure.',
    specializations: [],
    faculty: 22,
    labs: 8,
    website: '/it',
    color: 'from-green-500 to-green-700',
    bgColor: 'bg-green-50 dark:bg-green-900/20'
  },
  {
    id: 'entc',
    name: 'Electronics & Telecommunication Engineering',
    shortName: 'E&TC',
    icon: 'wifi',
    intake: 120,
    established: 1999,
    description: 'Communication systems, signal processing, VLSI, and embedded systems.',
    specializations: [],
    faculty: 24,
    labs: 9,
    website: '/entc',
    color: 'from-purple-500 to-purple-700',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20'
  },
  {
    id: 'ece',
    name: 'Electronics and Computer Engineering',
    shortName: 'ECE',
    icon: 'cpu',
    intake: 60,
    established: 1983,
    description: 'Integration of electronics hardware with computer systems and software.',
    specializations: [],
    faculty: 18,
    labs: 7,
    website: '/ece',
    color: 'from-orange-500 to-orange-700',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20'
  },
  {
    id: 'civil',
    name: 'Civil Engineering',
    shortName: 'Civil',
    icon: 'building-2',
    intake: 60,
    established: 1987,
    description: 'Structural, geotechnical, transportation, and environmental engineering.',
    specializations: ['Structural Engineering (M.E.)'],
    faculty: 20,
    labs: 8,
    website: '/civil',
    color: 'from-amber-500 to-amber-700',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20'
  },
  {
    id: 'mech-auto',
    name: 'Mechanical and Automation Engineering',
    shortName: 'Mech Auto',
    icon: 'cog',
    intake: 60,
    established: 2021,
    description: 'Mechanical design, automation, robotics, and Industry 4.0 technologies.',
    specializations: ['Design Engineering (M.E.)'],
    faculty: 16,
    labs: 7,
    website: '/mech-auto',
    color: 'from-red-500 to-red-700',
    bgColor: 'bg-red-50 dark:bg-red-900/20'
  }
]

export const DEPARTMENTS_PG = [
  {
    id: 'civil-structural',
    name: 'M.E. Civil - Structural Engineering',
    department: 'Civil Engineering',
    intake: 18,
    established: 2010,
    duration: '2 Years',
    description: 'Advanced structural analysis, design, and earthquake engineering.',
    faculty: 6
  },
  {
    id: 'mech-design',
    name: 'M.E. Mechanical - Design Engineering',
    department: 'Mechanical Engineering',
    intake: 18,
    established: 2010,
    duration: '2 Years',
    description: 'Machine design, finite element analysis, and product development.',
    faculty: 6
  },
  {
    id: 'cse-pg',
    name: 'M.E. Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    intake: 18,
    established: 2012,
    duration: '2 Years',
    description: 'Advanced algorithms, machine learning, distributed systems, and research.',
    faculty: 6
  },
  {
    id: 'electronics-pg',
    name: 'M.E. Electronics Engineering',
    department: 'Electronics Engineering',
    intake: 18,
    established: 2012,
    duration: '2 Years',
    description: 'VLSI design, embedded systems, signal processing, and communications.',
    faculty: 6
  }
]

export const PHD_CENTERS = [
  {
    id: 'civil-phd',
    name: 'Civil Engineering',
    department: 'Civil Engineering',
    supervisors: 8,
    scholars: 24,
    areas: ['Structural Engineering', 'Geotechnical Engineering', 'Water Resources', 'Transportation Engineering', 'Environmental Engineering']
  },
  {
    id: 'mech-phd',
    name: 'Mechanical Engineering',
    department: 'Mechanical Engineering',
    supervisors: 10,
    scholars: 30,
    areas: ['Design Engineering', 'Thermal Engineering', 'Manufacturing', 'Robotics & Automation', 'Industrial Engineering']
  },
  {
    id: 'electronics-phd',
    name: 'Electronics Engineering',
    department: 'Electronics & Telecommunication Engineering',
    supervisors: 9,
    scholars: 27,
    areas: ['VLSI & Embedded Systems', 'Signal Processing', 'Communications', 'IoT & Sensor Networks', 'Power Electronics']
  },
  {
    id: 'cse-phd',
    name: 'Computer Science & Engineering',
    department: 'Computer Science & Engineering',
    supervisors: 12,
    scholars: 36,
    areas: ['Artificial Intelligence & ML', 'Data Science & Big Data', 'Cybersecurity', 'Cloud & Distributed Computing', 'Computer Vision & NLP']
  }
]

export const SPECIALIZATIONS = [
  {
    id: 'aiml',
    name: 'Artificial Intelligence & Machine Learning',
    department: 'CSE',
    type: 'Honors/Minor',
    description: 'Deep learning, neural networks, computer vision, NLP, and AI applications.',
    credits: 20,
    courses: ['Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Reinforcement Learning', 'AI Ethics']
  },
  {
    id: 'data-science',
    name: 'Data Science',
    department: 'CSE',
    type: 'Honors/Minor',
    description: 'Big data analytics, statistical modeling, data visualization, and predictive analytics.',
    credits: 20,
    courses: ['Big Data Analytics', 'Statistical Learning', 'Data Visualization', 'Predictive Modeling', 'Data Mining']
  }
]