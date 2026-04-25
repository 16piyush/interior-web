import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const highlights = [
    '500+ Projects Completed',
    'Award Winning Designs',
    'Expert Team of Designers',
    '15+ Years of Experience',
    'Eco-friendly Materials',
    'Smart Home Integration',
  ];

  return (
    <section id="about" className="section-padding overflow-hidden bg-white relative border-y border-border-subtle">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2 relative"
        >
          <div className="relative z-10 overflow-hidden shadow-2xl border border-border-subtle">
            <img
              src="https://images.unsplash.com/photo-1595428774223-ef0486bc050e?auto=format&fit=crop&q=80&w=1200"
              alt="Interior Designer at Work"
              className="w-full object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="absolute -bottom-10 -right-10 bg-brand-dark p-10 shadow-2xl z-20 hidden md:block max-w-[280px]">
            <p className="text-5xl font-serif text-accent mb-2">15+</p>
            <p className="text-white font-bold uppercase tracking-widest text-xs leading-relaxed">Years of Professional Excellence</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:w-1/2"
        >
          <p className="text-accent font-serif italic text-xl mb-4">Our Story</p>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-10 leading-tight uppercase tracking-tight">
            Crafting Elegance and Comfort Since 2008
          </h2>
          <p className="text-brown-medium text-lg mb-8 leading-relaxed font-light">
            Chandra Interior began with a simple vision: to bring world-class interior design 
            to Noida and Delhi NCR. We believe that a well-designed space is not just about aesthetics, 
            but about creating an environment that enhances the well-being of those who inhabit it.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 mb-12">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-4">
                <span className="text-accent text-xl">✦</span>
                <span className="text-primary font-bold uppercase tracking-tighter text-xs">{item}</span>
              </div>
            ))}
          </div>

          <Link to="/contact" className="btn-primary">
            Meet the Team
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
