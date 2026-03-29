import { useEffect, useRef, useState } from 'react';
import { Download, Award, Users, Briefcase } from 'lucide-react';

export default function About() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    { icon: Briefcase, label: 'Director', value: 'Hungry Development' },
    { icon: Users, label: 'Mentor', value: 'Programming Trainer' },
    { icon: Award, label: 'Focus', value: 'Real-world Solutions' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div 
              className={`relative transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute -top-8 -left-8 w-full h-full border-2 border-primary/20 rounded-3xl" />
                <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-secondary/20 rounded-3xl" />
                
                {/* Main image */}
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="/images/about-profile.jpg"
                    alt="Elvis Raganya"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                </div>

                {/* Experience badge */}
                <div className="absolute -bottom-6 -right-6 bg-gradient-primary p-1 rounded-2xl">
                  <div className="bg-dark-card rounded-xl px-6 py-4">
                    <p className="font-display text-4xl font-bold text-white">4+</p>
                    <p className="text-sm text-gray-text">Years of<br />Experience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div>
              {/* Section label */}
              <div 
                className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="w-8 h-0.5 bg-primary" />
                <span className="text-sm text-primary font-semibold uppercase tracking-wider">About Me</span>
              </div>

              {/* Title */}
              <h2 
                className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Building Digital
                <span className="text-gradient block">Solutions That Matter</span>
              </h2>

              {/* Description */}
              <div 
                className={`space-y-4 text-gray-text leading-relaxed mb-8 transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <p>
                  I am a software and systems developer based in Phalaborwa, with experience 
                  in building real-world digital solutions for businesses and organizations.
                </p>
                <p>
                  As a director at Hungry Development, I have worked on developing websites, 
                  custom applications, school portals, and CRM systems that help businesses 
                  operate more efficiently.
                </p>
                <p>
                  Alongside development, I also train and mentor individuals in programming, 
                  helping beginners gain practical coding skills and build their own projects.
                </p>
                <p className="text-white font-medium">
                  I focus on creating solutions that are practical, scalable, and impactful.
                </p>
              </div>

              {/* Highlights */}
              <div 
                className={`grid grid-cols-3 gap-4 mb-8 transition-all duration-700 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {highlights.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-dark-card border border-white/5 rounded-xl p-4 text-center hover:border-primary/30 transition-colors"
                  >
                    <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs text-gray-text">{item.label}</p>
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div 
                className={`transition-all duration-700 delay-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <button className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-white font-semibold rounded-xl hover:bg-primary hover:border-primary transition-all duration-300 hover:shadow-glow">
                  <Download size={20} />
                  Download Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
