import About from '../components/About';
import Testimonials from '../components/Testimonials';
import WhyChooseUs from '../components/WhyChooseUs';
import { motion } from 'motion/react';

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24"
    >
      <div className="bg-brand-dark py-20 px-6 md:px-12 lg:px-24 text-center">
        <h1 className="text-4xl md:text-6xl font-serif text-white uppercase tracking-tight mb-4">About Us</h1>
        <p className="text-accent font-serif italic text-xl">The story behind Chandra Interior</p>
      </div>
      <About />
      <WhyChooseUs />
      <Testimonials />
    </motion.div>
  );
};

export default AboutPage;
