import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(122, 73, 255, 0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(122, 73, 255, 0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
        
        {/* Code particles */}
        <div className="absolute top-20 right-20 text-primary/20 animate-float" style={{ animationDelay: '-1s' }}>
          <Code2 size={40} />
        </div>
        <div className="absolute bottom-32 left-20 text-secondary/20 animate-float" style={{ animationDelay: '-2s' }}>
          <Sparkles size={32} />
        </div>
      </div>

      <div className="relative z-10 w-full section-padding py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              {/* Badge */}
              <div 
                className={`inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-sm text-primary font-medium">Available for Projects</span>
              </div>

              {/* Name */}
              <h1 
                className={`font-display text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-none mb-4 transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                ELVIS
                <br />
                <span className="text-gradient">RAGANYA</span>
              </h1>

              {/* Title */}
              <p 
                className={`text-xl sm:text-2xl text-gray-text font-light mb-6 transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Director | Software & Systems Developer
              </p>

              {/* Description */}
              <p 
                className={`text-lg text-gray-text/80 max-w-xl mb-10 leading-relaxed transition-all duration-700 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                I build powerful web platforms, business systems, and custom software 
                that solve real-world problems.
              </p>

              {/* CTA Buttons */}
              <div 
                className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <button
                  onClick={() => handleScrollTo('#projects')}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
                >
                  View Projects
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => handleScrollTo('#contact')}
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1"
                >
                  Work With Me
                </button>
              </div>

              {/* Stats */}
              <div 
                className={`grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div>
                  <p className="font-display text-4xl font-bold text-white">4+</p>
                  <p className="text-sm text-gray-text mt-1">Years Experience</p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-white">50+</p>
                  <p className="text-sm text-gray-text mt-1">Projects Built</p>
                </div>
                <div>
                  <p className="font-display text-4xl font-bold text-white">30+</p>
                  <p className="text-sm text-gray-text mt-1">Happy Clients</p>
                </div>
              </div>
            </div>

            {/* Right Content - Profile Image */}
            <div 
              className={`order-1 lg:order-2 relative transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="relative max-w-md mx-auto lg:max-w-none">
                {/* Glow effect behind image */}
                <div className="absolute inset-0 bg-gradient-primary opacity-30 blur-[80px] rounded-full scale-75" />
                
                {/* Image container */}
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="/images/hero-profile.jpg"
                    alt="Elvis Raganya"
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
                </div>

                {/* Floating card - Location */}
                <div 
                  className="absolute -left-8 bottom-24 bg-dark-card/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl animate-float"
                  style={{ animationDelay: '-1s' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                      <span className="text-primary text-lg">📍</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-text">Location</p>
                      <p className="text-sm font-semibold text-white">Phalaborwa, Limpopo</p>
                    </div>
                  </div>
                </div>

                {/* Floating card - Role */}
                <div 
                  className="absolute -right-4 top-16 bg-dark-card/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl animate-float"
                  style={{ animationDelay: '-2s' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <span className="text-secondary text-lg">💼</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-text">Director</p>
                      <p className="text-sm font-semibold text-white">Hungry Development</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
}
