export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  type: 'full-time' | 'internship' | 'program' | 'freelance';
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
}

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Data Analyst Protégé',
    company: 'Credence TM',
    location: 'TTDI, Selangor',
    period: 'Jul 2025 – Present',
    type: 'full-time',
    description: 'Developing and deploying interactive dashboards while transitioning client reporting from traditional tools to modern web solutions.',
    responsibilities: [
      'Developed and deployed interactive dashboards using Next.js, React.js, Recharts, FastAPI, and PostgreSQL',
      'Transitioned client reporting from Tableau into real-time, accessible web solutions',
      'Regularly presented dashboards and AI-driven features in client and stakeholder meetings',
      'Delivered a client-facing dashboard within days of onboarding'
    ],
    technologies: ['Next.js', 'React.js', 'Recharts', 'FastAPI', 'PostgreSQL', 'Tableau', 'Data Visualization'],
    achievements: [
      'Able to significantly reduce the cost of dashboard development',
      'Successfully transitioned multiple clients from Tableau to web-based solutions'
    ]
  },
  {
    id: '2',
    title: 'OGSE Technology Intern',
    company: 'MPRC (Malaysian Petroleum Resources Corporation)',
    location: 'Kuala Lumpur, Wilayah Persekutuan',
    period: 'Mar 2025 – Jun 2025',
    type: 'internship',
    description: 'Focused on data collection, cleaning, and web content management while collaborating with various stakeholders.',
    responsibilities: [
      'Collected and cleaned datasets via web scraping and integration',
      'Automated data validation using Python, reducing manual errors',
      'Maintained web content with WordPress',
      'Collaborated with universities, agencies, and industry partners'
    ],
    technologies: ['Python', 'Web Scraping', 'Selenium','BeautifulSoup','Data Validation', 'WordPress', 'Data Integration'],
    achievements: [
      'Collected data from 3,000+ companies',
      'Reduced manual data validation errors through automation',
      'Gave the company a fresh idea to solve their data problems'
    ]
  },
  {
    id: '3',
    title: 'Data Analyst Intern',
    company: 'TM One',
    location: 'TTDI, Selangor',
    period: 'Sep 2022 – Feb 2023',
    type: 'internship',
    description: 'Built interactive dashboards and automated workflows while gaining experience in data analytics and visualization.',
    responsibilities: [
      'Built interactive Tableau dashboards and integrated them into a ReactJS platform',
      'Automated workflows with Python, Selenium, and Puppeteer',
      'Assisted with data cleaning, transformation, and validation for analytics projects',
      'Contributed to multimedia committee for company events'
    ],
    technologies: ['Tableau', 'ReactJS', 'Python', 'Selenium', 'Puppeteer', 'Data Analytics'],
    achievements: [
      'Successfully integrated Tableau dashboards into ReactJS platform',
      'Automated multiple data workflows reducing manual processing time'
    ]
  },
  {
    id: '4',
    title: 'Participant & Peer Mentor',
    company: 'SwiftUI Academy Program',
    location: 'STDC, Shah Alam',
    period: 'Sep 2023',
    type: 'program',
    description: 'Completed intensive Apple curriculum-based iOS app development program while leading team projects and mentoring peers.',
    responsibilities: [
      'Completed an 18-day Apple curriculum-based iOS app development program',
      'Led a team to develop  an iOS app for eco-tourism',
      'Mentored peers in debugging and troubleshooting SwiftUI code',
      'Collaborated in agile development environment'
    ],
    technologies: ['SwiftUI', 'iOS Development', 'Core Data', 'MapKit', 'Team Leadership'],
    achievements: [
      'Successfully led team development of an iOS app',
      'Earned App Development with Swift Associate certification',
      'Mentored multiple peers in SwiftUI development'
    ]
  }
];
