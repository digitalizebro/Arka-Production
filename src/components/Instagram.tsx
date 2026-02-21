import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram as InstagramIcon } from 'lucide-react';

const Instagram = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-zinc-800" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <InstagramIcon className="w-16 h-16 text-amber-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif text-amber-400 mb-4">
            Follow Our Journey
          </h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mb-8"></div>
          <p className="text-gray-300 text-lg mb-8">
            Stay updated with our latest work and behind-the-scenes moments
          </p>
          <p className="text-amber-300 text-xl mb-8 font-medium">
            @stories_by_arka_production
          </p>
          <a
            href="https://www.instagram.com/stories_by_arka_production"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
          >
            <InstagramIcon size={24} />
            <span>Follow on Instagram</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Instagram;
