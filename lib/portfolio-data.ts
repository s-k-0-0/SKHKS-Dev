export const profile = {
  name: 'Shree Krishna Hebbar K S',
  email: 'skhebbarkd799@gmail.com',
  playStoreEmail: 'skhks.dev@gmail.com',
  location: 'Bengaluru, India',
  linkedin: 'https://www.linkedin.com/in/shree-krishna-hebbar-k-s',
  github: 'https://github.com/s-k-0-0',
  playStore: 'https://play.google.com/store/apps/details?id=com.kax.rememberme',
  role: 'Native Android Engineer & Cloud Computing Student',
  summary:
    'I build native Android apps in Kotlin and Jetpack Compose, with a focus on optimized resource usage, system-level APIs, and real-time cloud backends. Currently pursuing an M.Sc. in Cloud Computing.',
} as const

type ProjectLink = { label: string; href: string }

export type Project = {
  name: string
  kind: string
  description: string
  highlights: string[]
  stack: string[]
  links: ProjectLink[]
  image?: { src: string; width: number; height: number }
  pageHref?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    name: 'Remember Me',
    kind: 'Android app · Google Play',
    description:
      'A local birthday reminder app. Birthdays, gift ideas, and notes live in a Room database for fully offline access. Exact notifications and 1, 3, or 7-day advance reminders are scheduled through AlarmManager, with boot and timezone receivers keeping them accurate.',
    highlights: [
      'Monthly calendar and timeline views',
      'Tailored wish templates, dark mode, and a custom sketch UI',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'Room', 'AlarmManager'],
    links: [{ label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.kax.rememberme' }],
    image: { src: '/images/remember-me-feature.png', width: 1024, height: 500 },
    featured: true,
  },
  {
    name: 'Across the Internet',
    kind: 'Android app · Link manager',
    description:
      'An offline-first link manager that saves links from any app in one tap, automatically sorts them, and makes them easy to find with offline full-text search.',
    highlights: ['One-tap saving and automatic sorting', 'Offline full-text search with no ads or account'],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Offline-first'],
    links: [{ label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.kax.across' }],
    pageHref: '/across-the-internet',
    featured: false,
  },
  {
    name: 'Focus Detox',
    kind: 'Android app · Digital wellness',
    description:
      'A digital wellness app that reduces screen time during focus sessions. It uses the AccessibilityService API to detect app switches and enforce session restrictions in real time, with a minimalist UI tuned for low background battery use.',
    highlights: ['Custom usage tracking and focus session timers'],
    stack: ['Kotlin', 'Coroutines', 'Jetpack Compose', 'MVVM', 'AccessibilityService'],
    links: [{ label: 'GitHub', href: 'https://github.com/s-k-0-0' }],
    featured: false,
  },
  {
    name: 'Optimus',
    kind: 'Android app · Fitness',
    description:
      'A mobile app connecting gym owners with fitness enthusiasts. It includes a secure QR-code attendance system and location-based gym discovery within a 2 km radius.',
    highlights: ['QR attendance check-in', 'Location-based gym discovery'],
    stack: ['Kotlin', 'Coroutines', 'Jetpack Compose', 'MVVM', 'Firebase', 'GCP'],
    links: [{ label: 'GitHub', href: 'https://github.com/s-k-0-0' }],
    featured: false,
  },
  {
    name: 'Learning Management System',
    kind: 'Web app · Multi-tenant',
    description:
      'A learning platform with zero-trust data access across PostgreSQL tables, so faculty only see the student records on their own rosters. University-wide mandates can be inherited by departmental courses, and remote code execution runs through rate-limited, sandboxed judge endpoints.',
    highlights: ['Row-level access policies', 'Sandboxed remote code execution with rate limits'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Supabase'],
    links: [{ label: 'GitHub', href: 'https://github.com/s-k-0-0' }],
    featured: false,
  },
] as const

export const skillGroups = [
  { label: 'Languages', items: ['Kotlin', 'Python', 'JavaScript'] },
  { label: 'Libraries & frameworks', items: ['Jetpack Compose', 'Retrofit', 'Picasso', 'Room', 'React'] },
  { label: 'Tools & platforms', items: ['Android Studio', 'Google Cloud Platform', 'Firebase', 'Git'] },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL', 'Room DB', 'SQL'] },
] as const

export const education = [
  {
    degree: 'Master of Science in Cloud Computing',
    school: 'S-VYASA Deemed to be University, Bengaluru',
    period: 'Sep 2025 – Sep 2027',
    detail: 'CGPA: 8.6',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'The National College (Autonomous), Jayanagar, Bengaluru',
    period: 'Sep 2022 – Sep 2025',
  },
] as const

export const certifications = [
  { name: 'Foundational C#', issuer: 'freeCodeCamp & Microsoft' },
  { name: 'Software Engineering Job Simulation', issuer: 'Electronic Arts · Forage' },
] as const

export const processSteps = [
  {
    title: 'Understand the problem',
    description:
      'Start with the real moment someone needs help, such as remembering a birthday or staying focused, and decide what the app must never get wrong.',
  },
  {
    title: 'Build for the device',
    description:
      'Use Kotlin, Jetpack Compose, and MVVM with coroutines and StateFlow. Keep data offline where possible and background work light on battery.',
  },
  {
    title: 'Ship and refine',
    description:
      'Release to Google Play, then tighten reliability, notifications, and UI based on how the app is actually used.',
  },
] as const
