export const FACILITIES = [
  {
    id: 'campus',
    title: 'Green Campus',
    description: 'Sprawling 22-acre eco-friendly campus with lush greenery, landscaped gardens, and tree-lined avenues providing a serene learning environment.',
    icon: 'tree-pine',
    image: '/images/campus/campus-aerial.jpg',
    features: ['22 acres', 'Eco-friendly', 'Wi-Fi enabled', 'Solar powered'],
    stats: ['22 Acres', '5000+ Trees', '100% Wi-Fi', 'Solar Energy']
  },
  {
    id: 'hostels',
    title: 'Hostel Facilities',
    description: 'Separate hostels for boys and girls with modern amenities, ensuring a comfortable and secure stay for outstation students.',
    icon: 'home',
    image: '/images/campus/hostel-building.jpg',
    features: ['Boys: 750 capacity', 'Girls: 260 capacity', 'Wi-Fi in all rooms', '24/7 Security', 'Mess facilities', 'Common rooms', 'Medical assistance'],
    stats: ['750 Boys', '260 Girls', '₹2,200/month', 'Walkable distance']
  },
  {
    id: 'library',
    title: 'Central Library',
    description: 'State-of-the-art library with vast collection of books, journals, e-resources, and digital databases supporting academic and research needs.',
    icon: 'book-open',
    image: '/images/campus/library-interior.jpg',
    features: ['50,000+ Books', '200+ Journals', 'Digital Library', 'NPTEL Videos', 'E-journals (IEEE, Springer)', 'Reading Halls', 'Reference Section'],
    stats: ['50,000+ Books', '200+ Journals', 'Digital Access', '24/7 Reading Hall']
  },
  {
    id: 'labs',
    title: 'Advanced Laboratories',
    description: 'Well-equipped laboratories across all departments with latest hardware, licensed software, and modern equipment for hands-on learning.',
    icon: 'flask-conical',
    image: '/images/campus/lab-computer.jpg',
    features: ['80+ Labs', 'Licensed Software', 'High-end Workstations', 'Industry-standard Equipment', 'Research Labs', 'Innovation Labs'],
    stats: ['80+ Labs', '10 CSE Labs', 'Licensed SW', 'Research Labs']
  },
  {
    id: 'sports',
    title: 'Sports Complex',
    description: 'Comprehensive sports facilities promoting physical fitness and competitive spirit among students with professional-grade infrastructure.',
    icon: 'trophy',
    image: '/images/campus/sports-ground.jpg',
    features: ['8-lane Athletic Track', 'Football Ground', 'Cricket Ground', 'Basketball Court', 'Volleyball Court', 'Indoor Badminton', 'Gymnasium', 'Table Tennis'],
    stats: ['8-lane Track', 'Multi-sport', 'Gym', 'Indoor Courts']
  },
  {
    id: 'wifi',
    title: 'Campus-wide Wi-Fi',
    description: 'High-speed internet connectivity across the entire campus including hostels, classrooms, library, and outdoor areas.',
    icon: 'wifi',
    image: '/images/campus/wifi-network.jpg',
    features: ['1 Gbps Backbone', 'Campus-wide Coverage', 'Hostel Connectivity', 'Secure Authentication', 'Eduroam Enabled'],
    stats: ['1 Gbps', 'Full Coverage', 'Eduroam', 'Secure Access']
  },
  {
    id: 'auditorium',
    title: 'Auditorium & Seminar Halls',
    description: 'Modern auditorium and multiple seminar halls equipped with audio-visual facilities for conferences, workshops, and cultural events.',
    icon: 'users',
    image: '/images/campus/auditorium.jpg',
    features: ['Main Auditorium (500+)', 'Seminar Halls (100+)', 'AV Equipment', 'Video Conferencing', 'Live Streaming', 'Acoustic Design'],
    stats: ['500+ Capacity', 'Multiple Halls', 'AV Setup', 'Live Stream']
  },
  {
    id: 'canteen',
    title: 'Canteen & Mess',
    description: 'Hygienic and spacious dining facilities serving nutritious meals with variety of cuisines at affordable prices.',
    icon: 'utensils-crossed',
    image: '/images/campus/canteen.jpg',
    features: ['Main Canteen', 'Mess Facility', 'Multi-cuisine', '₹40/meal', 'Hygienic Kitchen', 'Seating 300+', 'Water Purifiers'],
    stats: ['₹40/meal', '300+ Seating', 'Multi-cuisine', 'Hygienic']
  },
  {
    id: 'medical',
    title: 'Medical Facility',
    description: 'On-campus health center with qualified medical staff, ambulance service, and tie-ups with nearby hospitals for emergencies.',
    icon: 'heart-pulse',
    image: '/images/campus/medical-center.jpg',
    features: ['Full-time Doctor', 'Nursing Staff', 'Ambulance 24/7', 'First Aid', 'Health Checkups', 'Hospital Tie-ups', 'Insurance Support'],
    stats: ['24/7 Doctor', 'Ambulance', 'Hospital Tie-ups', 'Insurance']
  },
  {
    id: 'transport',
    title: 'Transportation',
    description: 'College bus facility connecting major city points, railway station, and bus stand for convenient daily commute.',
    icon: 'bus',
    image: '/images/campus/bus-facility.jpg',
    features: ['Multiple Routes', 'City Coverage', 'Railway Station', 'Bus Stand', 'Suburban Areas', 'GPS Tracking', 'Female Attendants'],
    stats: ['15+ Routes', 'City-wide', 'GPS Tracking', 'Safe Commute']
  }
]

export const DEPARTMENT_FACILITIES = {
  cse: [
    { name: 'Programming Lab 1', equipment: '60 High-end PCs, Licensed IDEs' },
    { name: 'Programming Lab 2', equipment: '60 High-end PCs, Cloud Setup' },
    { name: 'AI/ML Research Lab', equipment: 'GPU Workstations, NVIDIA DGX' },
    { name: 'Data Science Lab', equipment: 'Big Data Tools, Hadoop Cluster' },
    { name: 'Cybersecurity Lab', equipment: 'Pen-testing Tools, Isolated Network' },
    { name: 'Cloud Computing Lab', equipment: 'AWS/Azure Credits, Kubernetes' },
    { name: 'Mobile App Development Lab', equipment: 'iOS/Android Devices, Mac Minis' },
    { name: 'Software Engineering Lab', equipment: 'CASE Tools, DevOps Pipeline' },
    { name: 'Computer Networks Lab', equipment: 'Cisco Routers, Switches, Simulators' },
    { name: 'Project Lab', equipment: 'Dedicated Project Workstations' }
  ],
  it: [
    { name: 'Web Technologies Lab', equipment: 'Full-stack Dev Environment' },
    { name: 'Database Lab', equipment: 'Oracle, MongoDB, PostgreSQL' },
    { name: 'Network Security Lab', equipment: 'Firewall, IDS/IPS Tools' },
    { name: 'Cloud & Virtualization Lab', equipment: 'VMware, OpenStack, Docker' },
    { name: 'IoT Lab', equipment: 'Arduino, Raspberry Pi, Sensors' },
    { name: 'Data Analytics Lab', equipment: 'Tableau, Power BI, Python/R' },
    { name: 'System Administration Lab', equipment: 'Linux/Windows Servers' },
    { name: 'Project Lab', equipment: 'Industry-sponsored Projects' }
  ],
  entc: [
    { name: 'Communication Lab', equipment: 'Spectrum Analyzers, VNA' },
    { name: 'Signal Processing Lab', equipment: 'DSP Kits, MATLAB Licenses' },
    { name: 'VLSI Design Lab', equipment: 'Cadence, Synopsys Tools' },
    { name: 'Embedded Systems Lab', equipment: 'ARM, FPGA Boards, RTOS' },
    { name: 'Microwave Lab', equipment: 'Microwave Benches, Antennas' },
    { name: 'Optical Communication Lab', equipment: 'OTDR, Optical Spectrum Analyzer' },
    { name: 'PCB Design Lab', equipment: 'Altium Designer, CNC Machine' },
    { name: 'Research Lab', equipment: '5G Testbed, SDR Platforms' },
    { name: 'Project Lab', equipment: 'Sponsored Research Projects' }
  ],
  ece: [
    { name: 'Analog Electronics Lab', equipment: 'Oscilloscopes, Function Generators' },
    { name: 'Digital Electronics Lab', equipment: 'FPGA Boards, Logic Analyzers' },
    { name: 'Microcontroller Lab', equipment: '8051, ARM, PIC Trainers' },
    { name: 'Power Electronics Lab', equipment: 'Motor Drives, Inverters' },
    { name: 'Control Systems Lab', equipment: 'PLC, SCADA, Process Control' },
    { name: 'Computer Architecture Lab', equipment: 'Processor Simulators' },
    { name: 'Project Lab', equipment: 'Interdisciplinary Projects' }
  ],
  civil: [
    { name: 'Structural Engineering Lab', equipment: 'UTM (100T), NDT Equipment' },
    { name: 'Geotechnical Lab', equipment: 'Triaxial, CBR, Permeability' },
    { name: 'Concrete Technology Lab', equipment: 'Mixers, Testing Machines' },
    { name: 'Surveying Lab', equipment: 'Total Stations, GPS, Drones' },
    { name: 'Transportation Lab', equipment: 'Bitumen, Aggregate Testing' },
    { name: 'Environmental Lab', equipment: 'Water/Wastewater Analysis' },
    { name: 'CAD Lab', equipment: 'AutoCAD, STAAD Pro, ETABS' },
    { name: 'Research Lab', equipment: 'Shake Table, Advanced Testing' }
  ],
  'mech-auto': [
    { name: 'CAD/CAM Lab', equipment: 'SolidWorks, CATIA, ANSYS' },
    { name: 'Automation & Robotics Lab', equipment: 'Industrial Robots, PLC, HMI' },
    { name: 'CNC Lab', equipment: 'CNC Lathe, Milling, EDM' },
    { name: 'Mechatronics Lab', equipment: 'Sensors, Actuators, DAQ' },
    { name: 'Thermal Engineering Lab', equipment: 'IC Engines, Refrigeration' },
    { name: 'Metrology Lab', equipment: 'CMM, Profile Projector' },
    { name: 'Workshop', equipment: 'Fitting, Welding, Carpentry, Smithy' },
    { name: 'Project Lab', equipment: 'SAE Baja, Go-kart, EV Projects' }
  ]
}