import playroom from "../assets/playroom.png";
import playroom1 from "../assets/playroom.mp4";
import clothingbrand from "../assets/clothing-brand.png";
import clothingbrand1 from "../assets/clothing-brand.mp4";
import invoice from "../assets/invoice.png";
import invoice1 from "../assets/invoice.mp4";
import personalExpense from "../assets/personal-expense.png";
import personalExpense1 from "../assets/personal-expense.mp4";
import clickMe1 from "../assets/clickMe.mp4";
import clickMe from "../assets/clickMe.png";
export const projects = [
  {
    id: 'project-01',
    number: '01',
    name: 'Invoice Automation',
    category: 'Full-Stack Development',
    description:
      'A web app that automates invoice generation and management, with workflow automation handled through n8n.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'n8n'],
    liveUrl: 'https://ai-invoice-fv19.onrender.com',
    media: { image: invoice, video:invoice1, poster: null },
  },
  {
    id: 'project-02',
    number: '02',
    name: 'Playroom',
    category: 'Web Development',
    description:
      'A modern, interactive web experience with a playful visual identity.',
    technologies: ['React', 'Tailwind CSS'],
    liveUrl: 'https://playroom-peach.vercel.app/',
    media: { image: playroom, video: playroom1, poster: null },
  },
  {
    id: 'project-03',
    number: '03',
    name: 'Clothing Store',
    category: 'Web Development',
    description:
      'A modern, interactive storefront experience for a clothing brand.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://clothing-brand-gray.vercel.app/#shop',
    media: { image: clothingbrand, video: clothingbrand1, poster: null },
  },
  {
    id: 'project-04',
    number: '04',
    name: 'Personal Expense Tracker',
    category: 'Full-Stack Development',
    description:
      'A modern, interactive app for tracking and managing personal expenses.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://personal-finance01-zeta.vercel.app/', // not deployed yet; hide the "Live" button when null
    media: { image: personalExpense, video: personalExpense1, poster: null },
  },
  {
  id: 'project-05',
  number: '05',
  name: 'Click Me',
  category: 'Interactive Web Experience',
  tag: 'Creative Development',
  description:
    'An experimental interactive web experience featuring playful interactions, smooth animations, and immersive visual effects.',
  technologies: ['React', 'JavaScript', 'CSS', 'GSAP'],
  liveUrl: 'https://after-the-click-xi.vercel.app/',
  media: {
    image: clickMe,
    video: clickMe1,
    poster: null,
  },
},
];

export function hasProjectValue(value) {
  return typeof value === 'string' && value.trim().length > 0 && !/^\[[^\]]+\]$/.test(value.trim())
}
