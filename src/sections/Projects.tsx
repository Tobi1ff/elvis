import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const projects = [
  {
    title: 'School Management System',
    description: 'A comprehensive platform for educational institutions featuring admin dashboards, student records management, and automated results tracking.',
    image: '/images/project-school.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    features: ['Admin dashboard', 'Student records', 'Results tracking'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'eCommerce Platform',
    description: 'Full-featured online shopping experience with secure payment integration, inventory management, and real-time order tracking.',
    image: '/images/project-ecommerce.jpg',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    features: ['Product listings', 'Checkout system', 'Order tracking'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Developer Platform',
    description: 'A social platform for developers to showcase projects, connect with peers, and collaborate on innovative solutions.',
    image: '/images/project-developer.jpg',
    tags: ['React', 'Firebase', 'TypeScript', 'GraphQL'],
    features: ['User profiles', 'Messaging system', 'Project sharing'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-primary/5 to-transparent" />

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
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">Projects</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Featured
              <span className="text-gradient"> Projects</span>
            </h2>

            <p 
              className={`text-lg text-gray-text max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              A selection of projects that demonstrate my expertise in building 
              scalable, user-friendly applications.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative bg-dark-card border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent transition-opacity duration-500 ${
                    hoveredIndex === index ? 'opacity-90' : 'opacity-60'
                  }`} />
                  
                  {/* Action buttons */}
                  <div className={`absolute top-4 right-4 flex gap-2 transition-all duration-500 ${
                    hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
                  }`}>
                    <a 
                      href={project.githubUrl}
                      className="w-10 h-10 bg-dark-card/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all"
                    >
                      <Github size={18} />
                    </a>
                    <a 
                      href={project.liveUrl}
                      className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white hover:bg-primary-dark transition-all"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>

                  {/* Tags */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, tIndex) => (
                      <span 
                        key={tIndex}
                        className="px-3 py-1 bg-dark-card/90 backdrop-blur-sm text-xs text-gray-text rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-text mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, fIndex) => (
                      <span 
                        key={fIndex}
                        className="inline-flex items-center gap-1.5 text-xs text-primary/80"
                      >
                        <Eye size={12} />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow */}
                <div className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div 
            className={`text-center mt-12 transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300">
              View All Projects
              <ExternalLink size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
