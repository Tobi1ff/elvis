import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    year: '2021',
    company: 'Hungry Development',
    role: 'Website / Web Application Developer',
    location: 'Phalaborwa, Limpopo',
    description: 'Leading development of web platforms, business systems, and custom applications for various clients.',
    current: true,
  },
  {
    year: '2022',
    company: 'Olerato Youth Development',
    role: 'Admin / Receptionist',
    location: 'Phalaborwa, Limpopo',
    description: 'Managed administrative tasks, client relations, and office operations.',
    current: false,
  },
  {
    year: '2023',
    company: 'Keletso ICT',
    role: 'Computer Literacy Facilitator',
    location: 'Phalaborwa, Limpopo',
    description: 'Taught computer literacy skills and basic programming concepts to students.',
    current: false,
  },
];

export default function Experience() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="section-padding">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div 
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-8 h-0.5 bg-primary" />
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">Experience</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              My Professional
              <span className="text-gradient"> Journey</span>
            </h2>

            <p 
              className={`text-lg text-gray-text max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              A timeline of my career path and the valuable experiences that have shaped my skills.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30 md:-translate-x-1/2" />

            {/* Experience items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className={`flex flex-col md:flex-row items-start gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    {/* Timeline node */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-dark md:-translate-x-1/2 z-10">
                      {exp.current && (
                        <span className="absolute inset-0 bg-primary rounded-full animate-ping" />
                      )}
                    </div>

                    {/* Content card */}
                    <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                      index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                    }`}>
                      <div className="group bg-dark-card border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 card-hover">
                        {/* Year badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full mb-4">
                          <Calendar size={14} className="text-primary" />
                          <span className="text-sm text-primary font-semibold">{exp.year}</span>
                          {exp.current && (
                            <span className="text-xs text-secondary font-medium ml-1">• Current</span>
                          )}
                        </div>

                        {/* Company & Role */}
                        <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                          {exp.company}
                        </h3>
                        <div className="flex items-center gap-2 text-secondary mb-3">
                          <Briefcase size={16} />
                          <span className="text-sm font-medium">{exp.role}</span>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-2 text-gray-text text-sm mb-4">
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-text text-sm leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
