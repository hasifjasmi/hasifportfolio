export interface Skill {
  id: string;
  name: string;
  category: 'programming' | 'frameworks' | 'data' | 'tools' | 'soft' | 'other';
  level: number; // 1-100
  icon?: string;
  description?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skills: Skill[] = [
  // Programming Languages
  {
    id: '1',
    name: 'Python',
    category: 'programming',
    level: 95,
    icon: '🐍',
    description: 'Advanced Python for data analysis, automation, and web development'
  },
  {
    id: '2',
    name: 'SQL',
    category: 'programming',
    level: 90,
    icon: '🗃️',
    description: 'Complex queries, optimization, and database design'
  },
  {
    id: '3',
    name: 'JavaScript/TypeScript',
    category: 'programming',
    level: 90,
    icon: '⚡',
    description: 'Modern JavaScript and TypeScript for full-stack development'
  },
  {
    id: '4',
    name: 'Swift',
    category: 'programming',
    level: 80,
    icon: '🍎',
    description: 'iOS app development with SwiftUI and UIKit'
  },
  {
    id: '5',
    name: 'Java',
    category: 'programming',
    level: 75,
    icon: '☕',
    description: 'Object-oriented programming and enterprise applications'
  },
  {
    id: '6',
    name: 'PHP',
    category: 'programming',
    level: 70,
    icon: '🐘',
    description: 'Server-side web development and API creation'
  },
  {
    id: '7',
    name: 'C++',
    category: 'programming',
    level: 65,
    icon: '⚙️',
    description: 'Systems programming and algorithm implementation'
  },

  // Frameworks & Libraries
  {
    id: '8',
    name: 'Next.js',
    category: 'frameworks',
    level: 95,
    icon: '▲',
    description: 'Full-stack React framework with SSR and API routes'
  },
  {
    id: '9',
    name: 'React.js',
    category: 'frameworks',
    level: 95,
    icon: '⚛️',
    description: 'Modern React with hooks, context, and component patterns'
  },
  {
    id: '10',
    name: 'SwiftUI',
    category: 'frameworks',
    level: 85,
    icon: '📱',
    description: 'Declarative UI framework for iOS development'
  },
  {
    id: '11',
    name: 'FastAPI',
    category: 'frameworks',
    level: 80,
    icon: '🚀',
    description: 'High-performance Python API framework'
  },

  // Data & Analytics
  {
    id: '12',
    name: 'Tableau',
    category: 'data',
    level: 90,
    icon: '📊',
    description: 'Advanced data visualization and business intelligence'
  },
  {
    id: '13',
    name: 'PowerBI',
    category: 'data',
    level: 90,
    icon: '📈',
    description: 'Microsoft business analytics and reporting platform'
  },
  {
    id: '14',
    name: 'PostgreSQL',
    category: 'data',
    level: 85,
    icon: '🐘',
    description: 'Advanced relational database management and optimization'
  },
  {
    id: '15',
    name: 'Data Analysis',
    category: 'data',
    level: 95,
    icon: '🔍',
    description: 'Statistical analysis, data cleaning, and insights generation'
  },

  // Tools & Technologies
  {
    id: '16',
    name: 'Selenium',
    category: 'tools',
    level: 85,
    icon: '🤖',
    description: 'Web automation and testing frameworks'
  },
  {
    id: '17',
    name: 'Puppeteer',
    category: 'tools',
    level: 85,
    icon: '🎭',
    description: 'Headless browser automation and web scraping'
  },
  {
    id: '18',
    name: 'Firebase',
    category: 'tools',
    level: 80,
    icon: '🔥',
    description: 'Backend-as-a-service platform for mobile and web apps'
  },
  {
    id: '19',
    name: 'WordPress',
    category: 'tools',
    level: 75,
    icon: '📝',
    description: 'Content management and website development'
  },
  {
    id: '20',
    name: 'Adobe Creative Suite',
    category: 'tools',
    level: 70,
    icon: '🎨',
    description: 'Design tools for graphics, video, and web content'
  },

  // Soft Skills
  {
    id: '21',
    name: 'Leadership',
    category: 'soft',
    level: 90,
    icon: '👑',
    description: 'Team leadership and project management experience'
  },
  {
    id: '22',
    name: 'Mentoring',
    category: 'soft',
    level: 85,
    icon: '🧑‍🏫',
    description: 'Peer mentoring and knowledge sharing'
  },
  {
    id: '23',
    name: 'Problem Solving',
    category: 'soft',
    level: 95,
    icon: '🧩',
    description: 'Analytical thinking and creative solution development'
  },
  {
    id: '24',
    name: 'Communication',
    category: 'soft',
    level: 90,
    icon: '💬',
    description: 'Technical presentation and stakeholder engagement'
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming Languages',
    skills: skills.filter(skill => skill.category === 'programming')
  },
  {
    name: 'Frameworks & Libraries',
    skills: skills.filter(skill => skill.category === 'frameworks')
  },
  {
    name: 'Data & Analytics',
    skills: skills.filter(skill => skill.category === 'data')
  },
  {
    name: 'Tools & Technologies',
    skills: skills.filter(skill => skill.category === 'tools')
  },
  {
    name: 'Soft Skills',
    skills: skills.filter(skill => skill.category === 'soft')
  },
];
