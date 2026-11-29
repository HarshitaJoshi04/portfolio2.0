import playroom from "../assets/playroom.png";
import playroom1 from "../assets/playroom.mp4";
import clothingbrand from "../assets/clothing-brand.png";
import clothingbrand1 from "../assets/clothing-brand.mp4";
import invoice from "../assets/invoice.png";
import invoice1 from "../assets/invoice.mp4";
import kzEdxPoster from "../assets/kzEdxPoster.png";
export const projects = [
    {
    id: 'project-01',
    number: '01',
    name: 'Invoice Automation',
    category: '[CATEGORY]',
    year: '[YEAR]',
    description: 'A interactive web experience for automating invoice generation and management.',
    technologies: ['Next.js', 'Node.js', , 'MongoDB','n8n'],
    liveUrl: 'https://ai-invoice-fv19.onrender.com',
    media: { image: invoice, video: invoice1 },
  },
  {
    id: "project-02",
    number: "02",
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
    id: 'project-03',
    number: '03',
    name: 'Clothing-Store',
    category: 'Web Development',
    description: 'A modern, interactive web experience for a clothing brand.',
    technologies: ['React.js', 'Tailwind CSS', ,'javascript'],
    liveUrl: 'https://clothing-brand-gray.vercel.app/#shop',
   
    media: { image: clothingbrand, video:clothingbrand1 ,  },
  },

  
{
  id: 'project-04',
  number: '04',
  name: 'KZ EDX Pro',
  category: 'Product Campaign / Graphic Design',
  year: '2026',
  description: 'A product campaign concept for the KZ EDX Pro in-ear monitors. I photographed the earphones in warm, directional light and designed a minimalist editorial poster around the tagline "Hear every detail."',
  technologies: ['Canva', 'Product Photography'],
  liveUrl: '',
  media: { image: kzEdxPoster, video: '', poster: '' },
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
