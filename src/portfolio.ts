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
  shortName: string
  status: string
  intro: string
  stack: string[]
  details: { title: string; text: string }[]
  diagram?: string[]
  source?: string
  demoGuide?: string
}

export const projects: Project[] = [
  {
    id: 'support-intelligence',
    name: 'AI Support Intelligence',
    shortName: 'AI Support',
    status: 'Local demo',
    intro:
      'Support agents need to route tickets and answer from the right policy. I built a workflow that classifies requests, retrieves relevant policy, and drafts a reply for a human to approve.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'DistilBERT', 'MiniLM', 'FAISS'],
    source: 'https://github.com/pratikyelwande/ai-support-intelligence',
    demoGuide:
      'https://github.com/pratikyelwande/ai-support-intelligence/blob/main/docs/RELEASE.md#reproduce-the-demo',
    diagram: ['Classify intent', 'Retrieve policy', 'Human review'],
    details: [
      {
        title: 'Classify intent',
        text: 'I used TF-IDF as a baseline and DistilBERT to predict ticket intent. FastAPI applies routing rules and sends uncertain cases to the support queue.',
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
    intro:
      'Finding a film by genre can mean scrolling through hundreds of titles. This terminal tool ranks matches from a 1990–2026 catalog by rating or vote count.',
    stack: ['Python', 'pandas', 'IMDb public datasets'],
    details: [
      {
        title: 'How the ranking works',
        text: 'Enter a genre and optionally filter by release year, rating, votes, and runtime. Python and pandas filter and sort IMDb’s public data. The ranking uses your criteria without training a personalized model.',
      },
      {
        title: 'Data limits',
        text: 'Votes count ratings, not views. The datasets don’t include written reviews or current streaming availability. Seaborn analysis is planned.',
      },
    ],
  },
  {
    id: 'network-visualizer',
    name: 'Neural Network Visualizer & Trainer',
    shortName: 'Neural Network',
    status: 'In progress',
    intro:
      'Model code alone makes it hard to picture how a network fits together. I’m building a visual tool to make its structure and training behavior easier to follow.',
    stack: ['React', 'TypeScript', 'Canvas'],
    details: [
      {
        title: 'Design approach',
        text: 'My approach is to use TypeScript to describe the network, React to manage the interface, and Canvas to draw the layers and their connections. The goal is to relate changes during training to the network’s structure.',
      },
    ],
  },
]

export const skills = [
  ['Languages', 'Python, SQL, Java, JavaScript, TypeScript'],
  ['Data & ML', 'pandas, NumPy, scikit-learn, Matplotlib, Seaborn, PyTorch, TensorFlow'],
  ['Language AI', 'NLP, Transformers, LLMs, RAG'],
  ['Applications', 'React, FastAPI, Spring Boot, PostgreSQL, MongoDB'],
  ['Tools', 'Docker, Git, Linux'],
]
