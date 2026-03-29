import { Heart, ArrowUp } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'Web Development',
  'Mobile Apps',
  'CRM Systems',
  'Custom Software',
  'Java Training',
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-dark border-t border-white/5">
      {/* Main footer */}
      <div className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a 
                href="#hero" 
                onClick={(e) => handleNavClick(e, '#hero')}
                className="inline-block font-display text-3xl font-bold text-white tracking-wider mb-4"
              >
                ELVIS<span className="text-primary">.</span>
              </a>
              <p className="text-gray-text max-w-md mb-6 leading-relaxed">
                Software & Systems Developer based in Phalaborwa, Limpopo. 
                Building powerful web platforms, business systems, and custom software 
                that solve real-world problems.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-text">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                <span>by Elvis Raganya</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-gray-text hover:text-primary transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display text-lg font-bold text-white mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <span className="text-gray-text">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="section-padding py-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-text">
              © {new Date().getFullYear()} Elvis Raganya. All rights reserved.
            </p>
            
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-sm text-gray-text hover:text-primary transition-colors"
            >
              Back to top
              <span className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <ArrowUp size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
