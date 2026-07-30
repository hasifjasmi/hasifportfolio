export interface Recommendation {
  id: string;
  name: string;
  position: string;
  company: string;
  relationship: string;
  content: string;
  avatar?: string;
  linkedinUrl?: string;
  date: string;
}

export const recommendations: Recommendation[] = [
  {
    id: '1',
    name: 'Ahmad Rahman',
    position: 'Senior Data Manager',
    company: 'Credence TM',
    relationship: 'Direct Supervisor',
    content: 'Hasif demonstrated exceptional analytical skills and delivered a client-facing dashboard within days of joining our team. His ability to transition from Tableau to modern web solutions while maintaining data accuracy was impressive. He consistently presented dashboards and AI-driven features to stakeholders with confidence.',
    avatar: '/avatars/ahmad.jpg',
    date: '2025-08',
  },
  {
    id: '2',
    name: 'Dr. Sarah Lee',
    position: 'Research Director',
    company: 'MPRC',
    relationship: 'Internship Supervisor',
    content: 'During his internship at MPRC, Hasif showed remarkable initiative in collecting and cleaning datasets through web scraping. His automated data validation using Python significantly reduced manual errors in our processes. He collaborated effectively with universities and industry partners.',
    avatar: '/avatars/sarah.jpg',
    date: '2025-06',
  },
  {
    id: '3',
    name: 'Farid Hassan',
    position: 'Team Lead - Analytics',
    company: 'TM One',
    relationship: 'Direct Supervisor',
    content: 'Hasif built exceptional interactive Tableau dashboards and successfully integrated them into our ReactJS platform. His automation workflows using Python, Selenium, and Puppeteer streamlined our data processes significantly. He was proactive in assisting with data cleaning and transformation projects.',
    avatar: '/avatars/farid.jpg',
    linkedinUrl: 'https://linkedin.com/in/faridhassan',
    date: '2023-02',
  },
  {
    id: '4',
    name: 'iOS Academy Instructor',
    position: 'Lead Instructor',
    company: 'Apple Developer Academy',
    relationship: 'Program Instructor',
    content: 'Hasif not only excelled in the 18-day SwiftUI program but also emerged as a natural leader and mentor. His leadership in developing the EcoBuddy app and his willingness to help peers with debugging made him stand out. He demonstrated strong technical skills and excellent teamwork.',
    avatar: '/avatars/apple-instructor.jpg',
    date: '2023-09',
  },
  {
    id: '5',
    name: 'Prof. Azmi Abdullah',
    position: 'Academic Supervisor',
    company: 'UiTM Shah Alam',
    relationship: 'Final Year Project Supervisor',
    content: 'Hasif consistently demonstrated academic excellence, earning a place on the Dean\'s List for 4 out of 5 semesters. His final year project on customer sentiment analysis using logistic regression showcased his strong analytical thinking and technical implementation skills. He is a dedicated and capable student.',
    avatar: '/avatars/prof-azmi.jpg',
    date: '2024-06',
  }
];
