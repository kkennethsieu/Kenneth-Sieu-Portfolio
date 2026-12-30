// Everything you'd want to edit lives here.
// Anything set to null stays hidden on the live site.
// In development it shows up as a dashed placeholder, and `npm run check` lists it.

export const links = {
  email: "sieukenneth@gmail.com",
  linkedin: "https://www.linkedin.com/in/kenneth-sieu/",
  resume: "/resume.pdf",
  github: 'https://github.com/kkennethsieu',
}

export const hero = {
  title: 'I used to make films. Now I make apps.',
  intro:
    `I'm a software engineer who builds iPhone apps and the backends behind them. I'm graduating in January 2027 and looking for a new grad role in LA, SF, New York or Seattle.`,
}

const SCOUT_APP_STORE = 'https://apps.apple.com/us/app/scout-photo-locations/id6781030287'

// The timeline plays these in order, except any with `onTimeline: false`.
// `media` is the file name to use in src/media.
// `appStore` adds the button in the intro and the link in Selected work. null means coming soon.
export const projects = [
  {
    id: 'scout',
    name: 'Scout',
    short: 'Scout',
    kind: 'iOS, live',
    color: '#d9a441',
    line: 'Photo spots, down to where to stand. Live on the App Store.',
    stack: 'SwiftUI, MapKit, FastAPI, Cloud Run',
    media: 'timeline-scout',
    title: 'Scout finds the exact spot to stand',
    appStore: SCOUT_APP_STORE,
    links: [{ label: 'GitHub', href: 'https://github.com/kkennethsieu/Scout-Overview' }],
  },
  {
    id: 'halvsy',
    name: 'Halvsy',
    short: 'Halvsy',
    kind: 'iOS',
    color: '#7fb095',
    line: 'Scan the receipt, tap who had what, done.',
    stack: 'SwiftUI, Vision, SwiftData',
    media: 'timeline-halvsy',
    title: 'Halvsy splits the bill by who had what',
    appStore: null, // paste the App Store link here when it's live
    links: [{ label: 'GitHub', href: 'https://github.com/kkennethsieu/halvsy' }],
  },
  {
    id: 'scenerio',
    name: 'Scenerio',
    short: 'Scenerio',
    kind: 'Web, AI',
    color: '#c4839f',
    line: 'An AI video editor you give notes to. Hackathon winner.',
    stack: 'React, FastAPI, Gemini, FFmpeg',
    media: 'timeline-scenerio',
    title: 'Scenerio takes notes like an editor',
    links: [{ label: 'GitHub', href: 'https://github.com/chengenli9/BeaverHacks2026' }],
  },
  {
    id: 'stride',
    name: 'Stride',
    short: 'Stride',
    kind: 'iOS',
    color: '#6f9fc8',
    line: "A run tracker that keeps working when your signal doesn't.",
    stack: 'SwiftUI, SwiftData, HealthKit, Node.js',
    media: 'timeline-stride',
    title: 'Stride keeps every run, signal or not',
    links: [{ label: 'GitHub', href: 'https://github.com/kkennethsieu/stride-app' }],
  },
  {
    id: 'beaver',
    name: 'Little Beaver Tracker',
    short: 'Beaver',
    kind: 'React Native',
    color: '#9d8fc7',
    line: 'Say "Hey Beaver" and the app starts listening, on iPhone and Android.',
    stack: 'React Native, Expo, native Swift module',
    media: 'timeline-beaver',
    onTimeline: false, // delete this line to put it back
    title: 'Little Beaver Tracker listens for its name',
    links: [{ label: 'GitHub', href: 'https://github.com/Socramf97/little-beaver-tracker' }],
  },
]

// Optional text under carousel slides, by file name without the extension.
export const captions = {
  'scenerio-clip': 'The AI suggests cuts. You approve or reject each one.',
  'scenerio-clip-2': 'Gemini reviewing a finished render',
  'scenerio-clip-3': 'All your projects in one place',
  'beaver-screens': 'It asks which baby, then logs it',
  'scout-trailer': 'Browse spots, see the details, find them on the map',
  'scout-trailer-2': 'The trailer',
  'scout-trailer-3': 'Picking a spot, then looking around it',
  'halvsy-screens': 'Scan it, tap who had what, see the totals',
  'halvsy-screens-2': 'Splitting a real receipt, sped up',
  'stride-screens': 'Welcome, run summary and weekly activity',
  'stride-screens-2': 'A one-mile run, sped up',
}

export const about = {
  title: "I didn't start in software",
  bio: [
    'I went to school to become a physical therapist, then started a wedding film business and shot for 20+ clients. I wanted work with creative freedom and real problems to solve. Building apps gave me both.',
    "I learned each one the same way: start from zero, break it into small pieces and keep going until it works. That's still how I build.",
    "When I'm not coding, I'm snowboarding, hiking or at a music festival.",
  ],
}

// dates: for example '2019 to 2021'
// lesson: one true sentence about what you took from it
export const path = [
  {
    title: 'Kinesiology, Cal State Fullerton',
    detail: 'Worked as a physical therapy aide and did a few PT internships.',
    dates: "2019 - 2023",
    color: '#7fb095',
  },
  {
    title: 'Founder, Envision Media Films',
    detail: 'Wedding films for 20+ clients, from booking to final delivery. Every one meant turning loose feedback into a finished film.',
    dates: "2020 - Present",
    color: '#6f9fc8',
  },
  {
    title: 'Hartbeat Productions',
    detail: '20+ behind-the-scenes, podcast and promo videos, working with producers, talent and crew.',
    dates: "2023 - 2024",
    color: '#c4839f',
  },
  {
    title: 'Computer science, Oregon State',
    detail: '4.0 GPA and one app live on the App Store. Graduated December 2026.',
    dates: "2025 - 2026",
    color: '#d9a441',
  },
]
