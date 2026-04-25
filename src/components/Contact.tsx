import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <p className="text-accent font-serif italic text-xl mb-4">Get in Touch</p>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-10 uppercase tracking-tight leading-tight">Let's Design Your Dream Space Together</h2>
            <p className="text-brown-medium text-lg mb-12 font-light max-w-md leading-relaxed">
              Have a project in mind? We'd love to hear from you. Start your transformation 
              journey with a free consultation or estimate today.
            </p>

            <div className="space-y-10 mb-12">
              <div className="flex items-start gap-8 group">
                <div className="w-16 h-16 bg-surface flex items-center justify-center border border-border-subtle group-hover:bg-brand-dark group-hover:text-white transition-all text-accent group-hover:border-brand-dark">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2">Call Us</p>
                  <p className="text-2xl font-serif text-brand-dark">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-16 h-16 bg-surface flex items-center justify-center border border-border-subtle group-hover:bg-brand-dark group-hover:text-white transition-all text-accent group-hover:border-brand-dark">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2">Email Us</p>
                  <p className="text-2xl font-serif text-brand-dark">info@chandrainterior.in</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-16 h-16 bg-surface flex items-center justify-center border border-border-subtle group-hover:bg-brand-dark group-hover:text-white transition-all text-accent group-hover:border-brand-dark">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-2">Our Studio</p>
                  <p className="text-2xl font-serif text-brand-dark leading-snug">
                    Sector 62, Noida, <br />
                    Uttar Pradesh, 201309
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919560732752"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-none font-bold uppercase tracking-widest text-xs hover:brightness-105 transition-all shadow-xl"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                alt="WhatsApp"
                className="w-5 h-5 invert brightness-0"
                style={{ filter: 'brightness(0) invert(1)' }}
                referrerPolicy="no-referrer"
              />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 bg-surface p-12 md:p-16 border border-border-subtle shadow-sm"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Full Name</label>
                  <input
                    type="text"
                    placeholder="NAME"
                    className="w-full bg-white border border-border-subtle px-6 py-4 text-xs font-bold tracking-widest focus:ring-1 focus:ring-accent outline-none"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Email Address</label>
                  <input
                    type="email"
                    placeholder="EMAIL"
                    className="w-full bg-white border border-border-subtle px-6 py-4 text-xs font-bold tracking-widest focus:ring-1 focus:ring-accent outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Subject</label>
                <select className="w-full bg-white border border-border-subtle px-6 py-4 text-xs font-bold tracking-widest focus:ring-1 focus:ring-accent outline-none appearance-none">
                  <option>GET FREE ESTIMATE</option>
                  <option>GET FREE CONSULTATION</option>
                  <option>HOME INTERIOR DESIGN</option>
                  <option>OFFICE INTERIOR</option>
                  <option>MODULAR KITCHEN</option>
                  <option>BATHROOM RENOVATION</option>
                  <option>OTHER</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Message</label>
                <textarea
                  rows={4}
                  placeholder="WHAT CAN WE HELP YOU WITH?"
                  className="w-full bg-white border border-border-subtle px-6 py-4 text-xs font-bold tracking-widest focus:ring-1 focus:ring-accent outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Embed Placeholder */}
        <div className="mt-20 rounded-[3rem] overflow-hidden shadow-2xl h-[450px] bg-slate-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112128.29124440807!2d77.3069152331568!3d28.535039322301825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30cdd790d9!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1714028000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - Noida"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
