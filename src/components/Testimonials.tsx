import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: 'Anjali Sharma',
    role: 'Homeowner, Noida Sector 15',
    text: 'Chandra Interior transformed our old apartment into a modern masterpiece. Their attention to detail and ability to work within our budget was impressive.',
    rating: 5,
  },
  {
    name: 'Vikram Mehta',
    role: 'CEO, TechSolutions',
    text: "The office renovation was handled with extreme professionalism. They understood our brand identity and created a space our employees love.",
    rating: 5,
  },
  {
    name: 'Priyanka Das',
    role: 'Homeowner, Gaur City',
    text: 'Best modular kitchen design in Noida! The functional layout and elegant finishes make cooking a delight every day.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-accent font-serif italic text-xl mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-dark uppercase tracking-tight">What Our Clients Say</h2>
          <div className="w-24 h-px bg-accent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-12 border border-border-subtle relative group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-10 right-10 text-accent opacity-20 group-hover:opacity-40 transition-opacity">
                <Quote size={40} />
              </div>
              
              <div className="flex gap-1 mb-8 text-accent">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-accent" />
                ))}
              </div>

              <p className="text-brown-medium text-lg italic mb-10 leading-relaxed font-serif">
                "{review.text}"
              </p>

              <div>
                <h4 className="text-2xl font-serif text-brand-dark mb-1">{review.name}</h4>
                <p className="text-accent text-[10px] font-bold uppercase tracking-[0.2em]">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
