import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';

const Services = () => {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden border-y border-border-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 md:mb-24">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-serif italic text-xl mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-brand-dark uppercase tracking-tight leading-tight"
          >
            Our Design Expertise
          </motion.h2>
          <div className="w-24 h-px bg-accent mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group border border-border-subtle bg-surface hover:bg-white hover:shadow-2xl transition-all duration-500 relative flex flex-col"
              >
                <div className="relative h-60 overflow-hidden border-b border-border-subtle">
                  <img 
                    src={service.mainImage} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>

                <div className="p-8 md:p-10">
                  <div className="w-16 h-16 bg-white flex items-center justify-center border border-border-subtle group-hover:bg-brand-dark group-hover:text-white transition-all duration-500 mb-8 group-hover:border-brand-dark -mt-16 relative z-10">
                    <Icon size={28} />
                  </div>
                  
                  <h3 className="text-2xl font-serif text-brand-dark mb-5 uppercase tracking-tight">{service.title}</h3>
                  <p className="text-primary/60 leading-relaxed font-light mb-8">
                    {service.description}
                  </p>
                  <Link to={`/services/${service.id}`} className="inline-flex items-center text-accent text-[10px] font-bold uppercase tracking-[0.2em] group-hover:gap-3 transition-all cursor-pointer border-b border-accent/0 hover:border-accent pb-1">
                    Learn More <span className="text-sm ml-2">→</span>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
