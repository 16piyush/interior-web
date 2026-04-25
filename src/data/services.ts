import { Home, Briefcase, Utensils, Sofa, Bath } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: any;
  mainImage: string;
  gallery: string[];
}

export const services: Service[] = [
  {
    id: 'home-interior',
    title: 'Home Interior Design',
    description: 'Transforming houses into luxurious homes that reflect your personal style.',
    longDescription: 'Our home interior design services cover everything from conceptualization to final finishing. We focus on space planning, furniture selection, lighting design, and color palettes that create a cohesive and welcoming atmosphere. Whether it is a modern minimalist apartment or a traditional villa, we bring your vision to life.',
    icon: Home,
    mainImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1513694203232-719a285e022f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1615873968403-89e068628265?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: 'office-interior',
    title: 'Office Interior',
    description: 'Creating productive and inspiring workspaces for modern businesses.',
    longDescription: 'A well-designed office boosts morale and productivity. We specialize in ergonomic furniture, acoustic solutions, and layout designs that facilitate collaboration while providing private spaces for focused work. We ensure your brand identity is reflected in every corner of your workspace.',
    icon: Briefcase,
    mainImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517502884422-41eaadeff171?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen',
    description: 'Sleek, efficient, and modern kitchen solutions with high-quality finishes.',
    longDescription: 'Our modular kitchens are designed for efficiency and style. We use high-quality materials and intelligent storage solutions to optimize every inch of your kitchen space. From luxury finishes to ergonomic layouts, we make cooking a delight.',
    icon: Utensils,
    mainImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600585154526-990dcea42e49?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556911223-e45249281967?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556909212-d5b604ad9290?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556912177-c54030615ad1?auto=format&fit=crop&q=80&w=800',
    ],
  },
  {
    id: 'living-room',
    title: 'Living Room',
    description: 'The heart of your home, designed for both comfort and grand impressions.',
    longDescription: 'We design living rooms that are perfect for both family time and entertaining guests. Our designs focus on seating arrangements, fireplace focal points, and entertainment unit integration, ensuring a perfect balance of luxury and comfort.',
    icon: Sofa,
    mainImage: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800',
    ]
  },
  {
    id: 'bathroom-vanity',
    title: 'Bathroom & Vanity',
    description: 'Spa-like bathroom transformations with high-end fixtures and finishes.',
    longDescription: 'Turn your bathroom into a luxury spa with our specialized design services. We focus on moisture-resistant materials, intelligent lighting, and premium fixtures that combine functionality with high-end luxury.',
    icon: Bath,
    mainImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620626011761-9963d7eb59a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800',
      'https://plus.unsplash.com/premium_photo-1661342416955-46fd01272633?auto=format&fit=crop&q=80&w=800',
    ]
  }
];
