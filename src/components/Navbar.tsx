import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-surface/90 backdrop-blur-md py-4 shadow-sm' : 'bg-surface py-5'
      } border-b border-border-subtle`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-brand-dark flex items-center justify-center">
              <span className="text-accent font-serif text-2xl font-bold">C</span>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-primary uppercase">
              CHANDRA <span className="text-accent">INTERIOR</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-[10px] font-bold hover:text-accent transition-colors uppercase tracking-[0.2em] ${
                location.pathname === link.href ? 'text-accent border-b border-accent pb-1' : 'text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center space-x-3 ml-4">
            <Link
              to="/contact"
              className="bg-brand-dark text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-all whitespace-nowrap"
            >
              Get Free Consultation
            </Link>
            <Link
              to="/contact"
              className="border border-brand-dark text-brand-dark px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all whitespace-nowrap"
            >
              Get Free Estimate
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface border-t border-border-subtle absolute left-0 w-full px-6 py-8 flex flex-col space-y-6 shadow-2xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col space-y-3 pt-4">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-brand-dark text-white px-6 py-4 text-center text-xs font-bold uppercase tracking-widest"
            >
              Free Consultation
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="border border-brand-dark text-brand-dark px-6 py-4 text-center text-xs font-bold uppercase tracking-widest"
            >
              Free Estimate
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
