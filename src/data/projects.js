// Replace these bracketed values and media paths with your own project details.
// An empty path (or a bracketed placeholder path) renders a designed fallback.
//
// Field reference:
//   name         — project title shown on the card
//   category     — short label, e.g. "Web App", "AI SaaS", "Client Website"
//   year         — e.g. "2026"
//   description  — concise one-line summary of the project and its value
//   technologies — array of tech tags, e.g. ["React", "Next.js", "Tailwind CSS"]
//   liveUrl      — full https:// URL to the live website (or leave bracketed)
//   githubUrl    — full https:// URL to the GitHub repo (or leave bracketed)
//   media        — { image: '/images/project-01.jpg', video: '', poster: '' }

export const projects = [
  {
    id: 'project-01',
    number: '01',
    name: '[PROJECT NAME]',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: '[ONE-LINE PROJECT DESCRIPTION]',
    technologies: ['React', 'Tailwind CSS'],
    liveUrl: '[LIVE URL]',
    githubUrl: '[GITHUB URL]',
    media: { image: '[IMAGE PATH]', video: '', poster: '' },
  },
  {
    id: 'project-02',
    number: '02',
    name: '[PROJECT NAME]',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: '[ONE-LINE PROJECT DESCRIPTION]',
    technologies: ['Next.js', 'TypeScript'],
    liveUrl: '[LIVE URL]',
    githubUrl: '[GITHUB URL]',
    media: { image: '[IMAGE PATH]', video: '', poster: '' },
  },
  {
    id: 'project-03',
    number: '03',
    name: '[PROJECT NAME]',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: '[ONE-LINE PROJECT DESCRIPTION]',
    technologies: ['Node.js', 'PostgreSQL'],
    liveUrl: '[LIVE URL]',
    githubUrl: '[GITHUB URL]',
    media: { image: '[IMAGE PATH]', video: '', poster: '' },
  },
  {
    id: 'project-04',
    number: '04',
    name: '[PROJECT NAME]',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: '[ONE-LINE PROJECT DESCRIPTION]',
    technologies: ['AI / LLM', 'Python'],
    liveUrl: '[LIVE URL]',
    githubUrl: '[GITHUB URL]',
    media: { image: '[IMAGE PATH]', video: '', poster: '' },
  },
  {
    id: 'project-05',
    number: '05',
    name: '[PROJECT NAME]',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: '[ONE-LINE PROJECT DESCRIPTION]',
    technologies: ['React', 'GSAP'],
    liveUrl: '[LIVE URL]',
    githubUrl: '[GITHUB URL]',
    media: { image: '[IMAGE PATH]', video: '', poster: '' },
  },
]

export function hasProjectValue(value) {
  return typeof value === 'string' && value.trim().length > 0 && !/^\[[^\]]+\]$/.test(value.trim())
}
