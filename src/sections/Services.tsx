import { useEffect, useRef, useState } from 'react';
import { GraduationCap, ShoppingCart, Users, Code2 } from 'lucide-react';

const services = [
  {
    icon: GraduationCap,
    title: 'School Portals',
    description: 'Comprehensive student management systems with results tracking and admin dashboards.',
    features: ['Student management systems', 'Results tracking', 'Admin dashboards'],
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: ShoppingCart,
    title: 'eCommerce Websites',
    description: 'Full-featured online stores with seamless payment integration and product management.',
    features: ['Online stores', 'Payment integration', 'Product management'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Users,
    title: 'CRM Systems',
    description: 'Customer relationship management tools with sales pipelines and business automation.',
    features: ['Customer tracking', 'Sales pipelines', 'Business automation'],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Code2,
    title: 'Custom Web Applications',
    description: 'Tailored business systems and internal tools designed for your specific needs.',
    features: ['Tailored systems', 'Business dashboards', 'Internal tools'],
    color: 'from-orange-500 to-red-500',
  },
];

export default function Services() {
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
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-secondary/5 rounded-full blur-[150px]" />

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
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">What I Build</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Solutions for Your
              <span className="text-gradient"> Business Needs</span>
            </h2>

            <p 
              className={`text-lg text-gray-text max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              From school management systems to eCommerce platforms, I build 
              digital solutions that help businesses grow and operate efficiently.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative bg-dark-card border border-white/5 rounded-3xl p-8 hover:border-primary/30 transition-all duration-500 card-hover ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`relative w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-text mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-sm text-gray-text">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover indicator */}
                <div className="absolute bottom-8 right-8 w-10 h-10 border border-white/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:border-primary">
                  <span className="text-primary text-lg">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
