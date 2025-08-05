import React, { useEffect, useState, useRef } from 'react';
import { Smile, Award, Eye, Clock } from 'lucide-react';
import AppointmentBooking from './AppointmentBooking';

const StatisticsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    satisfaction: 0,
    experience: 0,
    surgeries: 0,
    response: 30
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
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

  useEffect(() => {
    if (!isVisible) return;

    const animateCounters = () => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setCounters({
          satisfaction: Math.floor(98 * easeOutQuart),
          experience: Math.floor(15 * easeOutQuart),
          surgeries: Math.floor(5000 * easeOutQuart),
          response: 30 - Math.floor(0 * easeOutQuart)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounters({
            satisfaction: 98,
            experience: 15,
            surgeries: 5000,
            response: 30
          });
        }
      }, stepDuration);

      return () => clearInterval(timer);
    };

    const cleanup = animateCounters();
    return cleanup;
  }, [isVisible]);

  const statistics = [
    {
      icon: Smile,
      value: `${counters.satisfaction}%`,
      label: "Satisfied Patients",
      description: "Exceptional patient care",
      color: "success-green",
      bgColor: "success-green/10"
    },
    {
      icon: Award,
      value: `${counters.experience}+`,
      label: "Years of Excellence",
      description: "Proven medical expertise",
      color: "royal-medical-blue",
      bgColor: "royal-medical-blue/10"
    },
    {
      icon: Eye,
      value: `${counters.surgeries.toLocaleString()}+`,
      label: "Successful Procedures",
      description: "Advanced surgical outcomes",
      color: "medical-teal",
      bgColor: "medical-teal/10"
    },
    {
      icon: Clock,
      value: `<${counters.response}min`,
      label: "Emergency Response",
      description: "Rapid medical intervention",
      color: "healing-purple",
      bgColor: "healing-purple/10"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-section-gradient relative overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-10 left-1/4 w-24 h-24 bg-medical-teal/5 rounded-full animate-gentle-float"></div>
        <div className="absolute bottom-10 right-1/4 w-32 h-32 bg-healing-purple/5 rounded-full animate-gentle-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-heading-xl font-bold text-primary-text mb-4">
              Excellence in Numbers
            </h2>
            <p className="text-body-l text-secondary-text max-w-2xl mx-auto">
              Our commitment to exceptional eye care is reflected in these remarkable achievements, 
              built over years of dedicated service to our community.
            </p>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.label}
                className={`card-medical group cursor-pointer transform transition-all duration-500 hover-lift-medical ${
                  isVisible ? 'animate-fade-slide-up' : 'opacity-0'
                }`}
                style={{ 
                  animationDelay: `${index * 200}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                {/* Icon Container */}
                <div className={`w-16 h-16 bg-${stat.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-8 h-8 text-${stat.color} animate-gentle-float`} />
                </div>

                {/* Value */}
                <div className="text-center mb-4">
                  <div className="text-display-m font-extrabold text-primary-text mb-2 text-glow">
                    {stat.value}
                  </div>
                  <h3 className="text-heading-s font-semibold text-secondary-text">
                    {stat.label}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-body-s text-secondary-text text-center leading-relaxed">
                  {stat.description}
                </p>

                {/* Progress Indicator */}
                <div className="mt-6 w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full bg-${stat.color} rounded-full transition-all duration-2000 ease-out`}
                    style={{ 
                      width: isVisible ? '100%' : '0%',
                      transitionDelay: `${index * 200}ms`
                    }}
                  ></div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-muted/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call-to-Action */}
        <div className={`text-center mt-16 animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '1000ms' }}>
          <div className="bg-card-gradient rounded-3xl p-8 shadow-medical max-w-2xl mx-auto">
            <h3 className="text-heading-m font-semibold text-primary-text mb-4">
              Join Thousands of Satisfied Patients
            </h3>
            <p className="text-body-m text-secondary-text mb-6">
              Experience the same exceptional care that has made us the region's most trusted eye specialist.
            </p>
            <AppointmentBooking>
              <button className="btn-medical-primary hover-scale-gentle">
                Schedule Your Consultation Today
              </button>
            </AppointmentBooking>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;