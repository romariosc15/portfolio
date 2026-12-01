import type { ImageMetadata } from 'astro';
import chapaGame from '../assets/chapa11-guess-game.jpg';
import intiPanel from '../assets/inti-reserve-panel.jpg';
import rantiHome from '../assets/ranti-store-home.jpg';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  tools: string[];
  sample: boolean;
  tone: 'violet' | 'blue' | 'yellow' | 'green' | 'coral';
  image?: ImageMetadata;
  alt?: string;
  repository?: string;
}

export const projects: Project[] = [
  {
    id: 'chapa11',
    title: 'Chapa11',
    year: '2026',
    category: 'Football mini-games',
    description:
      'A personal project in development: football mini-games covering international and Peruvian football. Adivina is the first game: identify a player from clues, with a custom API and progress saved in PostgreSQL.',
    tools: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL'],
    sample: false,
    tone: 'violet',
    image: chapaGame,
    alt: 'Chapa11 Adivina el jugador daily challenge, with the first clue, a player search field and four optional clues to unlock.',
    repository: 'https://github.com/romariosc15/chapa-11',
  },
  {
    id: 'inti-reserve',
    title: 'Inti Reserve',
    year: '2026',
    category: 'Booking platform',
    description:
      'A product in development: online booking and returning customers for barbershops and beauty salons in Peru. Businesses share a booking page and manage their agenda, team, services and customers, with rebooking suggestions and WhatsApp reminders. The database itself rules out double bookings, and a demo mode shows the product without an account.',
    tools: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Drizzle'],
    sample: false,
    tone: 'yellow',
    image: intiPanel,
    alt: 'Inti Reserve demo panel for a sample barbershop, showing today’s bookings, estimated income, no-show rate and customers due to return.',
    repository: 'https://github.com/romariosc15/inti-reserve',
  },
  {
    id: 'ranti-store',
    title: 'Ranti Store',
    year: '2026',
    category: 'E-commerce',
    description:
      'A project in development: an online technology store for Peru and Latin America, with a product catalog, an admin panel with analytics and a read-only demo role. Server-rendered and cached on Cloudflare Workers, secured with Supabase row-level security, and tested for SEO and WCAG 2.2 AA accessibility.',
    tools: ['Nuxt', 'Vue', 'TypeScript', 'Supabase', 'Cloudflare Workers'],
    sample: false,
    tone: 'blue',
    image: rantiHome,
    alt: 'Ranti Store home page with a search bar, product categories, a laptop sale banner and promotions for Yape payments and free shipping.',
    repository: 'https://github.com/romariosc15/ranti-store',
  },
  // Sample project for reviewing the layout. Replace it with real work.
  {
    id: 'sample-components',
    title: 'Dolor UI Kit',
    year: '2023',
    category: 'Design system',
    description:
      'Sample project. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    tools: ['Vue', 'Storybook', 'Accessibility'],
    sample: true,
    tone: 'green',
  },
];
