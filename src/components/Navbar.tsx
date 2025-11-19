import { useState, useEffect } from 'react';
import { Menu, X, Home, Building, DollarSign, MapPin, Phone, User } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < window.innerHeight - 100);
      
      // Check which section is currently in view
      const sections = ['home', 'buy', 'sell', 'rentals', 'mortgage', 'about', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '#home', path: '/', icon: Home },
    { name: 'Buy', href: '#buy', path: '/buy', icon: Building },
    { name: 'Sell', href: '#sell', path: '/sell', icon: DollarSign },
    { name: 'Rentals', href: '#rentals', path: '/rentals', icon: MapPin },
    { name: 'Mortgage', href: '#mortgage', path: '/mortgage', icon: Building },
    { name: 'About', href: '#about', path: '/about', icon: User },
    { name: 'Contact', href: '#contact', path: '/contact', icon: Phone },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent ${
      isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="font-serif text-2xl font-bold text-white">
                Austin Estates
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#0AA3A3] text-white shadow-lg scale-105' 
                      : 'text-white hover:bg-white/10 hover:text-[#0AA3A3]'
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-all duration-300 ${
                    isActive ? 'scale-110' : ''
                  }`} />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button className="bg-[#0AA3A3] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#0AA3A3]/90 transition-colors duration-300 hover:shadow-lg">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white transition-colors duration-300 hover:bg-white/10"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full text-left flex items-center space-x-3 px-3 py-2 text-base font-medium rounded-md transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#0AA3A3] text-white shadow-md transform scale-[1.02]' 
                        : 'text-[#0B2545] hover:bg-[#0AA3A3]/10 hover:text-[#0AA3A3]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-all duration-300 ${
                      isActive ? 'scale-110' : ''
                    }`} />
                    <span>{link.name}</span>
                  </button>
                );
              })}
              <div className="pt-2 border-t border-gray-200">
                <button className="w-full bg-[#0AA3A3] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0AA3A3]/90 transition-colors duration-300">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}