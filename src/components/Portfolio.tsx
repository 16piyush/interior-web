import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Modern Minimalist Villa',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
    size: 'large',
  },
  {
    title: 'Luxury Corporate Hub',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800',
    size: 'small',
  },
  {
    title: 'The Golden Kitchen',
    category: 'Modular Kitchen',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
    size: 'small',
  },
  {
    title: 'Serene Master Suite',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=800',
    size: 'medium',
  },
  {
    title: 'Art Deco Living Room',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1513694203232-719a285e022f?auto=format&fit=crop&q=80&w=1200',
    size: 'large',
  },
  {
    title: 'The Executive Suite',
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    size: 'medium',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section-padding bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-2xl">
            <p className="text-accent font-serif italic text-xl mb-4">Our Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark uppercase tracking-tight leading-tight">Showcasing Our Finest Interior Masterpieces</h2>
          </div>
          <Link to="/portfolio" className="text-brand-dark hover:text-accent font-bold border-b border-accent transition-all pb-1 uppercase tracking-widest text-xs">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative group overflow-hidden rounded-3xl ${
                project.size === 'large' ? 'lg:col-span-2 lg:row-span-2 h-[600px]' : 'h-[300px]'
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-8 left-8">
                  <p className="text-accent text-sm font-medium uppercase tracking-widest mb-2">{project.category}</p>
                  <h3 className="text-white text-2xl font-serif">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
