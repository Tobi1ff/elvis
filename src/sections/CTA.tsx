import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleStartProject = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <Sparkles 
              className="text-primary/30" 
              size={20 + (i % 3) * 10}
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 section-padding">
        <div className="max-w-4xl mx-auto">
          <div 
            className={`relative bg-dark-card border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 rounded-3xl" />
            <div className="absolute inset-[1px] bg-dark-card rounded-3xl" />

            <div className="relative z-10">
              {/* Icon */}
              <div 
                className={`inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-2xl mb-8 transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                }`}
              >
                <Sparkles className="w-8 h-8 text-primary" />
              </div>

              {/* Heading */}
              <h2 
                className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 transition-all duration-700 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Have an idea, business, or system
                <span className="text-gradient block mt-2">you want to build?</span>
              </h2>

              {/* Description */}
              <p 
                className={`text-lg text-gray-text max-w-2xl mx-auto mb-10 transition-all duration-700 delay-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                I can help you turn it into a working platform. From concept to deployment, 
                I'll work with you to bring your vision to life.
              </p>

              {/* CTA Button */}
              <div 
                className={`transition-all duration-700 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <button
                  onClick={handleStartProject}
                  className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-xl hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  Start a Project
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>

              {/* Trust indicators */}
              <div 
                className={`flex flex-wrap justify-center gap-6 mt-10 pt-10 border-t border-white/10 transition-all duration-700 delay-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {[
                  'Free Consultation',
                  'Quick Response',
                  'Quality Guaranteed',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-text">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
