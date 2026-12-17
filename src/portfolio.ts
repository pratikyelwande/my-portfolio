// Leave an optional contact value empty to omit that link.
// A local PDF goes in public/ with a relative URL here, e.g. './resume.pdf'.
export const contact = {
  github: 'https://github.com/pratikyelwande',
  linkedin: 'https://www.linkedin.com/in/pratik-yelwande/',
  email: 'yelwandepratik11@gmail.com',
  phone: '+91 98501 12801',
  resume: '',
}

export type Project = {
  id: string
  name: string
  shortName?: string
  status: string
  intro: string
  stack: string[]
  details: { title: string; text: string }[]
  diagram?: string[]
  source: string
  demoGuide?: string
}

export const projects: Project[] = [
  {
    id: 'support-intelligence',
    name: 'AI Support Intelligence',
    shortName: 'AI Support',
    status: 'Local demo',
    intro:
      'I built a tool that routes support tickets, finds relevant policies, and drafts replies for agents to approve.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'DistilBERT', 'MiniLM', 'FAISS'],
    source: 'https://github.com/pratikyelwande/ai-support-intelligence',
    demoGuide:
      'https://github.com/pratikyelwande/ai-support-intelligence/blob/main/docs/RELEASE.md#reproduce-the-demo',
    diagram: ['Classify intent', 'Retrieve policy', 'Human review'],
    details: [
      {
        title: 'Classify intent',
        text: 'I used TF-IDF as a baseline and DistilBERT with PyTorch to predict ticket intent. FastAPI applies routing rules and sends uncertain cases to the support queue.',
      },
      {
        title: 'Retrieve policy',
        text: 'MiniLM turns policy passages into vectors. FAISS finds candidates for a cited draft. If no passage supports an answer, the ticket goes to manual review.',
      },
      {
        title: 'Keep agents in control',
        text: 'Agents review the citation and can edit or reject the draft in React. A person approves each reply before it goes out. PostgreSQL stores tickets, policies, and messages.',
      },
      {
        title: 'Verification',
        text: 'GitHub release checks passed and I rehearsed the demo locally. Public deployment is unverified.',
      },
    ],
  },
  {
    id: 'movie-recommender',
    name: 'IMDb Genre Movie Recommender',
    shortName: 'IMDb',
    status: 'In progress',
    source: 'https://github.com/pratikyelwande/imdb-movie-recommender',
    intro:
      'A perfect score from a handful of votes can be misleading. This picker ranks films by genre and gives more weight to ratings backed by more votes.',
    stack: ['Python', 'pandas', 'Next.js', 'TypeScript', 'Seaborn'],
    details: [
      {
        title: 'From IMDb data to a shortlist',
        text: 'pandas joins IMDb’s public datasets into a 1990–2026 catalog. The adjusted score pulls ratings toward the catalog average when a film has few votes. The Next.js interface reads exported picks. In the terminal, you can filter by year, rating, votes, and runtime or sort by highest rating or most votes.',
      },
      {
        title: 'What the data shows',
        text: 'The analysis script uses Seaborn and Matplotlib to compare ratings and vote counts. Votes count ratings, not views. The data excludes written reviews and streaming availability. The ranking uses explicit criteria without a personalized model.',
      },
    ],
  },
  {
    id: 'billboard-rental',
    name: 'Billboard Rental Services',
    shortName: 'Billboard',
    status: 'Source available',
    source: 'https://github.com/pratikyelwande/Billboard',
    intro:
      'A rental platform where owners submit billboard listings, admins review them, and advertisers request dates and offer a price.',
    stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    details: [
      {
        title: 'Separate approvals and bookings',
        text: 'The React dashboards give owners and admins different views of the same listings. Express handles requests, while Prisma keeps listing approval and booking status separate in PostgreSQL. An approved listing can still have a pending booking.',
      },
    ],
  },
  {
    id: 'erozgaar',
    name: 'eRozgaar Connect',
    status: 'Source available',
    source: 'https://github.com/pratikyelwande/erozgaar',
    intro:
      'A local jobs portal for workers and employers. Village coordinators can help people register and match workers to available jobs.',
    stack: ['React', 'Redux Toolkit', 'Spring Boot', 'JPA', 'MySQL'],
    details: [
      {
        title: 'A view for each role',
        text: 'React Router separates the worker, provider, coordinator, and admin screens. Providers post their requirements, and coordinators handle assignments. The Java backend uses Spring Boot with Spring Data JPA and MySQL.',
      },
    ],
  },
  {
    id: 'system-monitor',
    name: 'Automated System Monitor',
    status: 'Source available',
    source: 'https://github.com/pratikyelwande/Automated_Survellience_System',
    intro:
      'A Python utility for checking a computer without watching a live dashboard. It records CPU, memory, network, and process activity and emails a report.',
    stack: ['Python', 'psutil', 'schedule', 'smtplib'],
    details: [
      {
        title: 'From a snapshot to an inbox',
        text: 'The scheduler runs checks at set intervals. psutil collects system counters and details for running processes. Each run writes a timestamped log, which the mail module attaches to an SMTP message.',
      },
    ],
  },
]

export const inProgress = {
  id: 'network-visualizer',
  name: 'Neural Network Visualizer & Trainer',
  text: 'I’m working on a visual guide to network structure and training behavior. My approach uses TypeScript to describe the network, React for the controls, and Canvas to draw the layers and connections.',
}

export const skills = [
  ['Languages', 'Python, SQL, Java, JavaScript, TypeScript'],
  ['Data & analysis', 'pandas, NumPy, scikit-learn, Matplotlib, Seaborn'],
  ['AI & retrieval', 'PyTorch, TensorFlow, NLP, Transformers, LLMs, RAG, FAISS'],
  ['Frontend', 'React, Next.js, Redux Toolkit, Material UI, Tailwind CSS, Three.js'],
  ['APIs & databases', 'FastAPI, Express, Spring Boot, Prisma, PostgreSQL, MySQL, MongoDB'],
  ['Development tools', 'Git, Linux, Docker, Vite, GitHub Actions'],
]
