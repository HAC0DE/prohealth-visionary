import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlayCircle, CheckCircle, Award, Users, Clock } from 'lucide-react';
import drDineshHero from '@/assets/dr-dinesh-hero.jpg';
import AppointmentBooking from './AppointmentBooking';

const HeroSection = () => {
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = "Expert Eye Care You Can Trust";
  
  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypewriterText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    
    return () => clearInterval(timer);
  }, []);

  const trustMetrics = [
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Users, value: "5000+", label: "Successful Surgeries" },
    { icon: CheckCircle, value: "98%", label: "Patient Satisfaction" }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-section-gradient">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-medical-teal/10 rounded-full animate-gentle-float"></div>
        <div className="absolute top-60 right-20 w-20 h-20 bg-healing-purple/10 rounded-full animate-gentle-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-success-green/10 rounded-full animate-gentle-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Overline */}
            <div className="animate-fade-slide-up" style={{ animationDelay: '300ms' }}>
              <p className="text-body-s uppercase tracking-wider text-medical-teal font-semibold mb-2">
                Welcome to Pro Health Eye Specialist Hospital
              </p>
              <div className="w-20 h-1 bg-cta-gradient rounded-full"></div>
            </div>

            {/* Main Headline with Typewriter Effect */}
            <div className="animate-fade-slide-up" style={{ animationDelay: '600ms' }}>
              <h1 className="text-display-xl font-extrabold text-primary-text leading-none">
                <span className="relative">
                  {typewriterText}
                  <span className="animate-medical-pulse">|</span>
                </span>
              </h1>
            </div>

            {/* Sub Headline */}
            <div className="animate-fade-slide-up" style={{ animationDelay: '900ms' }}>
              <h2 className="text-heading-l text-healing-purple font-medium">
                Dr. Dinesh Shukla - Leading Eye Specialist with 15+ Years of Excellence
              </h2>
            </div>

            {/* Description */}
            <div className="animate-fade-slide-up" style={{ animationDelay: '1200ms' }}>
              <p className="text-body-l text-secondary-text leading-relaxed">
                Advanced eye care treatments combining state-of-the-art technology with compassionate care. 
                From routine checkups to complex surgeries, we're committed to protecting and enhancing your 
                vision with personalized treatment plans designed for optimal outcomes.
              </p>
            </div>

            {/* CTA Button Group */}
            <div className="flex flex-col sm:flex-row gap-4 animate-scale-bounce" style={{ animationDelay: '1500ms' }}>
              <AppointmentBooking>
                <Button className="btn-medical-primary text-body-l px-8 py-4 hover-scale-gentle">
                  Book Appointment Now
                </Button>
              </AppointmentBooking>
              <Button 
                variant="outline" 
                className="btn-medical-secondary text-body-l px-8 py-4 flex items-center gap-2 hover-scale-gentle"
              >
                <PlayCircle className="w-5 h-5" />
                Learn About Our Services
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="animate-fade-slide-up" style={{ animationDelay: '1800ms' }}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/20">
                {trustMetrics.map((metric, index) => {
                  const IconComponent = metric.icon;
                  return (
                    <div 
                      key={metric.label}
                      className="text-center hover-scale-gentle cursor-pointer"
                      style={{ animationDelay: `${2000 + index * 200}ms` }}
                    >
                      <div className="flex justify-center mb-2">
                        <IconComponent className="w-8 h-8 text-medical-teal animate-gentle-float" />
                      </div>
                      <div className="text-heading-m font-bold text-primary-text">
                        {metric.value}
                      </div>
                      <div className="text-body-s text-secondary-text">
                        {metric.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Doctor Image & Trust Elements */}
          <div className="relative">
            {/* Main Doctor Image */}
            <div className="relative animate-fade-slide-up" style={{ animationDelay: '400ms' }}>
              <div className="relative rounded-3xl overflow-hidden shadow-elegant">
                <img
                  src={drDineshHero}
                  alt="Dr. Dinesh Shukla - Expert Eye Specialist"
                  className="w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Trust Badge */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-medical animate-scale-bounce" style={{ animationDelay: '2200ms' }}>
                  <div className="text-center">
                    <div className="text-heading-m font-bold text-success-text">98%</div>
                    <div className="text-body-s text-secondary-text">Patient Satisfaction</div>
                    <div className="flex justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-2 h-2 bg-success-green rounded-full mr-1 animate-medical-pulse" style={{ animationDelay: `${i * 100}ms` }}></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Certification Badge */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-medical animate-scale-bounce" style={{ animationDelay: '2400ms' }}>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-hero-gradient rounded-xl flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-body-s font-semibold text-primary-text">MS Ophthalmology</div>
                      <div className="text-caption text-secondary-text">Board Certified</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Medical Icons */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-medical-teal/20 rounded-full flex items-center justify-center animate-gentle-float">
                <Clock className="w-8 h-8 text-medical-teal" />
              </div>
              
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-healing-purple/20 rounded-full flex items-center justify-center animate-gentle-float" style={{ animationDelay: '1s' }}>
                <Users className="w-10 h-10 text-healing-purple" />
              </div>
            </div>

            {/* Emergency Response Indicator */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl p-4 shadow-lift border border-border/20 animate-scale-bounce" style={{ animationDelay: '2600ms' }}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-destructive animate-medical-pulse" />
                </div>
                <div>
                  <div className="text-body-s font-semibold text-primary-text">&lt;30min Response</div>
                  <div className="text-caption text-secondary-text">Emergency Care Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-medical-pulse">
          <div className="flex flex-col items-center text-secondary-text">
            <div className="text-caption mb-2">Scroll Down</div>
            <div className="w-6 h-10 border-2 border-secondary-text/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-secondary-text/50 rounded-full mt-2 animate-medical-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;