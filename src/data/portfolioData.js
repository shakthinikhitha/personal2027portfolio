export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  fullName: 'Shakthi Nikhitha V',
  shortName: 'Shakthi Nikhitha',
  initials: 'SN',
  title: 'Aspiring Software Developer',
  subtitle: 'BCA Student | Aspiring Software Developer',
  college: 'Mount Carmel College',
  degree: 'Bachelor of Computer Applications (BCA)',
  expectedGraduation: '2027',
  cgpa: '7.5',
  location: 'Bengaluru, India',
  email: 'shakthinikhitha@gmail.com',
  phone: '+91-7892026460',
  phoneHref: 'tel:+917892026460',
  resumePath: '/resume/Shakthi-Nikhitha-V-Resume.pdf',
  resumeFileName: 'Shakthi-Nikhitha-V-Resume.pdf',
  avatarPath: '/images/avatar-3d.jpg',
  // Placeholder links until actual profile URLs are provided
  githubUrl: import.meta.env.VITE_GITHUB_URL || '',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || '',
  githubPlaceholderLabel: 'GitHub Profile (URL Pending)',
  linkedinPlaceholderLabel: 'LinkedIn Profile (URL Pending)',
  heroSummary:
    'BCA undergraduate at Mount Carmel College with practical internship experience building Python and Flask web applications, paired with React.js, Supabase, and MySQL database integration.',
  aboutParagraphs: [
    'I am a Bachelor of Computer Applications (BCA) student at Mount Carmel College, Bengaluru (expected graduation: 2027, CGPA: 7.5), with a strong interest in software and web application development.',
    'During my internship at SraAI Enterprise Pvt. Ltd., I worked with Python and Flask to build a Purchase Bill and Sales Invoice Data Extraction System aimed at simplifying invoice data collection and reducing manual data entry for small businesses.',
    'Alongside backend application logic and database integration with MySQL and Supabase, I enjoy developing responsive interfaces using React.js, HTML5, CSS3, and JavaScript. I approach new technologies with curiosity and focus on building practical, well-structured solutions.',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across coursework and application logic',
    iconName: 'Code2',
    accentColor: 'from-primary via-electric to-violetaccent',
    skills: [
      { name: 'Python', context: 'Flask backend & invoice data extraction' },
      { name: 'JavaScript', context: 'Interactive web interfaces & React logic' },
      { name: 'PHP', context: 'Server-side web scripting fundamentals' },
      { name: 'C++', context: 'Object-oriented & algorithmic problem solving' },
      { name: 'R', context: 'Statistical & analytical computing' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive layouts and component-based UI',
    iconName: 'Layout',
    accentColor: 'from-electric via-violetaccent to-accent',
    skills: [
      { name: 'React.js', context: 'Component architecture & state-driven UI' },
      { name: 'HTML5', context: 'Semantic document structure & accessibility' },
      { name: 'CSS3', context: 'Modern layouts, styling & responsive design' },
      { name: 'Bootstrap', context: 'Responsive grid systems & UI components' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Application routing, request handling & data processing',
    iconName: 'Server',
    accentColor: 'from-accent via-primary to-electric',
    skills: [
      {
        name: 'Flask',
        context: 'Python web application development & invoice extraction workflows',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Technologies',
    subtitle: 'Structured storage, queries & real-time workspace persistence',
    iconName: 'Database',
    accentColor: 'from-violetaccent via-electric to-primary',
    skills: [
      { name: 'MySQL', context: 'Relational database schema & SQL queries' },
      { name: 'Supabase', context: 'Backend services, auth & real-time workspace data' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'invoice-extraction',
    featured: true,
    type: 'Internship Project',
    organization: 'SraAI Enterprise Pvt. Ltd.',
    title: 'Purchase Bill and Sales Invoice Data Extraction System',
    overview:
      'A web-based application developed during my internship to extract relevant information from purchase bills and sales invoices for small businesses.',
    problem:
      'Small businesses often rely on manual entry to record details from purchase bills and sales invoices, which is time-consuming and repetitive.',
    technologies: ['Python', 'Flask'],
    features: [
      'Extracting relevant information from purchase bills',
      'Extracting information from sales invoices',
      'Simplifying invoice data collection workflows',
      'Helping reduce manual data entry through an easy-to-use interface',
    ],
    contribution:
      'Developed the web-based Python and Flask application for extracting bill and invoice details, focusing on simplifying invoice data collection and usability.',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'touchstone',
    featured: false,
    type: 'Academic Project',
    organization: 'Mount Carmel College',
    title: 'TouchStone – Buyer-Broker Deal Workspace',
    overview:
      'A web-based real estate platform connecting buyers and brokers through a shared workspace designed to simplify communication and deal coordination.',
    problem:
      'Real estate buyers and brokers frequently coordinate listings, interest updates, messages, and documents across scattered channels.',
    technologies: ['React.js', 'Supabase'],
    features: [
      'Property listings management and browsing',
      'Buyer interest tracking within the shared workspace',
      'Private chat for direct buyer-broker communication',
      'Document sharing and structured deal coordination',
    ],
    contribution:
      'Worked with React.js and Supabase to implement the frontend application interface and backend workspace functionality.',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'escape-room',
    featured: false,
    type: 'Academic Project',
    organization: 'Mount Carmel College',
    title: 'Escape Room Game',
    overview:
      'An interactive web-based game where players solve puzzles and complete challenges across multiple progressive stages.',
    problem:
      'Creating an engaging browser experience that encourages logical thinking and structured problem-solving through interactive stages.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Interactive web-based puzzles and challenges',
      'Multiple sequential stages to progress through',
      'Clues and activities designed for logical thinking',
      'Problem-solving focused gameplay flow',
    ],
    contribution:
      'Developed the interactive multi-stage web gameplay and designed clues and activities to encourage logical thinking and problem-solving.',
    githubUrl: '',
    liveUrl: '',
  },
];

export const EXPERIENCE = [
  {
    id: 'sraai-intern',
    role: 'App Developer / Python Developer Intern',
    company: 'SraAI Enterprise Pvt. Ltd.',
    duration: 'June 2026 – November 2026',
    type: 'Internship',
    stack: ['Python', 'Flask'],
    responsibilities: [
      'Developed a web-based Purchase Bill and Sales Invoice Data Extraction System for small businesses.',
      'Used Python and Flask to extract relevant information from purchase bills and sales invoices.',
      'Worked directly with purchase bill and sales invoice information structures.',
      'Helped simplify invoice data collection and contributed to reducing manual data entry.',
      'Contributed to building an easy-to-use application for invoice information processing.',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Mount Carmel College',
    period: '2027 (Expected)',
    scoreLabel: 'CGPA',
    scoreValue: '7.5',
    location: 'Bengaluru, India',
    current: true,
  },
  {
    id: '12th',
    degree: '12th Standard',
    institution: 'Vision PU College',
    period: '2024',
    scoreLabel: 'Percentage',
    scoreValue: '93%',
    location: 'Bengaluru, India',
    current: false,
  },
  {
    id: '10th',
    degree: '10th Standard',
    institution: 'JGRVK',
    period: '2022',
    scoreLabel: 'Percentage',
    scoreValue: '63%',
    location: 'Bengaluru, India',
    current: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'udemy-cn',
    title: 'Computer Networks Course',
    issuer: 'Udemy',
    category: 'Course Certification',
    date: 'Completed',
    description:
      'Structured coursework covering core computer networking fundamentals, protocols, and network communication concepts.',
  },
  {
    id: 'ic-2024',
    title:
      'International Conference on Emerging Trends in Research, Innovation and Entrepreneurship',
    issuer: 'Academic Conference Participation',
    category: 'Conference Participation',
    date: 'September 2024',
    description:
      'Participated in sessions exploring emerging trends across technology research, innovation, and entrepreneurship.',
  },
];

export const STRENGTHS = [
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    description: 'Willingness to acquire new skills and adapt to new technologies.',
    iconName: 'Zap',
  },
  {
    id: 'teamwork',
    title: 'Teamwork',
    description: 'Able to collaborate with others and contribute towards shared goals.',
    iconName: 'Users',
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Able to communicate and coordinate effectively with team members.',
    iconName: 'MessageSquare',
  },
  {
    id: 'responsibility',
    title: 'Responsibility',
    description: 'Honest, responsible and sincere towards assigned work.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description: 'Ready to learn, take up new challenges and improve continuously.',
    iconName: 'RefreshCw',
  },
];

export const LANGUAGES = [
  { name: 'English', level: 'Proficient' },
  { name: 'Kannada', level: 'Proficient' },
  { name: 'Tamil', level: 'Proficient' },
  { name: 'Hindi', level: 'Proficient' },
  { name: 'German', level: 'Basic' },
];
