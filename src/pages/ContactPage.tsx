import Contact from '../components/Contact';
import { motion } from 'motion/react';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24"
    >
      <div className="bg-brand-dark py-20 px-6 md:px-12 lg:px-24 text-center">
        <h1 className="text-4xl md:text-6xl font-serif text-white uppercase tracking-tight mb-4">Contact Us</h1>
        <p className="text-accent font-serif italic text-xl">Let's discuss your next project</p>
      </div>
      <Contact />
    </motion.div>
  );
};

export default ContactPage;
