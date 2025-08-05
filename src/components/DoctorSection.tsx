import React, { useEffect, useState, useRef } from 'react';
import { Award, GraduationCap, Users, TrendingUp, Phone, Calendar } from 'lucide-react';
import drDineshHero from '@/assets/dr-dinesh-hero.jpg';
import AppointmentBooking from './AppointmentBooking';

const DoctorSection = () => {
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

  const achievements = [
    {
      icon: GraduationCap,
      title: "Education & Qualifications",
      items: [
        "MBBS from Government Medical College (Gold Medalist)",
        "MS Ophthalmology from Prestigious Medical Institute", 
        "Fellowship in Advanced Cataract Surgery",
        "Certified in Retinal Disorders Management"
      ]
    },
    {
      icon: Award,
      title: "Professional Achievements",
      items: [
        "15+ Years of Specialized Experience",
        "5,000+ Successful Eye Surgeries Performed",
        "98% Patient Satisfaction Rate",
        "Zero Complication Record in Last 3 Years"
      ]
    },
    {
      icon: Users,
      title: "Memberships & Certifications",
      items: [
        "Member, Indian Ophthalmological Society",
        "Fellow, All India Ophthalmological Society",
        "Certified by International Council of Ophthalmology",
        "Board Certified Ophthalmologist"
      ]
    },
    {
      icon: TrendingUp,
      title: "Specializations",
      items: [
        "Advanced Cataract Surgery (Phacoemulsification)",
        "Retinal Disorders & Diabetic Retinopathy",
        "Glaucoma Diagnosis & Management",
        "LASIK & Refractive Surgery"
      ]
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="doctor" 
      className="py-20 bg-section-gradient relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-32 left-20 w-28 h-28 bg-medical-teal/10 rounded-full animate-gentle-float"></div>
        <div className="absolute bottom-32 right-20 w-36 h-36 bg-healing-purple/10 rounded-full animate-gentle-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Doctor Image */}
          <div className="relative">
            <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
              {/* Main Image Container */}
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-elegant">
                  <img
                    src={drDineshHero}
                    alt="Dr. Dinesh Shukla - Leading Eye Specialist"
                    className="w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Floating Experience Badge */}
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-medical animate-scale-bounce" style={{ animationDelay: '800ms' }}>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-hero-gradient rounded-xl flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-heading-s font-bold text-primary-text">15+</div>
                        <div className="text-body-s text-secondary-text">Years Experience</div>
                      </div>
                    </div>
                  </div>

                  {/* Success Rate Badge */}
                  <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-medical animate-scale-bounce" style={{ animationDelay: '1000ms' }}>
                    <div className="text-center">
                      <div className="text-heading-m font-bold text-success-text">5000+</div>
                      <div className="text-body-s text-secondary-text">Successful Surgeries</div>
                      <div className="flex justify-center mt-2">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="w-2 h-2 bg-success-green rounded-full mr-1 animate-medical-pulse" style={{ animationDelay: `${i * 100}ms` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-medical-teal/20 rounded-full animate-gentle-float"></div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-healing-purple/20 rounded-full animate-gentle-float" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>

          {/* Right Column - Doctor Information */}
          <div className="space-y-8">
            {/* Header */}
            <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <p className="text-body-s uppercase tracking-wider text-medical-teal font-semibold mb-2">
                Meet Your Eye Specialist
              </p>
              <h2 className="text-heading-xl font-bold text-primary-text mb-4">
                Dr. Dinesh Shukla
              </h2>
              <h3 className="text-heading-m text-healing-purple font-medium mb-6">
                MS Ophthalmology, Leading Eye Specialist
              </h3>
            </div>

            {/* Personal Mission */}
            <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
              <div className="bg-card-gradient rounded-2xl p-6 border border-border/20 shadow-medical">
                <div className="text-body-l text-secondary-text italic leading-relaxed">
                  "My commitment is to provide every patient with the highest quality eye care, combining 
                  advanced medical technology with compassionate treatment. Your vision is not just my 
                  profession—it's my passion."
                </div>
                <div className="mt-4 text-body-s text-primary font-semibold">
                  - Dr. Dinesh Shukla
                </div>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={achievement.title}
                    className={`card-medical group ${isVisible ? 'animate-fade-slide-up' : 'opacity-0'}`}
                    style={{ 
                      animationDelay: `${600 + index * 150}ms`,
                      animationFillMode: 'forwards'
                    }}
                  >
                    {/* Icon */}
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mr-3">
                        <IconComponent className="w-5 h-5 text-primary animate-gentle-float" />
                      </div>
                      <h4 className="text-heading-s font-semibold text-primary-text">
                        {achievement.title}
                      </h4>
                    </div>

                    {/* Items List */}
                    <ul className="space-y-2">
                      {achievement.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-body-s text-secondary-text flex items-start">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* CTA Section */}
            <div className={`animate-fade-slide-up ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '1200ms' }}>
              <div className="bg-hero-gradient rounded-2xl p-8 text-white shadow-elegant">
                <h4 className="text-heading-m font-bold mb-4">
                  Ready for Your Personal Consultation?
                </h4>
                <p className="text-body-m mb-6 opacity-90">
                  Schedule a one-on-one consultation with Dr. Shukla to discuss your vision needs 
                  and explore the best treatment options for you.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <AppointmentBooking>
                    <button className="bg-white text-primary font-semibold py-3 px-6 rounded-xl hover:shadow-lift transition-all duration-300 hover-scale-gentle flex items-center justify-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Schedule Consultation
                    </button>
                  </AppointmentBooking>
                  <a 
                    href="tel:+91-XXXX-XXXXX" 
                    className="border-2 border-white/30 text-white font-semibold py-3 px-6 rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Call Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;