import React, { useEffect, useState, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import AppointmentBooking from './AppointmentBooking';

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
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

  const testimonials = [
    {
      name: "Priya Sharma",
      age: 52,
      treatment: "Bilateral Cataract Surgery",
      content: "I was terrified about cataract surgery, but Dr. Shukla's gentle approach and clear explanations put me at ease. The surgery was completely painless, and I could see clearly the very next day. It's been 6 months now, and my vision is better than it's been in 10 years. I can't recommend Dr. Shukla and Pro Health enough!",
      rating: 5,
      date: "Treated in March 2024",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Rajesh Kumar",
      age: 45,
      treatment: "LASIK Surgery",
      content: "After 25 years of wearing thick glasses, I finally decided to get LASIK surgery. Dr. Shukla thoroughly evaluated my eyes and explained every step of the procedure. The surgery took just 15 minutes, and within hours, I could see perfectly without glasses. Best investment I've ever made for my quality of life!",
      rating: 5,
      date: "Treated in January 2024",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Sunita Patel",
      age: 67,
      treatment: "Diabetic Retinopathy Management",
      content: "My diabetes had severely affected my vision, and other doctors said there wasn't much hope. Dr. Shukla not only saved my sight but improved it significantly with his advanced treatment approach. His caring nature and expertise gave me hope when I had none. I'm forever grateful.",
      rating: 5,
      date: "Ongoing treatment since 2023",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
    }
  ];

  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isVisible, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section 
      ref={sectionRef}
      id="testimonials" 
      className="py-20 bg-background relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-32 h-32 bg-gradient-to-br from-medical-teal/20 to-success-green/20 rounded-full animate-gentle-float"></div>
        <div className="absolute bottom-20 right-1/4 w-24 h-24 bg-gradient-to-br from-healing-purple/20 to-royal-medical-blue/20 rounded-full animate-gentle-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-body-s uppercase tracking-wider text-medical-teal font-semibold mb-4">
              Patient Success Stories
            </p>
            <h2 className="text-heading-xl font-bold text-primary-text mb-4">
              What Our Patients Say
            </h2>
            <p className="text-body-l text-secondary-text max-w-2xl mx-auto">
              Real experiences from patients who have trusted us with their vision care and achieved remarkable results.
            </p>
          </div>
        </div>

        {/* Main Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className={`card-medical relative group ${isVisible ? 'animate-fade-slide-up' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8">
              <div className="w-12 h-12 bg-hero-gradient rounded-2xl flex items-center justify-center shadow-medical">
                <Quote className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="pt-8">
              {/* Patient Info */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                {/* Patient Image */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-full overflow-hidden shadow-medical animate-scale-bounce" style={{ animationDelay: '600ms' }}>
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success-green rounded-full flex items-center justify-center shadow-sm">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>

                {/* Patient Details */}
                <div className="text-center md:text-left flex-1">
                  <h3 className="text-heading-m font-semibold text-primary-text mb-1">
                    {current.name}
                  </h3>
                  <p className="text-body-s text-secondary-text mb-2">
                    Age {current.age} • {current.treatment}
                  </p>
                  
                  {/* Star Rating */}
                  <div className="flex justify-center md:justify-start items-center gap-1 mb-2">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 text-success-green fill-current animate-scale-bounce" 
                        style={{ animationDelay: `${800 + i * 100}ms` }}
                      />
                    ))}
                  </div>
                  
                  <p className="text-caption text-secondary-text">
                    {current.date}
                  </p>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="mb-8">
                <p className="text-body-l text-secondary-text leading-relaxed italic">
                  "{current.content}"
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                {/* Dots Indicator */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentTestimonial 
                          ? 'bg-primary scale-125' 
                          : 'bg-muted hover:bg-primary/50'
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="flex space-x-2">
                  <button
                    onClick={prevTestimonial}
                    className="w-10 h-10 bg-muted hover:bg-primary hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover-scale-gentle"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-10 h-10 bg-muted hover:bg-primary hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover-scale-gentle"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-muted rounded-b-2xl overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300 ease-linear"
                style={{ 
                  width: isVisible ? '100%' : '0%',
                  animation: isVisible ? 'progress 8s linear infinite' : 'none'
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className={`mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '800ms' }}>
          <div className="card-medical">
            <div className="text-heading-l font-bold text-success-text mb-2">98%</div>
            <div className="text-body-m text-secondary-text">Patient Satisfaction Rate</div>
          </div>
          <div className="card-medical">
            <div className="text-heading-l font-bold text-medical-teal mb-2">5000+</div>
            <div className="text-body-m text-secondary-text">Happy Patients Served</div>
          </div>
          <div className="card-medical">
            <div className="text-heading-l font-bold text-healing-purple mb-2">15+</div>
            <div className="text-body-m text-secondary-text">Years of Excellence</div>
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '1000ms' }}>
          <AppointmentBooking>
            <button className="btn-medical-primary hover-scale-gentle">
              Share Your Success Story With Us
            </button>
          </AppointmentBooking>
        </div>
      </div>

    </section>
  );
};

export default TestimonialsSection;