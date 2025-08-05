import React, { useEffect, useState, useRef } from 'react';
import { Eye, Zap, Shield, Target, ArrowRight, CheckCircle } from 'lucide-react';
import AppointmentBooking from './AppointmentBooking';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const services = [
    {
      icon: Eye,
      title: "Cataract Surgery",
      description: "Advanced phacoemulsification techniques for crystal clear vision restoration",
      features: ["Blade-free surgery", "Premium IOL options", "Same-day procedure"],
      gradient: "from-royal-medical-blue/20 to-healing-purple/20",
      iconColor: "royal-medical-blue",
      ctaText: "View Details"
    },
    {
      icon: Target,
      title: "Retinal Care", 
      description: "Comprehensive treatment for diabetic retinopathy and macular degeneration",
      features: ["Early detection", "Laser therapy", "Injection treatments"],
      gradient: "from-medical-teal/20 to-success-green/20",
      iconColor: "medical-teal",
      ctaText: "Learn More"
    },
    {
      icon: Shield,
      title: "Glaucoma Treatment",
      description: "Early detection and advanced management of glaucoma conditions",
      features: ["Pressure monitoring", "Medication management", "Surgical options"],
      gradient: "from-healing-purple/20 to-royal-medical-blue/20",
      iconColor: "healing-purple",
      ctaText: "Get Screening"
    },
    {
      icon: Zap,
      title: "LASIK Surgery",
      description: "Blade-free LASIK for permanent vision correction and freedom from glasses",
      features: ["FDA approved", "Quick recovery", "Lifetime warranty"],
      gradient: "from-success-green/20 to-medical-teal/20",
      iconColor: "success-green",
      ctaText: "Check Eligibility"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="py-20 bg-background relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-br from-medical-teal/10 to-success-green/10 rounded-full animate-gentle-float"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-healing-purple/10 to-royal-medical-blue/10 rounded-full animate-gentle-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-body-s uppercase tracking-wider text-medical-teal font-semibold mb-4">
              Our Specialized Services
            </p>
            <h2 className="text-heading-xl font-bold text-primary-text mb-4">
              Comprehensive Eye Care Solutions
            </h2>
            <p className="text-body-l text-secondary-text max-w-3xl mx-auto">
              Expert care across specialized treatments using cutting-edge technology and proven medical techniques 
              for optimal vision health outcomes.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className={`card-service group relative ${
                  isVisible ? 'animate-fade-slide-up' : 'opacity-0'
                }`}
                style={{ 
                  animationDelay: `${index * 200}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 bg-white rounded-2xl shadow-medical flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`w-8 h-8 text-${service.iconColor} animate-gentle-float`} />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mb-6">
                    <h3 className="text-heading-m font-semibold text-primary-text mb-3 group-hover:text-glow transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className="text-body-m text-secondary-text leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="mb-8">
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li 
                          key={feature}
                          className="flex items-center space-x-3 text-body-s text-secondary-text"
                          style={{ 
                            animationDelay: `${index * 200 + featureIndex * 100}ms`
                          }}
                        >
                          <CheckCircle className={`w-5 h-5 text-${service.iconColor} flex-shrink-0 animate-scale-bounce`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="flex items-center justify-between">
                    <button className="flex items-center space-x-2 text-primary font-semibold hover:text-primary/80 transition-colors duration-300 group/cta">
                      <span>{service.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover/cta:translate-x-1 transition-transform duration-300" />
                    </button>
                    
                    {/* Service Badge */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
                      <span className="text-caption font-medium text-secondary-text">
                        Expert Care
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-all duration-300"></div>
                
                {/* Floating Action Indicator */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Section - Comprehensive Care Promise */}
        <div className={`mt-16 text-center animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '800ms' }}>
          <div className="bg-hero-gradient rounded-3xl p-12 text-white shadow-elegant">
            <h3 className="text-heading-l font-bold mb-4">
              Complete Eye Care Under One Roof
            </h3>
            <p className="text-body-l mb-8 opacity-90 max-w-2xl mx-auto">
              From preventive care to complex surgical procedures, our comprehensive approach ensures 
              your vision receives the expert attention it deserves at every stage of your eye health journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentBooking>
                <button className="bg-white text-primary font-semibold py-3 px-8 rounded-xl hover:shadow-lift transition-all duration-300 hover-scale-gentle">
                  Schedule Comprehensive Exam
                </button>
              </AppointmentBooking>
              <AppointmentBooking>
                <button className="border-2 border-white/30 text-white font-semibold py-3 px-8 rounded-xl hover:bg-white/10 transition-all duration-300">
                  Emergency Consultation
                </button>
              </AppointmentBooking>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;