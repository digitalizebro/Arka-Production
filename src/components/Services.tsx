import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Camera, Heart, Calendar } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description:
      'Complete wedding day coverage capturing every precious moment from getting ready to the grand exit. We document your love story with artistic finesse and emotional depth.',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80',
  },
  {
    icon: Camera,
    title: 'Pre-Wedding Shoots',
    description:
      'Romantic and creative pre-wedding sessions at stunning locations. Tell your unique love story through beautifully crafted images that reflect your personality and style.',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80',
  },
  {
    icon: Calendar,
    title: 'Event Coverage',
    description:
      'Professional coverage of engagement ceremonies, receptions, and special celebrations. We ensure every significant moment is captured with elegance and attention to detail.',
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80',
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-24 bg-zinc-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-amber-400 mb-4">
            Our Services
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Crafting visual masterpieces that celebrate your most cherished
            moments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-lg bg-zinc-900 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>
                <div className="absolute top-6 left-6">
                  <service.icon className="w-10 h-10 text-amber-400" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-serif text-amber-400 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
