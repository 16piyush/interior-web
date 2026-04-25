import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1920")' }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1920"
          className="w-full h-full object-cover opacity-60"
        >
          <source 
            src="https://cdn.coverr.co/videos/preview/5_Interior%20design%20of%20a%20modern%20house%20(720p).mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/40 via-brand-dark/60 to-brand-dark/80"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-accent font-serif italic text-2xl md:text-3xl block">Exclusive Interiors in Noida</span>
          <h1 className="text-5xl md:text-8xl font-serif leading-[1] text-white uppercase tracking-tight">
            Transform Your Space, <br />
            <span className="italic text-accent">Transform Your Life.</span>
          </h1>
          <p className="text-white/80 mt-6 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
            Award-winning luxury interior design solutions for homeowners and businesses 
            across Delhi NCR. We bring elegance and functionality to every corner.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link to="/contact" className="btn-primary min-w-[240px] py-5 text-base flex items-center justify-center">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="btn-secondary min-w-[240px] py-5 text-base flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-brand-dark transition-all">
              Get Free Estimate
            </Link>
          </div>

          {/* Specialties Pills */}
          <div className="pt-16 flex flex-wrap justify-center gap-4">
            {[
              'Modular Kitchens',
              'Office Interior',
              'Luxury Renovation',
            ].map((item) => (
              <div key={item} className="bg-white/5 backdrop-blur-sm px-6 py-2 border border-white/10 flex items-center space-x-3">
                <span className="text-accent text-sm">✦</span>
                <span className="text-white/90 text-[10px] font-bold uppercase tracking-widest">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">Explore Our World</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
