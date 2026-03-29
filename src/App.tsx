import { useEffect, useRef, useState } from 'react';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import ServicesTraining from './sections/ServicesTraining';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-dark grain-overlay">
      {/* Animated background gradient */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute -top-1/2 -left-1/2 w-full h-full opacity-30"
          style={{
            background: 'radial-gradient(circle at 30% 20%, rgba(122, 73, 255, 0.15) 0%, transparent 50%)',
            transform: `translate(${scrollY * 0.02}px, ${scrollY * 0.01}px)`,
          }}
        />
        <div 
          className="absolute -bottom-1/2 -right-1/2 w-full h-full opacity-30"
          style={{
            background: 'radial-gradient(circle at 70% 80%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)',
            transform: `translate(${-scrollY * 0.02}px, ${-scrollY * 0.01}px)`,
          }}
        />
      </div>

      {/* Navigation */}
      <Navigation scrollY={scrollY} />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Skills />
        <Projects />
        <ServicesTraining />
        <CTA />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
