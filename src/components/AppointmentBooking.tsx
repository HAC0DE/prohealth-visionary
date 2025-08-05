import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, X } from 'lucide-react';
import { toast } from 'sonner';

interface AppointmentBookingProps {
  children: React.ReactNode;
  triggerClassName?: string;
}

const AppointmentBooking = ({ children, triggerClassName }: AppointmentBookingProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    address: '',
    
    // Appointment Details
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    
    // Medical History
    symptoms: [] as string[],
    previousTreatments: '',
    currentMedications: '',
    medicalConditions: [] as string[],
    insuranceProvider: '',
    policyNumber: '',
    
    // Additional Information
    additionalNotes: ''
  });

  const services = [
    { value: 'general', label: 'General Eye Examination', fee: 800, duration: '30-45 min' },
    { value: 'cataract', label: 'Cataract Consultation', fee: 1200, duration: '45-60 min' },
    { value: 'lasik', label: 'LASIK Evaluation', fee: 1500, duration: '60-90 min' },
    { value: 'retinal', label: 'Retinal Examination', fee: 1000, duration: '45-60 min' },
    { value: 'emergency', label: 'Emergency Consultation', fee: 2000, duration: '15-30 min' }
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'
  ];

  const symptoms = [
    'Blurred vision', 'Eye pain', 'Double vision', 'Light sensitivity',
    'Floating spots', 'Night blindness', 'Red/irritated eyes', 'Dry eyes'
  ];

  const medicalConditions = [
    'Diabetes', 'High blood pressure', 'Heart disease', 'Autoimmune disorders',
    'Glaucoma family history', 'Cataract family history'
  ];

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSymptomToggle = (symptom: string) => {
    const updatedSymptoms = formData.symptoms.includes(symptom)
      ? formData.symptoms.filter(s => s !== symptom)
      : [...formData.symptoms, symptom];
    handleInputChange('symptoms', updatedSymptoms);
  };

  const handleConditionToggle = (condition: string) => {
    const updatedConditions = formData.medicalConditions.includes(condition)
      ? formData.medicalConditions.filter(c => c !== condition)
      : [...formData.medicalConditions, condition];
    handleInputChange('medicalConditions', updatedConditions);
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.fullName && formData.phone && formData.email;
      case 2:
        return formData.serviceType && formData.preferredDate && formData.preferredTime;
      case 3:
        return true; // Medical history is optional
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      // Simulate booking submission
      toast.success('Appointment booked successfully! You will receive a confirmation email shortly.');
      setIsOpen(false);
      setCurrentStep(1);
      setFormData({
        fullName: '', phone: '', email: '', age: '', gender: '', address: '',
        serviceType: '', preferredDate: '', preferredTime: '',
        symptoms: [], previousTreatments: '', currentMedications: '', medicalConditions: [],
        insuranceProvider: '', policyNumber: '', additionalNotes: ''
      });
    }
  };

  const selectedService = services.find(s => s.value === formData.serviceType);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-heading-m font-semibold text-primary-text mb-2">Personal Information</h3>
              <p className="text-body-s text-secondary-text">Please provide your basic information</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-body-s font-medium text-primary-text">
                  Full Name *
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  className="transition-all duration-300 focus:shadow-medical"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-body-s font-medium text-primary-text">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="transition-all duration-300 focus:shadow-medical"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-body-s font-medium text-primary-text">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="transition-all duration-300 focus:shadow-medical"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="age" className="text-body-s font-medium text-primary-text">
                  Age
                </Label>
                <Input
                  id="age"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  placeholder="Enter your age"
                  className="transition-all duration-300 focus:shadow-medical"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-body-s font-medium text-primary-text">Gender</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                <SelectTrigger className="transition-all duration-300 focus:shadow-medical">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-body-s font-medium text-primary-text">
                Complete Address
              </Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter your complete address"
                className="transition-all duration-300 focus:shadow-medical"
                rows={3}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-heading-m font-semibold text-primary-text mb-2">Appointment Details</h3>
              <p className="text-body-s text-secondary-text">Choose your preferred service and timing</p>
            </div>

            <div className="space-y-2">
              <Label className="text-body-s font-medium text-primary-text">Select Service Type *</Label>
              <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                <SelectTrigger className="transition-all duration-300 focus:shadow-medical">
                  <SelectValue placeholder="Choose consultation type" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      <div className="flex justify-between items-center w-full">
                        <span>{service.label}</span>
                        <span className="text-medical-teal font-medium ml-4">₹{service.fee}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedService && (
                <div className="bg-muted/50 rounded-lg p-3 mt-2">
                  <p className="text-body-s text-secondary-text">
                    Duration: {selectedService.duration} • Fee: ₹{selectedService.fee}
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-body-s font-medium text-primary-text">
                  Preferred Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="transition-all duration-300 focus:shadow-medical"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-body-s font-medium text-primary-text">Preferred Time *</Label>
                <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                  <SelectTrigger className="transition-all duration-300 focus:shadow-medical">
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-heading-m font-semibold text-primary-text mb-2">Medical History</h3>
              <p className="text-body-s text-secondary-text">Help us provide better care (Optional)</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-body-s font-medium text-primary-text mb-3 block">
                  Current Symptoms (Select all that apply)
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {symptoms.map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={symptom}
                        checked={formData.symptoms.includes(symptom)}
                        onChange={() => handleSymptomToggle(symptom)}
                        className="rounded border-border focus:ring-primary"
                      />
                      <Label htmlFor={symptom} className="text-body-s text-secondary-text cursor-pointer">
                        {symptom}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="medications" className="text-body-s font-medium text-primary-text">
                  Current Medications
                </Label>
                <Textarea
                  id="medications"
                  value={formData.currentMedications}
                  onChange={(e) => handleInputChange('currentMedications', e.target.value)}
                  placeholder="List all current medications including eye drops"
                  className="transition-all duration-300 focus:shadow-medical"
                  rows={3}
                />
              </div>

              <div>
                <Label className="text-body-s font-medium text-primary-text mb-3 block">
                  Medical Conditions (Select all that apply)
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {medicalConditions.map((condition) => (
                    <div key={condition} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={condition}
                        checked={formData.medicalConditions.includes(condition)}
                        onChange={() => handleConditionToggle(condition)}
                        className="rounded border-border focus:ring-primary"
                      />
                      <Label htmlFor={condition} className="text-body-s text-secondary-text cursor-pointer">
                        {condition}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="w-16 h-16 text-success-green mx-auto mb-4 animate-scale-bounce" />
              <h3 className="text-heading-m font-semibold text-primary-text mb-2">Confirm Your Appointment</h3>
              <p className="text-body-s text-secondary-text">Please review your appointment details</p>
            </div>

            <div className="bg-card-gradient rounded-2xl p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-body-s">
                <div>
                  <span className="text-secondary-text">Patient:</span>
                  <span className="text-primary-text font-medium ml-2">{formData.fullName}</span>
                </div>
                <div>
                  <span className="text-secondary-text">Phone:</span>
                  <span className="text-primary-text font-medium ml-2">{formData.phone}</span>
                </div>
                <div>
                  <span className="text-secondary-text">Service:</span>
                  <span className="text-primary-text font-medium ml-2">{selectedService?.label}</span>
                </div>
                <div>
                  <span className="text-secondary-text">Date & Time:</span>
                  <span className="text-primary-text font-medium ml-2">
                    {formData.preferredDate} at {formData.preferredTime}
                  </span>
                </div>
              </div>

              {selectedService && (
                <div className="border-t border-border/20 pt-4">
                  <div className="flex justify-between items-center text-heading-s">
                    <span className="text-secondary-text">Consultation Fee:</span>
                    <span className="text-primary font-bold">₹{selectedService.fee}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes" className="text-body-s font-medium text-primary-text">
                Additional Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                value={formData.additionalNotes}
                onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                placeholder="Any additional information you'd like to share with Dr. Shukla"
                className="transition-all duration-300 focus:shadow-medical"
                rows={3}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className={triggerClassName}>
          {children}
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-heading-l font-bold text-primary-text">
              Book Your Appointment
            </DialogTitle>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
            >
              <X className="w-5 h-5 text-secondary-text" />
            </button>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center space-x-2 py-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-body-s font-medium transition-all duration-300 ${
                  step === currentStep 
                    ? 'bg-primary text-primary-foreground' 
                    : step < currentStep 
                    ? 'bg-success-green text-white' 
                    : 'bg-muted text-secondary-text'
                }`}>
                  {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-12 h-1 mx-2 transition-all duration-300 ${
                    step < currentStep ? 'bg-success-green' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </DialogHeader>

        <div className="py-6">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t border-border/20">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="transition-all duration-300 hover-scale-gentle"
          >
            Previous
          </Button>
          
          {currentStep === 4 ? (
            <Button
              onClick={handleSubmit}
              className="btn-medical-primary transition-all duration-300 hover-scale-gentle"
            >
              Confirm Appointment
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              className="btn-medical-primary transition-all duration-300 hover-scale-gentle"
            >
              Next Step
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentBooking;