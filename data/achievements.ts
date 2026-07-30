export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'award' | 'certification' | 'milestone' | 'education' | 'other';
  issuer?: string;
  link?: string;
  icon?: string;
}

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Dean\'s List (4/5 Semesters)',
    description: 'Consistently achieved academic excellence with CGPA 3.58 in Computer Science (Big Data Track)',
    date: '2021-2024',
    category: 'education',
    issuer: 'Universiti Teknologi MARA, Shah Alam'
  },
  {
    id: '2',
    title: 'Vice Chancellor\'s Award',
    description: 'Awarded for outstanding academic performance with CGPA 3.83 in Diploma in Computer Science',
    date: '2021',
    category: 'award',
    issuer: 'UiTM, Kuala Terengganu'
  },
  {
    id: '3',
    title: 'App Development with Swift Associate',
    description: 'Apple Inc. certification demonstrating proficiency in iOS app development using Swift',
    date: '2023',
    category: 'certification',
    issuer: 'Apple Inc.',
    link: 'https://developer.apple.com/certifications/'
  },
  {
    id: '4',
    title: 'SwiftUI Academy Program Graduate',
    description: 'Completed 18-day Apple curriculum-based iOS app development program',
    date: 'September 2023',
    category: 'education',
    issuer: 'Apple Developer Academy'
  },
  {
    id: '5',
    title: 'Team Leader - EcoBuddy App Development',
    description: 'Led a team to develop eco-tourism iOS app and mentored peers in SwiftUI development',
    date: 'September 2023',
    category: 'milestone',
    issuer: 'SwiftUI Academy Program'
  },
  {
    id: '6',
    title: 'Client Dashboard Delivery Record',
    description: 'Delivered a client-facing dashboard within days of onboarding at Credence TM',
    date: 'July 2025',
    category: 'milestone',
    issuer: 'Credence TM'
  },
  {
    id: '7',
    title: 'Volleyball Competition - 1st Place',
    description: 'First place achievement in UiTM volleyball competition',
    date: '2022',
    category: 'award',
    issuer: 'UiTM'
  },
  {
    id: '8',
    title: 'Volleyball Competition - 3rd Place',
    description: 'Third place achievement in UiTM volleyball competition',
    date: '2023',
    category: 'award',
    issuer: 'UiTM'
  },
  {
    id: '9',
    title: 'Taekwondo Black Belt (Dan 2)',
    description: 'Achieved second-degree black belt in Taekwondo with coaching experience',
    date: '2020',
    category: 'milestone',
    issuer: 'Malaysian Taekwondo Association'
  },
  {
    id: '10',
    title: 'Moderator - AI Industry Talk',
    description: 'Moderated virtual talk on "AI: Game Changer for Industries"',
    date: '2024',
    category: 'other',
    issuer: 'Industry Conference'
  },
  {
    id: '11',
    title: 'Multimedia Committee Member',
    description: 'Contributed to organizing and managing TM One Annual Dinner event',
    date: '2023',
    category: 'other',
    issuer: 'TM One'
  }
];
