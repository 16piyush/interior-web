import { motion } from 'motion/react';
import { ShieldCheck, Clock, PenTool, Users, Award, Sparkles } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: "Unmatched Quality",
    description: "We use premium materials and rigorous quality checks to ensure your home stays beautiful for years to come."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect your time. Our project management system ensures every transformation is completed within the agreed timeline."
  },
  {
    icon: PenTool,
    title: "Customized Designs",
    description: "No two homes are the same. We create personalized solutions that reflect your personality and lifestyle."
  },
  {
    icon: Users,
    title: "Expert Craftsmanship",
    description: "Our team consists of industry-leading designers and skilled artisans dedicated to perfection."
  },
  {
    icon: Award,
    title: "10-Year Warranty",
    description: "Experience peace of mind with our decade-long commitment to the durability of our modular solutions."
  },
  {
    icon: Sparkles,
    title: "Luxury Finishes",
    description: "From Italian marble to bespoke upholstery, we source the finest finishes to elevate your living experience."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-brand-dark text-white overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-serif italic text-2xl block mb-4"
            >
              The Chandra Advantage
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif uppercase tracking-tight leading-[1.1]"
            >
              Why Choose Our <br />
              <span className="italic text-accent">Design Studio?</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 mb-2 max-w-sm font-light leading-relaxed"
          >
            We don't just build interiors; we curate experiences that redefine your standard of living through meticulous attention to detail.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <Icon size={24} className="text-accent group-hover:text-brand-dark transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-serif uppercase tracking-wider mb-4 border-l-2 border-accent/30 pl-4 group-hover:border-accent transition-colors duration-500">
                  {feature.title}
                </h3>
                <p className="text-white/50 font-light leading-relaxed pl-4">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
