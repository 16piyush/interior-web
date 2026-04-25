import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import { motion } from 'motion/react';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <div className="section-padding bg-white text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-brand-dark uppercase tracking-tight mb-8">Design That Inspires</h2>
        <p className="text-brown-medium max-w-2xl mx-auto text-lg font-light leading-relaxed">
          At Chandra Interior, we blend traditional Indian warmth with modern luxury to create 
          spaces that aren't just beautiful, but soulful.
        </p>
      </div>
      <Services />
      <WhyChooseUs />
      <Testimonials />
    </motion.div>
  );
};

export default Home;
