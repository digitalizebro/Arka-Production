import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Instagram, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-serif text-amber-400"
          >
            Arka Production
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-200 hover:text-amber-400 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-gray-200 hover:text-amber-400 transition-colors"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-200 hover:text-amber-400 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-200 hover:text-amber-400 transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://www.instagram.com/stories_by_arka_production"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:text-amber-400 transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="tel:7676320559"
              className="flex items-center space-x-2 bg-amber-500 text-zinc-900 px-4 py-2 rounded-full hover:bg-amber-400 transition-colors font-medium"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-200"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-zinc-900/98 backdrop-blur-md"
        >
          <div className="px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block text-gray-200 hover:text-amber-400 transition-colors w-full text-left py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="block text-gray-200 hover:text-amber-400 transition-colors w-full text-left py-2"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block text-gray-200 hover:text-amber-400 transition-colors w-full text-left py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block text-gray-200 hover:text-amber-400 transition-colors w-full text-left py-2"
            >
              Contact
            </button>
            <div className="pt-4 border-t border-zinc-700 flex items-center space-x-4">
              <a
                href="https://www.instagram.com/stories_by_arka_production"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-amber-400 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="tel:7676320559"
                className="flex items-center space-x-2 bg-amber-500 text-zinc-900 px-4 py-2 rounded-full hover:bg-amber-400 transition-colors font-medium"
              >
                <Phone size={18} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
