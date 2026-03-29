import { useEffect, useRef, useState } from 'react';
import { 
  Globe, 
  Code2, 
  Users, 
  Smartphone,
  Check,
  Calendar,
  Video,
  MessageCircle,
  Wallet
} from 'lucide-react';

const services = [
  { icon: Globe, name: 'Website Development' },
  { icon: Code2, name: 'Custom Software Development' },
  { icon: Users, name: 'CRM & Business Systems' },
  { icon: Smartphone, name: 'Mobile Apps' },
];

const trainingFeatures = [
  { icon: Check, text: 'Beginner Friendly' },
  { icon: Calendar, text: '3 Days a Week' },
  { icon: Video, text: 'Online (Google Meet, Teams, WhatsApp)' },
  { icon: Wallet, text: 'R150/month' },
];

export default function ServicesTraining() {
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

  const handleJoinClasses = () => {
    const message = encodeURIComponent('Hi Elvis, I am interested in joining your Java Programming Classes.');
    window.open(`https://wa.me/27713465684?text=${message}`, '_blank');
  };

  return (
    <section
      id="services-training"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-secondary/5 rounded-tr-full blur-[100px]" />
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
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">Services & Training</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              What I Offer &
              <span className="text-gradient"> Teach</span>
            </h2>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left - Services */}
            <div 
              className={`transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="bg-dark-card border border-white/5 rounded-3xl p-8 h-full">
                <h3 className="font-display text-2xl font-bold text-white mb-6">
                  Services
                </h3>
                <p className="text-gray-text mb-8">
                  Professional development services tailored to your business needs. 
                  From websites to complex systems, I deliver solutions that work.
                </p>

                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div 
                      key={index}
                      className="group flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="font-semibold text-white group-hover:text-primary transition-colors">
                        {service.name}
                      </span>
                      <span className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Training */}
            <div 
              className={`transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="relative bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-3xl p-8 h-full overflow-hidden">
                {/* Glow effect */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/30 rounded-full blur-[100px]" />
                
                <div className="relative z-10">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 rounded-full mb-6">
                    <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                    <span className="text-sm text-secondary font-semibold">Now Enrolling</span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-white mb-2">
                    Java Programming Classes
                  </h3>
                  <p className="text-gray-text mb-8">
                    Learn programming from scratch with hands-on projects and personalized guidance. 
                    Perfect for beginners looking to start their coding journey.
                  </p>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {trainingFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                          <feature.icon className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-white">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={handleJoinClasses}
                    className="w-full group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 hover:shadow-glow"
                  >
                    <MessageCircle size={20} />
                    Join Classes
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
