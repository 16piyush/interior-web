import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 px-6 md:px-12 lg:px-24 w-full bg-surface min-h-screen flex flex-col items-center">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-16">
        {/* Left Column: Content */}
        <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-serif italic text-2xl">Exclusive Interiors in Noida</span>
            <h1 className="text-6xl md:text-7xl font-serif leading-[1.1] mt-4 text-brand-dark">
              Transform Your Space, <br />
              <span className="italic">Transform Your Life.</span>
            </h1>
            <p className="text-brown-medium mt-6 text-xl leading-relaxed max-w-lg font-light">
              Award-winning luxury interior design solutions for homeowners and businesses 
              across Delhi NCR. We bring elegance and functionality to every corner.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact" className="btn-primary flex items-center justify-center">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="btn-secondary flex items-center justify-center bg-white border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white">
              Get Free Estimate
            </Link>
          </motion.div>

          {/* Specialties Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-10"
          >
            <h3 className="uppercase text-xs font-bold tracking-[0.2em] text-muted border-b border-border-subtle pb-3 mb-6">Our Specialties</h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm font-medium">
              {[
                'Modular Kitchens',
                'Office Interior',
                'Bedroom Design',
                'Luxury Renovation',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <span className="text-accent text-lg">✦</span>
                  <span className="text-primary">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visuals & Contact Card */}
        <div className="lg:w-1/2 flex flex-col space-y-8">
          {/* Image Grid */}
          <div className="h-[450px] grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-brand-dark relative overflow-hidden group shadow-lg"
            >
              <img 
                src="https://plus.unsplash.com/premium_photo-1676823553207-758c7a66e9bb?auto=format&fit=crop&q=80&w=800"
                alt="Luxury Living"
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              <div className="absolute bottom-6 left-6 text-white text-xs uppercase tracking-[0.2em] font-bold">
                Luxury Living
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-accent relative overflow-hidden group shadow-lg"
            >
              <img 
                src="https://images.unsplash.com/photo-1556911223-e45249281967?auto=format&fit=crop&q=80&w=800"
                alt="Modern Kitchen"
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              <div className="absolute bottom-6 left-6 text-white text-xs uppercase tracking-[0.2em] font-bold">
                Modern Kitchen
              </div>
            </motion.div>
          </div>

          {/* Contact & Trust Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white p-10 border border-border-subtle shadow-sm flex flex-col justify-between"
          >
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div>
                <p className="text-xs text-muted uppercase font-bold tracking-[0.2em]">Our Studio</p>
                <p className="text-2xl font-serif mt-2 text-brand-dark">Sector 62, Noida, UP</p>
                <p className="text-sm text-brown-medium mt-1">+91 98765 43210 | info@chandrainterior.in</p>
              </div>
              <div className="flex space-x-1 text-accent text-xl">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-end mt-10 gap-6">
              <p className="text-sm text-muted italic font-serif max-w-xs leading-relaxed">
                "Chandra Interior transformed our 3BHK into a dream home. Professional and timely!" — Rahul S.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-6 py-3 flex items-center space-x-3 hover:brightness-105 transition-all shadow-md group"
              >
                <span className="text-2xl">💬</span>
                <span className="text-xs font-bold uppercase tracking-widest group-hover:tracking-[0.1em] transition-all">WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
