import { useEffect, useRef, useState } from 'react';
import { 
  Globe, 
  Smartphone, 
  Monitor, 
  FileText, 
  Database, 
  Lightbulb, 
  Clock,
  Code2,
  Layers,
  Cpu
} from 'lucide-react';

const skills = [
  { name: 'Web Development', icon: Globe, level: 95 },
  { name: 'Mobile App Development', icon: Smartphone, level: 85 },
  { name: 'Computer Literacy', icon: Monitor, level: 90 },
  { name: 'Microsoft Office', icon: FileText, level: 88 },
  { name: 'Database Management', icon: Database, level: 80 },
  { name: 'Problem Solving', icon: Lightbulb, level: 92 },
  { name: 'Time Management', icon: Clock, level: 87 },
  { name: 'Programming', icon: Code2, level: 93 },
  { name: 'System Architecture', icon: Layers, level: 78 },
  { name: 'Technical Support', icon: Cpu, level: 85 },
];

export default function Skills() {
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
      id="skills"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div 
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-8 h-0.5 bg-primary" />
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">Skills</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Technologies &
              <span className="text-gradient"> Expertise</span>
            </h2>

            <p 
              className={`text-lg text-gray-text max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              A comprehensive set of skills developed through years of hands-on experience 
              in software development and system design.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`group relative bg-dark-card border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${300 + index * 50}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <skill.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Skill name */}
                <h3 className="font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                  {skill.name}
                </h3>

                {/* Progress bar */}
                <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: isVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${500 + index * 50}ms`
                    }}
                  />
                </div>

                {/* Level percentage */}
                <p className="text-xs text-gray-text mt-2">{skill.level}%</p>
              </div>
            ))}
          </div>

          {/* Bottom stats */}
          <div 
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/10 transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { value: '10+', label: 'Technologies' },
              { value: '50+', label: 'Projects Completed' },
              { value: '4+', label: 'Years Experience' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display text-4xl font-bold text-gradient">{stat.value}</p>
                <p className="text-sm text-gray-text mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
