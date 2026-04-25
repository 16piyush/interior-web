import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-brand-dark text-border-subtle pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-serif text-white mb-8 uppercase tracking-tight">Chandra <span className="text-accent">Interior</span></h3>
            <p className="text-border-subtle/60 font-light leading-relaxed mb-10 max-w-xs">
              Designing exceptional living and working spaces since 2008. Your partner
              in transforming visions into reality.
            </p>
            <div className="flex gap-5">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-border-subtle/20 flex items-center justify-center hover:bg-accent hover:border-accent group transition-all">
                  <Icon size={16} className="group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-8">Quick Links</h4>
            <ul className="space-y-5">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-border-subtle/60 hover:text-accent transition-colors font-medium text-xs uppercase tracking-widest">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-8">Our Services</h4>
            <ul className="space-y-5">
              {['Home Interior', 'Office Design', 'Modular Kitchen', 'False Ceiling', 'Renovation'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-border-subtle/60 hover:text-accent transition-colors font-medium text-xs uppercase tracking-widest">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-8 text-nowrap">Newsletter</h4>
            <p className="text-border-subtle/60 font-light mb-8 text-sm">Subscribe for exclusive design insights and projects.</p>
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-white/5 border border-white/10 px-6 py-4 text-xs font-bold tracking-[0.2em] focus:ring-1 focus:ring-accent outline-none placeholder:text-border-subtle/30"
              />
              <button className="bg-accent text-brand-dark py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-border-subtle/30 text-[10px] uppercase font-bold tracking-[0.3em]">
            Interior Designer in Noida • Home Interior Design Noida • Office Interior Noida
          </p>
          <p className="text-border-subtle/40 text-[10px] uppercase font-bold tracking-[0.2em]">
            © 2026 Chandra Interior Services
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
