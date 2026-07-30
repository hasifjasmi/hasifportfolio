export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  category: 'web' | 'mobile' | 'desktop' | 'ai' | 'other';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Customer Sentiment Analysis (FYP)',
    description: 'Advanced sentiment analysis system using logistic regression',
    longDescription: 'Developed a comprehensive sentiment analysis system using logistic regression with interactive dashboard for real-time insights and PowerBI API integration. The system processes customer feedback and provides actionable insights for business decision-making.',
    technologies: ['Python', 'Logistic Regression', 'Next.js', 'PowerBI API', 'Machine Learning', 'Data Visualization'],
    image: '/projects/sentiment-analysis.jpg',
    category: 'ai',
    featured: true,
  },
  {
    id: '2',
    title: 'Interactive Dashboards (Credence TM)',
    description: 'Real-time client-facing dashboards with automated pipelines',
    longDescription: 'Developed and deployed interactive dashboards using Next.js, React.js, Recharts, FastAPI, and PostgreSQL. Successfully transitioned client reporting from Tableau into real-time, accessible web solutions. Delivered client-facing dashboard within days of onboarding.',
    technologies: ['Next.js', 'React.js', 'Recharts', 'FastAPI', 'PostgreSQL', 'Data Visualization'],
    image: '/projects/credence-dashboard.jpg',
    category: 'web',
    featured: true,
  },
  {
    id: '3',
    title: 'OGSE Companies Data Collection',
    description: 'Comprehensive data collection system for 3,000+ companies',
    longDescription: 'Built a comprehensive data collection system that scraped 3,000+ companies data with automated validation and cleaning processes. Implemented web scraping techniques using Python, Selenium, and Puppeteer with robust error handling and data quality assurance.',
    technologies: ['Python', 'Selenium', 'Puppeteer', 'Web Scraping', 'Data Validation', 'ETL'],
    image: '/projects/ogse-scraping.jpg',
    category: 'other',
    featured: true,
  },
  {
    id: '4',
    title: 'EcoBuddy iOS App',
    description: 'SwiftUI-based eco-tourism application',
    longDescription: 'Led a team to develop EcoBuddy, an iOS app for eco-tourism during the SwiftUI Academy Program. The app features location-based eco-friendly activities, sustainability tracking, and community features. Mentored peers in debugging and SwiftUI development.',
    technologies: ['SwiftUI', 'iOS Development', 'Core Data', 'MapKit', 'Team Leadership'],
    image: '/projects/ecobuddy.jpg',
    category: 'mobile',
    featured: true,
  },
  {
    id: '5',
    title: 'Budget Allocation & Tracking Web App',
    description: 'Full-stack budget management with Google Sheets integration',
    longDescription: 'Developed a comprehensive budget management application with Google Sheets integration for seamless data synchronization. Features include expense categorization, budget alerts, and financial reporting with real-time updates.',
    technologies: ['PHP', 'Next.js', 'Google Sheets API', 'JavaScript', 'MySQL'],
    image: '/projects/budget-tracker.jpg',
    category: 'web',
    featured: false,
  },
  {
    id: '6',
    title: 'BillBuddy Web App',
    description: 'Smart expense tracking with OCR receipt scanning',
    longDescription: 'Built a smart expense tracking application with upcoming OCR receipt scanning feature for automated expense logging. The app provides intelligent categorization, spending insights, and budget recommendations.',
    technologies: ['Next.js', 'OCR Technology', 'TypeScript', 'Database', 'Image Processing'],
    image: '/projects/billbuddy.jpg',
    category: 'web',
    featured: false,
  },
  {
    id: '7',
    title: 'MealPlanner Pro',
    description: 'Comprehensive meal planning with nutritional analysis',
    longDescription: 'Developed a comprehensive meal planning system with calorie tracking, BMI calculator, and nutritional analysis features. Includes meal recommendations, shopping list generation, and dietary goal tracking.',
    technologies: ['Java JSP', 'JDBC', 'MySQL', 'Bootstrap', 'Nutritional API'],
    image: '/projects/mealplanner.jpg',
    category: 'web',
    featured: false,
  },
];
