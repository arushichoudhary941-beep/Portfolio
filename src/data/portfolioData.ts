import { Project, SkillCategory, Certificate, Achievement, EducationItem, TrainingItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Arushi Choudhary',
  title: 'Agentic AI & Full-Stack Developer',
  headline: 'Transforming Healthcare & Real-Time Emergency Logistics through Autonomous AI Agents',
  bio: 'Computer Science undergraduate at Lovely Professional University, specializing in Agentic AI architectures, generative intelligence, and high-impact full-stack web applications. 1st Place Winner at the Fore School of Management International Hackathon and 3x Oracle Certified AI & Data Science Professional.',
  email: 'arushichoudhary941@gmail.com',
  phone: '+91-9801270611',
  location: 'Phagwara, Punjab / Dhanbad, Jharkhand, India',
  linkedin: 'https://www.linkedin.com/in/arushi-choudhary-184693356/',
  github: 'https://github.com/arushichoudhary941-beep',
  availableFor: 'AI Engineering Internships, Full-Stack Roles & Collaborative Research',
  stats: [
    { label: 'International Hackathon', value: '1st Place', subtext: 'Fore School of Management' },
    { label: 'Oracle Professional Certs', value: '3x', subtext: 'GenAI, AI & Data Science' },
    { label: 'Core AI Projects', value: '2+', subtext: 'Autonomous Agentic Systems' },
    { label: 'Students Mentored', value: '30+', subtext: 'Python & CyberSmart Training' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'sehat-ai',
    title: 'SehatAI',
    tagline: 'Autonomous Agentic AI Healthcare Assistant & Clinical Specialist Recommendation Engine',
    category: 'Agentic AI',
    timeline: 'Aug 2026 - Present',
    status: 'In Active Development',
    badge: 'Flagship Healthcare Agent',
    githubUrl: 'https://github.com/arushichoudhary941-beep',
    impactMetric: 'Trained on comprehensive clinical taxonomies to eliminate patient triage delays and connect symptoms directly with the right medical discipline.',
    overview: 'SehatAI is a next-generation agentic AI healthcare companion designed to bridge the accessibility barrier in modern medicine. By synthesizing patient reported symptoms, longitudinal medical history, and clinical reasoning models, it guides users to the most precise medical specialist while providing personalized preventive health guidance.',
    highlights: [
      'Developed a comprehensive agentic AI healthcare assistant trained on extensive medical data as an all-in-one health management tool.',
      'Core feature: Intelligent specialist doctor recommendation engine — analyzes patient symptoms and medical history to suggest the most relevant specialist for consultation.',
      'Engineered multi-agent symptom breakdown pipelines to eliminate misdirection and reduce barriers to timely expert care.',
      'Designed to reduce the barrier to quality healthcare by guiding users to the right medical professionals quickly and accurately.'
    ],
    techStack: ['React.js', 'Node.js', 'Python', 'MongoDB', 'Agentic AI', 'REST APIs', 'Tailwind CSS'],
    keyFeatures: [
      {
        title: 'Intelligent Specialist Recommendation',
        description: 'Translates unstructured natural language patient symptoms into clinical classification categories, pointing patients to Cardiologists, Neurologists, Dermatologists, Orthopedics, and more.',
        iconName: 'Stethoscope'
      },
      {
        title: 'Agentic Health Reasoning',
        description: 'Multi-step diagnostic agent evaluating severity, duration, lifestyle factors, and contraindications before synthesizing a safe preliminary triage report.',
        iconName: 'Brain'
      },
      {
        title: 'Unified Health Vault',
        description: 'MongoDB-backed encrypted record management for tracking medical history, prescriptions, and follow-up schedules.',
        iconName: 'Database'
      }
    ],
    architecturePoints: [
      'Frontend: Responsive React single-page UI with dynamic symptom questionnaires and real-time agent message streaming.',
      'Backend Orchestration: Node.js / Express API gateway coordinating medical history pipelines.',
      'Agent Engine: Python microservice processing symptom embeddings and multi-turn medical reasoning.',
      'Data Store: MongoDB document collection schema for patient symptom profiles and clinical specialist registries.'
    ],
    simulationType: 'sehat-ai'
  },
  {
    id: 'lifelink-ai',
    title: 'LifelinkAI',
    tagline: 'Autonomous Real-Time Blood Matching & Emergency Coordination System',
    category: 'Agentic AI',
    timeline: 'Sept 2025 – Nov 2025',
    status: 'Award Winner',
    badge: '🏆 1st Prize International Hackathon',
    githubUrl: 'https://github.com/arushichoudhary941-beep',
    impactMetric: 'Eliminated emergency response latency by automating donor geo-matching, ABO/Rh compatibility matrices, and real-time blood bank inventory requests.',
    overview: 'LifelinkAI is a mission-critical agentic system engineered to eradicate the lethal delays associated with blood unavailability during hospital emergencies. The system autonomously monitors blood bank inventory drops, runs instant ABO/Rh compatibility analysis, and dispatches targeted alerts to verified compatible donors within a localized radius.',
    highlights: [
      'Developed a fully agentic AI system to solve the critical problem of blood unavailability — intelligently connects patients in need with donors and nearby blood banks in real time.',
      'The AI autonomously identifies blood type matches, locates available donors, and coordinates urgent requests when blood banks report shortages.',
      'Won 1st Prize at the International Hackathon conducted by Fore School of Management for this solution addressing a real-world healthcare emergency gap.',
      'Constructed a reliable full-stack pipeline integrating OpenAI agent loops, MongoDB geospatial indexes, and automated notification triggers.'
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'OpenAI', 'Geospatial Indexing'],
    keyFeatures: [
      {
        title: 'Autonomous Compatibility Matching',
        description: 'Instant algorithmic matching based on strict universal donor/recipient medical protocols (O-, AB+, etc.) and patient urgency tiers.',
        iconName: 'Activity'
      },
      {
        title: 'Geospatial Donor Dispatch',
        description: 'Autonomous proximity routing finding active donors closest to the admitting hospital or blood bank.',
        iconName: 'MapPin'
      },
      {
        title: 'Shortage Predictive Coordination',
        description: 'Auto-detects low reserves in blood bank registries and dispatches proactive donation drives before acute crises arise.',
        iconName: 'ShieldAlert'
      }
    ],
    architecturePoints: [
      'Client: React with Tailwind CSS providing high-visibility emergency dispatch consoles for hospitals and donor check-ins.',
      'Server: Express.js server handling rapid Webhooks and verified emergency requests.',
      'Intelligence Layer: OpenAI-powered decision agent parsing emergency requests and orchestrating communication channels.',
      'Database: MongoDB with 2dsphere indexing for instantaneous location queries and donor availability flags.'
    ],
    simulationType: 'lifelink-ai'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'Code2',
    description: 'Core languages for systems programming, data structures, backend pipelines, and interactive web scripting.',
    skills: [
      { name: 'Python', highlight: true, level: 'Advanced' },
      { name: 'JavaScript (ES6+)', highlight: true, level: 'Advanced' },
      { name: 'TypeScript', highlight: true, level: 'Proficient' },
      { name: 'Java', highlight: false, level: 'Proficient' },
      { name: 'C++', highlight: false, level: 'Proficient' },
      { name: 'C', highlight: false, level: 'Proficient' },
      { name: 'SQL', highlight: false, level: 'Proficient' }
    ]
  },
  {
    title: 'Frameworks & Libraries',
    iconName: 'Layers',
    description: 'Modern frontend architectures, REST API engines, reactive state workflows, and agentic orchestration toolkits.',
    skills: [
      { name: 'React.js', highlight: true, level: 'Advanced' },
      { name: 'Node.js', highlight: true, level: 'Advanced' },
      { name: 'Express.js', highlight: true, level: 'Advanced' },
      { name: 'Tailwind CSS', highlight: true, level: 'Advanced' },
      { name: 'RESTful APIs', highlight: true, level: 'Advanced' },
      { name: 'HTML5 & CSS3', highlight: false, level: 'Advanced' },
      { name: 'LangChain & Agent Loops', highlight: true, level: 'Specialist' }
    ]
  },
  {
    title: 'Tools',
    iconName: 'Wrench',
    description: 'Developer environments, database stores, cloud infrastructure, and collaborative version control platforms.',
    skills: [
      { name: 'Git & GitHub', highlight: true, level: 'Advanced' },
      { name: 'MongoDB & Compass', highlight: true, level: 'Advanced' },
      { name: 'MySQL', highlight: false, level: 'Proficient' },
      { name: 'Oracle Cloud (OCI)', highlight: true, level: 'Certified' },
      { name: 'Postman API Client', highlight: true, level: 'Proficient' },
      { name: 'VS Code & DevTools', highlight: false, level: 'Advanced' },
      { name: 'Vite & npm', highlight: false, level: 'Advanced' }
    ]
  },
  {
    title: 'AI & Machine Learning',
    iconName: 'Cpu',
    description: 'Autonomous multi-agent architectures, LLM prompt engineering, and clinical medical decision algorithms.',
    skills: [
      { name: 'Agentic AI Systems', highlight: true, level: 'Specialist' },
      { name: 'Generative AI', highlight: true, level: 'Certified' },
      { name: 'AI Foundations Associate', highlight: true, level: 'Certified' },
      { name: 'Data Science Pipelines', highlight: true, level: 'Certified' },
      { name: 'Prompt Engineering', highlight: false, level: 'Advanced' },
      { name: 'Autonomous Emergency Triage', highlight: true, level: 'Specialist' }
    ]
  },
  {
    title: 'Professional & Soft Skills',
    iconName: 'Sparkles',
    description: 'High-pressure hackathon problem-solving, technical mentoring, leadership, and agile cross-functional collaboration.',
    skills: [
      { name: 'Problem Solving & Algorithms', highlight: true, level: 'Advanced' },
      { name: 'Rapid Hackathon Prototyping', highlight: true, level: 'Specialist' },
      { name: 'Technical Mentorship (WNS)', highlight: true, level: 'Proven' },
      { name: 'Cross-functional Collaboration', highlight: false, level: 'Advanced' },
      { name: 'Technical Documentation', highlight: false, level: 'Proficient' }
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'oracle-genai-pro',
    title: 'Generative AI Professional',
    issuer: 'Oracle',
    issuedDate: 'Oct 2025',
    badgeColor: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    topics: ['Large Language Models', 'Prompt Design & Fine-tuning', 'Vector Search & Embeddings', 'Enterprise AI Deployment'],
    iconName: 'Sparkles'
  },
  {
    id: 'oracle-ai-foundations',
    title: 'AI Foundations Associate',
    issuer: 'Oracle',
    issuedDate: 'Oct 2025',
    badgeColor: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300',
    topics: ['Machine Learning Foundations', 'Deep Learning & Neural Networks', 'Computer Vision & NLP', 'OCI AI Services'],
    iconName: 'Cpu'
  },
  {
    id: 'oracle-data-science-pro',
    title: 'Data Science Professional',
    issuer: 'Oracle',
    issuedDate: 'Oct 2025',
    badgeColor: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    topics: ['Predictive Modeling', 'Data Pipelines & Feature Engineering', 'Statistical Analysis', 'Model Evaluation & MLOps'],
    iconName: 'LineChart'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'fore-hackathon-1st',
    title: '1st Place Winner – International Hackathon',
    organization: 'Fore School of Management',
    location: 'New Delhi, India',
    date: 'Sept – Nov 2025',
    rank: '🏆 Global 1st Place',
    description: 'Secured 1st Place in an international-level hackathon organized by Fore School of Management, New Delhi, outperforming global participants through innovative AI-driven problem-solving, rapid prototyping, and high-impact technical execution.',
    impact: 'Architected LifelinkAI — an autonomous agentic network resolving critical hospital blood shortages through real-time donor dispatching.',
    tags: ['Agentic AI', 'Healthcare Innovation', 'Rapid Prototyping', '1st Prize']
  }
];

export const TRAINING_EXPERIENCE: TrainingItem[] = [
  {
    id: 'cyber-awareness-wns',
    role: 'Campaign Lead & Python Mentor',
    organization: 'Lovely Professional University | WNS Summer Campaign',
    period: 'Jun 2025 - Jul 2025',
    certificateNote: 'CyberSmart Certificate Facilitator',
    badge: 'Leadership & Mentorship',
    points: [
      'Led a Cyber Awareness Campaign under WNS, educating 30+ students on essential cybersecurity practices, threat defense, and responsible digital behavior.',
      'Mentored students in Python programming fundamentals and algorithmic problem-solving.',
      'Successfully facilitated the CyberSmart certification process, enabling 100% of participants to earn their recognized CyberSmart credentials.'
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'lpu-btech',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    period: 'Aug 2025 - Present',
    score: '7.02',
    scoreType: 'CGPA',
    highlights: [
      'Specializing in Artificial Intelligence, Distributed Systems, and Modern Full-Stack Development.',
      'Active developer in hackathons, university coding initiatives, and peer technical workshops.'
    ]
  },
  {
    id: 'de-nobili-12th',
    institution: 'De Nobili School',
    location: 'Dhanbad, Jharkhand',
    degree: 'Higher Secondary Education (Class XII)',
    field: 'Science Stream (Physics, Chemistry, Mathematics, Computer Science)',
    period: 'May 2023 - Mar 2025',
    score: '72.8%',
    scoreType: 'Percentage',
    highlights: ['Strong foundation in analytical mathematics, physics, and computer science fundamentals.']
  },
  {
    id: 'de-nobili-10th',
    institution: 'De Nobili School',
    location: 'Dhanbad, Jharkhand',
    degree: 'Secondary Education (Class X)',
    period: 'Jun 2022 - Mar 2023',
    score: '83.5%',
    scoreType: 'Percentage',
    highlights: ['Graduated with distinction and excellence in science and mathematics.']
  }
];
