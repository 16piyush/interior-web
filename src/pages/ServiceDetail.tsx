import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { services } from '../data/services';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Contact from '../components/Contact';

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-3xl font-serif text-brand-dark mb-4">Service Not Found</h2>
          <Link to="/services" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={18} /> Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      {/* Background Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={service.mainImage}
          alt={service.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center p-6">
          <div className="text-center max-w-4xl">
             <motion.div 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-md rounded-full text-white mb-6"
             >
               <Icon size={32} />
             </motion.div>
             <motion.h1 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.1 }}
               className="text-4xl md:text-7xl font-serif text-white uppercase tracking-tight mb-4"
             >
               {service.title}
             </motion.h1>
             <motion.p 
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="text-accent font-serif italic text-xl md:text-2xl"
             >
               {service.description}
             </motion.p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Content Column */}
          <div className="lg:w-2/3">
            <Link to="/services" className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs mb-10 hover:gap-4 transition-all">
              <ArrowLeft size={16} /> All Services
            </Link>
            
            <h2 className="text-3xl md:text-5xl font-serif text-brand-dark uppercase tracking-tight mb-8">
              Expert {service.title} Solutions
            </h2>
            <p className="text-brown-medium text-lg mb-10 leading-relaxed font-light">
              {service.longDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
               <div className="flex items-start gap-4">
                 <CheckCircle2 className="text-accent mt-1" size={20} />
                 <div>
                   <h4 className="font-bold text-brand-dark uppercase tracking-tight mb-1 text-sm">Consultation Phase</h4>
                   <p className="text-muted text-sm leading-relaxed">Detailed space assessment and requirement gathering for your vision.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <CheckCircle2 className="text-accent mt-1" size={20} />
                 <div>
                   <h4 className="font-bold text-brand-dark uppercase tracking-tight mb-1 text-sm">Design & Rendering</h4>
                   <p className="text-muted text-sm leading-relaxed">3D models and material selection to preview your dream space.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <CheckCircle2 className="text-accent mt-1" size={20} />
                 <div>
                   <h4 className="font-bold text-brand-dark uppercase tracking-tight mb-1 text-sm">Execution & Quality</h4>
                   <p className="text-muted text-sm leading-relaxed">Precision crafting by skilled artisans with uncompromising quality.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <CheckCircle2 className="text-accent mt-1" size={20} />
                 <div>
                   <h4 className="font-bold text-brand-dark uppercase tracking-tight mb-1 text-sm">Handover</h4>
                   <p className="text-muted text-sm leading-relaxed">Timely delivery of your finished space with complete satisfaction.</p>
                 </div>
               </div>
            </div>

            {/* Gallery Section */}
            <h3 className="text-2xl font-serif text-brand-dark uppercase tracking-tight mb-10 border-b border-border-subtle pb-4">
              Project Gallery
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.gallery.map((img, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="overflow-hidden shadow-lg"
                >
                  <img
                    src={img}
                    alt={`${service.title} Gallery ${index + 1}`}
                    className="w-full h-80 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Siderbar */}
          <div className="lg:w-1/3">
             <div className="bg-surface p-10 border border-border-subtle sticky top-32">
                <h3 className="text-2xl font-serif text-brand-dark uppercase tracking-tight mb-6">Inquire About This Service</h3>
                <p className="text-muted text-sm mb-8 leading-relaxed">Ready to transform your space with our premium {service.title} expertise? Let's talk.</p>
                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-4 text-brand-dark">
                    <div className="w-10 h-10 bg-white border border-border-subtle flex items-center justify-center"><Icon size={18} /></div>
                    <span className="font-bold uppercase tracking-widest text-[10px]">Specialized Design</span>
                  </div>
                  <div className="flex items-center gap-4 text-brand-dark">
                    <div className="w-10 h-10 bg-white border border-border-subtle flex items-center justify-center">✦</div>
                    <span className="font-bold uppercase tracking-widest text-[10px]">Premium Materials</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <Link to="/contact" className="btn-primary block text-center w-full">Book Free Consultation</Link>
                  <Link to="/contact" className="block text-center w-full border border-brand-dark text-brand-dark px-6 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all">Get Free Estimate</Link>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Mini CTA */}
      <div className="bg-brand-dark py-20 px-6 text-center text-white mb-20">
        <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-tight mb-8">Ready to start?</h2>
        <Link to="/contact" className="btn-primary bg-accent hover:bg-white hover:text-brand-dark transition-all">Get in touch with us</Link>
      </div>

      <Contact />
    </motion.div>
  );
};

export default ServiceDetail;
