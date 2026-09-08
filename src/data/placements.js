export const PLACEMENT_STATS = {
  overview: {
    totalGraduated: 570,
    totalPlaced: 358,
    placementPercentage: 65.81,
    medianSalaryUG: 5.10,
    medianSalaryPG: 1.21,
    highestPackage: 30,
    averagePackage: 4.2,
    higherStudies: 26,
    entrepreneurship: 12,
    year: '2023-24',
    yoyGrowth: 3.81
  },
  yearWise: [
    { year: '2019-20', graduated: 480, placed: 285, percentage: 59.38, medianSalary: 3.8, highestPackage: 18, companies: 45 },
    { year: '2020-21', graduated: 510, placed: 302, percentage: 59.22, medianSalary: 4.0, highestPackage: 22, companies: 52 },
    { year: '2021-22', graduated: 540, placed: 328, percentage: 60.74, medianSalary: 4.5, highestPackage: 25, companies: 55 },
    { year: '2022-23', graduated: 555, placed: 342, percentage: 61.62, medianSalary: 4.8, highestPackage: 28, companies: 58 },
    { year: '2023-24', graduated: 570, placed: 358, percentage: 65.81, medianSalary: 5.1, highestPackage: 30, companies: 62 }
  ],
  branchWise: [
    { branch: 'CSE', graduated: 165, placed: 142, percentage: 86.06, medianSalary: 7.5, highestPackage: 30, avgPackage: 8.2 },
    { branch: 'IT', graduated: 108, placed: 92, percentage: 85.19, medianSalary: 6.8, highestPackage: 28, avgPackage: 7.4 },
    { branch: 'E&TC', graduated: 102, placed: 68, percentage: 66.67, medianSalary: 4.2, highestPackage: 18, avgPackage: 4.8 },
    { branch: 'ECE', graduated: 54, placed: 32, percentage: 59.26, medianSalary: 3.8, highestPackage: 15, avgPackage: 4.2 },
    { branch: 'Civil', graduated: 54, placed: 14, percentage: 25.93, medianSalary: 3.2, highestPackage: 8, avgPackage: 3.5 },
    { branch: 'Mech Auto', graduated: 54, placed: 10, percentage: 18.52, medianSalary: 3.5, highestPackage: 10, avgPackage: 3.8 }
  ],
  sectorWise: [
    { sector: 'IT Services', percentage: 45, avgPackage: 5.5, companies: ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'] },
    { sector: 'Product Companies', percentage: 15, avgPackage: 12.5, companies: ['Microsoft', 'Amazon', 'Google', 'Adobe', 'Salesforce', 'Atlassian'] },
    { sector: 'Core Engineering', percentage: 20, avgPackage: 4.2, companies: ['L&T', 'Tata Motors', 'Mahindra', 'Bajaj', 'Godrej', 'Thermax'] },
    { sector: 'FinTech/Banking', percentage: 10, avgPackage: 8.5, companies: ['JP Morgan', 'Goldman Sachs', 'Barclays', 'Wells Fargo', 'ICICI', 'HDFC'] },
    { sector: 'Others', percentage: 10, avgPackage: 4.0, companies: ['Government', 'PSUs', 'EdTech', 'Consulting'] }
  ]
}

export const TOP_RECRUITERS = [
  { name: 'TCS', logo: '/images/logos/tcs.svg', sector: 'IT Services', tier: 'Dream', packages: [3.6, 7.5, 11.5], hired: 45 },
  { name: 'Infosys', logo: '/images/logos/infosys.svg', sector: 'IT Services', tier: 'Dream', packages: [3.6, 5.0, 8.0], hired: 38 },
  { name: 'Wipro', logo: '/images/logos/wipro.svg', sector: 'IT Services', tier: 'Dream', packages: [3.5, 6.5, 10.0], hired: 32 },
  { name: 'Tech Mahindra', logo: '/images/logos/tech-mahindra.svg', sector: 'IT Services', tier: 'Super Dream', packages: [3.5, 5.5], hired: 28 },
  { name: 'Cognizant', logo: '/images/logos/cognizant.svg', sector: 'IT Services', tier: 'Super Dream', packages: [4.0, 6.75], hired: 25 },
  { name: 'Capgemini', logo: '/images/logos/capgemini.svg', sector: 'IT Services', tier: 'Super Dream', packages: [4.0, 7.5], hired: 22 },
  { name: 'Accenture', logo: '/images/logos/accenture.svg', sector: 'IT Services', tier: 'Dream', packages: [4.5, 6.5, 9.0], hired: 20 },
  { name: 'L&T', logo: '/images/logos/lt.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.5, 7.0], hired: 15 },
  { name: 'Tata Motors', logo: '/images/logos/tata-motors.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.5, 8.0], hired: 12 },
  { name: 'Mahindra', logo: '/images/logos/mahindra.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.0, 7.5], hired: 10 },
  { name: 'JP Morgan', logo: '/images/logos/jpmorgan.svg', sector: 'FinTech', tier: 'Dream', packages: [12.0, 18.0, 25.0], hired: 8 },
  { name: 'Goldman Sachs', logo: '/images/logos/goldman-sachs.svg', sector: 'FinTech', tier: 'Dream', packages: [15.0, 22.0, 30.0], hired: 5 },
  { name: 'Microsoft', logo: '/images/logos/microsoft.svg', sector: 'Product', tier: 'Dream', packages: [25.0, 35.0, 45.0], hired: 3 },
  { name: 'Amazon', logo: '/images/logos/amazon.svg', sector: 'Product', tier: 'Dream', packages: [22.0, 30.0, 40.0], hired: 4 },
  { name: 'Adobe', logo: '/images/logos/adobe.svg', sector: 'Product', tier: 'Dream', packages: [20.0, 28.0], hired: 2 },
  { name: 'Salesforce', logo: '/images/logos/salesforce.svg', sector: 'Product', tier: 'Dream', packages: [18.0, 25.0], hired: 2 },
  { name: 'Bajaj Auto', logo: '/images/logos/bajaj.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.0, 6.5], hired: 8 },
  { name: 'Godrej', logo: '/images/logos/godrej.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.5, 7.0], hired: 6 },
  { name: 'Thermax', logo: '/images/logos/thermax.svg', sector: 'Core Engineering', tier: 'Core', packages: [5.0, 6.5], hired: 5 },
  { name: 'Persistent', logo: '/images/logos/persistent.svg', sector: 'IT Services', tier: 'Super Dream', packages: [5.0, 8.0], hired: 12 },
  { name: 'Zensar', logo: '/images/logos/zensar.svg', sector: 'IT Services', tier: 'Super Dream', packages: [4.0, 6.0], hired: 10 },
  { name: 'KPIT', logo: '/images/logos/kpit.svg', sector: 'IT Services', tier: 'Core', packages: [4.5, 7.0], hired: 8 },
  { name: 'Barclays', logo: '/images/logos/barclays.svg', sector: 'FinTech', tier: 'Dream', packages: [10.0, 15.0], hired: 4 },
  { name: 'Wells Fargo', logo: '/images/logos/wells-fargo.svg', sector: 'FinTech', tier: 'Dream', packages: [12.0, 18.0], hired: 3 }
]

export const RECRUITER_CATEGORIES = [
  { id: 'all', label: 'All', count: TOP_RECRUITERS.length },
  { id: 'dream', label: 'Dream (>10 LPA)', count: TOP_RECRUITERS.filter(r => r.tier === 'Dream').length },
  { id: 'super-dream', label: 'Super Dream (6-10 LPA)', count: TOP_RECRUITERS.filter(r => r.tier === 'Super Dream').length },
  { id: 'core', label: 'Core (4-6 LPA)', count: TOP_RECRUITERS.filter(r => r.tier === 'Core').length }
]

export const TRAINING_PROGRAMS = [
  {
    id: 'aptitude',
    title: 'Aptitude & Reasoning Training',
    description: 'Comprehensive quantitative aptitude, logical reasoning, and verbal ability training by professional trainers.',
    duration: '60 Hours',
    semester: '5th & 6th Sem',
    topics: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation', 'Mock Tests'],
    partner: 'FACE / TalentSprint',
    frequency: 'Twice a week'
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills & Communication',
    description: 'Personality development, group discussions, interview preparation, email etiquette, and corporate readiness.',
    duration: '40 Hours',
    semester: '6th & 7th Sem',
    topics: ['GD/PI Preparation', 'Resume Building', 'Email Etiquette', 'Presentation Skills', 'Body Language', 'Mock Interviews'],
    partner: 'Internal Trainers / External Experts',
    frequency: 'Weekly workshops'
  },
  {
    id: 'technical',
    title: 'Technical Skill Enhancement',
    description: 'Domain-specific technical training aligned with industry requirements and emerging technologies.',
    duration: '80 Hours',
    semester: '5th-7th Sem',
    topics: ['Core Subjects Refresher', 'Data Structures & Algorithms', 'System Design', 'Latest Technologies', 'Coding Platforms', 'Project Guidance'],
    partner: 'Department Faculty / Industry Experts',
    frequency: 'Regular sessions'
  },
  {
    id: 'coding',
    title: 'Competitive Programming & Coding',
    description: 'Intensive coding practice on platforms like CodeChef, LeetCode, HackerRank with mentorship.',
    duration: 'Ongoing',
    semester: '3rd Sem Onwards',
    topics: ['Problem Solving', 'Algorithms', 'Data Structures', 'Contest Participation', 'Interview Coding', 'Optimization'],
    partner: 'CSI Student Chapter / Coding Clubs',
    frequency: 'Daily practice + Weekly contests'
  },
  {
    id: 'mock-interviews',
    title: 'Mock Interview Drives',
    description: 'Simulated interview experience with industry professionals, HR managers, and alumni.',
    duration: 'Multiple Rounds',
    semester: '7th Sem',
    topics: ['Technical Interviews', 'HR Interviews', 'Managerial Rounds', 'Case Studies', 'Feedback Sessions', 'Improvement Plans'],
    partner: 'Alumni / Industry Partners / HR Professionals',
    frequency: 'Pre-placement season'
  },
  {
    id: 'internships',
    title: 'Internship Facilitation',
    description: 'Support for summer/winter internships, industry projects, and live project opportunities.',
    duration: '6-8 Weeks',
    semester: 'After 6th Sem',
    topics: ['Internship Applications', 'Project Allocation', 'Mentor Assignment', 'Evaluation', 'Certification', 'PPO Opportunities'],
    partner: 'Industry Partners / Alumni Network',
    frequency: 'Annual cycle'
  }
]

export const PLACEMENT_CELL = [
  {
    name: 'Dr. S. V. Deshpande',
    role: 'Training & Placement Officer',
    email: 'training.placement@witsolapur.org',
    phone: '+91-758-857-1100 (Ext: 205)',
    photo: '/images/faculty/tpo.jpg'
  },
  {
    name: 'Prof. A. R. Kulkarni',
    role: 'Assistant TPO',
    email: 'atpo@witsolapur.org',
    phone: '+91-758-857-1100 (Ext: 206)',
    photo: '/images/faculty/atpo.jpg'
  },
  {
    name: 'Prof. P. S. Patil',
    role: 'Department Coordinator (CSE/IT)',
    email: 'cse-placement@witsolapur.org',
    phone: '+91-758-857-1100 (Ext: 210)',
    photo: '/images/faculty/patil.jpg'
  },
  {
    name: 'Prof. M. K. Joshi',
    role: 'Department Coordinator (E&TC/ECE)',
    email: 'entc-placement@witsolapur.org',
    phone: '+91-758-857-1100 (Ext: 211)',
    photo: '/images/faculty/joshi.jpg'
  },
  {
    name: 'Prof. S. R. Deshmukh',
    role: 'Department Coordinator (Civil/Mech)',
    email: 'civil-mech-placement@witsolapur.org',
    phone: '+91-758-857-1100 (Ext: 212)',
    photo: '/images/faculty/deshmukh.jpg'
  }
]

export const ALUMNI_STORIES = [
  {
    id: 'alumni-1',
    name: 'Rahul Sharma',
    batch: '2022',
    branch: 'CSE',
    currentRole: 'Software Engineer',
    company: 'Microsoft',
    package: '42 LPA',
    location: 'Bangalore',
    quote: 'WIT gave me the perfect foundation. The coding culture, hackathons, and faculty support helped me crack my dream company.',
    image: '/images/alumni/rahul-sharma.jpg',
    linkedin: 'https://linkedin.com/in/rahulsharma-wit'
  },
  {
    id: 'alumni-2',
    name: 'Priya Patel',
    batch: '2021',
    branch: 'IT',
    currentRole: 'Data Scientist',
    company: 'JP Morgan Chase',
    package: '22 LPA',
    location: 'Mumbai',
    quote: 'The industry-aligned curriculum and placement training prepared me well for the fintech domain. Grateful for the mentorship.',
    image: '/images/alumni/priya-patel.jpg',
    linkedin: 'https://linkedin.com/in/priyapatel-wit'
  },
  {
    id: 'alumni-3',
    name: 'Amit Joshi',
    batch: '2023',
    branch: 'E&TC',
    currentRole: 'Embedded Systems Engineer',
    company: 'Tata Motors',
    package: '8.5 LPA',
    location: 'Pune',
    quote: 'Core company placements are strong at WIT. The VLSI and embedded labs, along with industry projects, gave me an edge.',
    image: '/images/alumni/amit-joshi.jpg',
    linkedin: 'https://linkedin.com/in/amitjoshi-wit'
  },
  {
    id: 'alumni-4',
    name: 'Sneha Reddy',
    batch: '2020',
    branch: 'Civil',
    currentRole: 'Structural Engineer',
    company: 'L&T Construction',
    package: '7.2 LPA',
    location: 'Chennai',
    quote: 'The structural engineering lab and site visits were invaluable. WIT\'s civil department has excellent industry connections.',
    image: '/images/alumni/sneha-reddy.jpg',
    linkedin: 'https://linkedin.com/in/snehareddy-wit'
  },
  {
    id: 'alumni-5',
    name: 'Vikram Singh',
    batch: '2022',
    branch: 'Mech Auto',
    currentRole: 'Design Engineer',
    company: 'Mahindra & Mahindra',
    package: '7.8 LPA',
    location: 'Pune',
    quote: 'SAE Baja, Go-kart projects, and the automation lab gave me hands-on experience that recruiters value highly.',
    image: '/images/alumni/vikram-singh.jpg',
    linkedin: 'https://linkedin.com/in/vikramsingh-wit'
  },
  {
    id: 'alumni-6',
    name: 'Anjali Gupta',
    batch: '2021',
    branch: 'CSE',
    currentRole: 'Founder & CEO',
    company: 'TechStart AI (Startup)',
    package: 'Self-funded → ₹5Cr Valuation',
    location: 'Bangalore',
    quote: 'ED Cell incubation, mentorship, and seed funding support helped me launch my AI startup right after graduation.',
    image: '/images/alumni/anjali-gupta.jpg',
    linkedin: 'https://linkedin.com/in/anjaligupta-wit'
  }
]

export const PLACEMENT_PROCESS = [
  { step: 1, title: 'Pre-Placement Talk', description: 'Company presents role, culture, package, and selection process', duration: '1-2 Hours' },
  { step: 2, title: 'Online Application', description: 'Eligible students apply through placement portal', duration: '1 Week' },
  { step: 3, title: 'Aptitude/Technical Test', description: 'Online/offline assessment (coding, domain, aptitude)', duration: '2-3 Hours' },
  { step: 4, title: 'Shortlisting', description: 'Company shortlists candidates based on test scores', duration: '1-2 Days' },
  { step: 5, title: 'Group Discussion', description: 'GD on current affairs/technical topics (if applicable)', duration: '30-45 Min' },
  { step: 6, title: 'Technical Interview', description: 'Domain-specific technical rounds (1-3 rounds)', duration: '45-60 Min Each' },
  { step: 7, title: 'HR/Managerial Interview', description: 'Behavioral, cultural fit, salary discussion', duration: '30-45 Min' },
  { step: 8, title: 'Offer Letter', description: 'Selected candidates receive offer letters', duration: '1-2 Weeks' }
]