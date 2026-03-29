import { useEffect, useRef, useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Send,
  Linkedin,
  Github,
  Twitter,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '071-346-5684',
    href: 'tel:0713465684',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'elvisraganya00@gmail.com',
    href: 'mailto:elvisraganya00@gmail.com',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Phalaborwa, Limpopo',
    href: '#',
    color: 'from-blue-500 to-cyan-500',
  },
];

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setStatusMessage('Please fill in all fields.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Determine API URL based on environment
      const API_URL = import.meta.env.DEV 
        ? 'http://localhost:3001' 
        : ''; // In production, use relative path or configure as needed

      const response = await fetch(`${API_URL}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setStatusMessage(data.message);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        setStatusMessage(data.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
      setStatusMessage('Could not connect to the server. Please make sure the email server is running or try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi Elvis, I would like to discuss a project with you.');
    window.open(`https://wa.me/27713465684?text=${message}`, '_blank');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/5 rounded-tr-full blur-[150px]" />
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-secondary/5 rounded-bl-full blur-[100px]" />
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
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">Contact</span>
              <span className="w-8 h-0.5 bg-primary" />
            </div>

            <h2 
              className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Let's Work
              <span className="text-gradient"> Together</span>
            </h2>

            <p 
              className={`text-lg text-gray-text max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Have a project in mind? I'd love to hear about it. Get in touch and let's create something amazing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left - Contact Info */}
            <div 
              className={`transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="space-y-6">
                {/* Contact cards */}
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="group flex items-center gap-5 p-6 bg-dark-card border border-white/5 rounded-2xl hover:border-primary/30 transition-all duration-300 card-hover"
                  >
                    <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-text mb-1">{item.label}</p>
                      <p className="font-semibold text-white group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                    <span className="ml-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </a>
                ))}

                {/* WhatsApp Button */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full group flex items-center justify-center gap-3 p-6 bg-green-500/10 border border-green-500/30 rounded-2xl hover:bg-green-500/20 transition-all duration-300"
                >
                  <MessageCircle className="w-6 h-6 text-green-500" />
                  <span className="font-semibold text-green-500">Chat on WhatsApp</span>
                  <span className="group-hover:translate-x-1 transition-transform text-green-500">→</span>
                </button>

                {/* Social Links */}
                <div className="pt-6">
                  <p className="text-sm text-gray-text mb-4">Follow me on</p>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="w-12 h-12 bg-dark-card border border-white/10 rounded-xl flex items-center justify-center text-gray-text hover:text-primary hover:border-primary/30 transition-all duration-300"
                        aria-label={social.label}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div 
              className={`transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <form onSubmit={handleSubmit} className="bg-dark-card border border-white/5 rounded-3xl p-8">
                <h3 className="font-display text-2xl font-bold text-white mb-6">
                  Send a Message
                </h3>

                {/* Status Message */}
                {submitStatus !== 'idle' && (
                  <div 
                    className={`mb-6 p-4 rounded-xl flex items-start gap-3 ${
                      submitStatus === 'success' 
                        ? 'bg-green-500/10 border border-green-500/30' 
                        : 'bg-red-500/10 border border-red-500/30'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${submitStatus === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                      {statusMessage}
                    </p>
                  </div>
                )}

                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm text-gray-text mb-2">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                      placeholder="John Doe"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm text-gray-text mb-2">Your Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                      placeholder="john@example.com"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm text-gray-text mb-2">Your Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all resize-none"
                      placeholder="Tell me about your project..."
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
