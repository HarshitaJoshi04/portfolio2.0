import playroom from "../../dist/assets/playroom.png";
import playroom1 from "../../dist/assets/playroom.mp4";
import clothingbrand from "../../dist/assets/clothing-brand.png";
import clothingbrand1 from "../../dist/assets/clothing-brand.mp4";


export const projects = [
  {
    id: "project-01",
    number: "01",
    name: "Playroom",
    category: "Web Development",
    description: "A modern, interactive web experience with a playful visual identity.",
    technologies: ["React", "Tailwind CSS"],
    liveUrl: "https://playroom-peach.vercel.app/",
    media: {
      image: playroom,
      video: playroom1,
    },
  },
  {
    id: 'project-02',
    number: '02',
    name: 'Clothing-Store',
    category: 'Web Development',
    description: 'A modern, interactive web experience for a clothing brand.',
    technologies: ['React.js', 'Tailwind CSS', 'Node.js','javascript'],
    liveUrl: 'https://clothing-brand-gray.vercel.app/#shop',
   
    media: { image: clothingbrand, video:clothingbrand1 ,  },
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
