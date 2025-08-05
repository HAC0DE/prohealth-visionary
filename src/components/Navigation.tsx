import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Clock } from 'lucide-react';
import AppointmentBooking from './AppointmentBooking';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Dr. Shukla', href: '#doctor' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'nav-medical shadow-lift' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 animate-fade-slide-up">
            <div className="w-12 h-12 bg-hero-gradient rounded-xl flex items-center justify-center animate-gentle-float">
              <div className="w-6 h-6 bg-white rounded-sm relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-medical-pulse"></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-heading-m font-extrabold text-primary">
                Pro Health
              </h1>
              <p className="text-caption text-secondary-text -mt-1">
                Excellence in Eye Care
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="nav-link"
                style={{
                  animationDelay: `${(index + 1) * 100}ms`
                }}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Emergency Contact & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-body-s text-secondary-text animate-fade-slide-up" style={{ animationDelay: '600ms' }}>
              <Clock className="w-4 h-4 animate-medical-pulse" />
              <span>24/7 Emergency</span>
            </div>
            <a 
              href="tel:+91-XXXX-XXXXX"
              className="flex items-center space-x-2 animate-fade-slide-up hover-scale-gentle"
              style={{ animationDelay: '700ms' }}
            >
              <Button
                variant="outline"
                className="flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>+91-XXXX-XXXXX</span>
              </Button>
            </a>
            <AppointmentBooking>
              <Button 
                className="btn-medical-primary animate-fade-slide-up"
                style={{ animationDelay: '800ms' }}
              >
                Book Appointment
              </Button>
            </AppointmentBooking>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border animate-fade-slide-up">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="nav-link text-body-l py-2"
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 text-body-s text-secondary-text mb-4">
                    <Clock className="w-4 h-4 animate-medical-pulse" />
                    <span>24/7 Emergency: +91-XXXX-XXXXX</span>
                  </div>
                  <AppointmentBooking>
                    <Button className="btn-medical-primary w-full">
                      Book Appointment
                    </Button>
                  </AppointmentBooking>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;