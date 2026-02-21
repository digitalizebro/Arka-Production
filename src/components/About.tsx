import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-zinc-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-amber-400 mb-6">
              About Us
            </h2>
            <div className="w-20 h-1 bg-amber-500 mb-8"></div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Arka Production specializes in capturing timeless love stories
              through cinematic wedding films and photography. Based in
              Bangalore and Belgaum, we turn moments into memories.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              With years of experience in wedding cinematography, we understand
              that your special day deserves nothing but perfection. Our team
              combines artistic vision with technical expertise to create
              stunning visual narratives that you'll cherish forever.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Every wedding is unique, and we pride ourselves on capturing the
              authentic emotions, intimate moments, and grand celebrations that
              make your story truly yours. Let us transform your beautiful
              moments into timeless treasures.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80"
              alt="Wedding Photography"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
