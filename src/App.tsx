import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Instagram />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
