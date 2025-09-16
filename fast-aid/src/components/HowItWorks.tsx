import React from 'react';
import { Phone, MapPin, Stethoscope, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Phone,
      title: "Call or Request",
      description: "Contact us via phone, app, or online form. Our dispatch team assesses your situation immediately.",
      time: "30 seconds"
    },
    {
      icon: MapPin,
      title: "Rapid Dispatch",
      description: "Certified medical professional is dispatched to your location with full first aid equipment.",
      time: "2 minutes"
    },
    {
      icon: Stethoscope,
      title: "Professional Care",
      description: "Licensed EMT or paramedic provides immediate care and determines if further treatment is needed.",
      time: "8 minutes avg"
    },
    {
      icon: CheckCircle,
      title: "Follow-up",
      description: "Complete documentation and guidance for ongoing care or referral to appropriate medical facilities.",
      time: "Complete"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How FastAid Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process ensures you receive professional medical attention quickly and efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="bg-blue-600 rounded-full p-4 mb-4">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                    {step.time}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-blue-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Average Response Time: 8 Minutes</h3>
          <p className="text-blue-100 mb-6 text-lg">
            Our network of certified professionals is strategically positioned to reach you fast
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a 
              href="tel:+1-800-FASTAID" 
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-colors duration-200"
            >
              Call Now
            </a>
            <button className="bg-white hover:bg-gray-100 text-blue-600 px-6 py-3 rounded-lg font-bold transition-colors duration-200">
              Download App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;