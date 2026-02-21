import { Instagram, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-zinc-950 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif text-amber-400 mb-4">
              Arka Production
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Creating timeless memories through the art of wedding photography
              and cinematography.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block hover:text-amber-400 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="block hover:text-amber-400 transition-colors"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block hover:text-amber-400 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block hover:text-amber-400 transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Connect With Us
            </h4>
            <div className="space-y-3">
              <a
                href="tel:7676320559"
                className="flex items-center space-x-2 hover:text-amber-400 transition-colors"
              >
                <Phone size={18} />
                <span>7676320559</span>
              </a>
              <a
                href="https://www.instagram.com/stories_by_arka_production"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-amber-400 transition-colors"
              >
                <Instagram size={18} />
                <span>@stories_by_arka_production</span>
              </a>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>DM for inquiries</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 Arka Production. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
