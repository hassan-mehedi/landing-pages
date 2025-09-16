import React from 'react';
import { Clock, Shield, Award, Users, MapPin, Headphones } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Ultra-Fast Response",
      description: "Average 8-minute response time with GPS tracking and optimized routing",
      stat: "8 min avg"
    },
    {
      icon: Shield,
      title: "Licensed Professionals",
      description: "All responders are certified EMTs, paramedics, or registered nurses",
      stat: "100% certified"
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous training standards and continuous quality monitoring",
      stat: "99.2% satisfaction"
    },
    {
      icon: Users,
      title: "Experienced Team",
      description: "Over 500 medical professionals with 10+ years average experience",
      stat: "500+ professionals"
    },
    {
      icon: MapPin,
      title: "Wide Coverage",
      description: "Serving major metropolitan areas with 24/7 availability",
      stat: "50+ cities"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock dispatch and customer support team",
      stat: "Always available"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose FastAid?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional medical care you can trust, delivered with speed and compassion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="group hover:scale-105 transition-transform duration-300">
              <div className="bg-gray-50 hover:bg-blue-50 p-8 rounded-xl border border-gray-200 hover:border-blue-200 transition-all duration-300 h-full">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-600 group-hover:bg-blue-700 rounded-lg p-3 mr-4">
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                    {benefit.stat}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gradient-to-r from-green-600 to-green-700 p-8 rounded-2xl text-white">
            <h3 className="text-3xl font-bold mb-4">Trusted by Thousands</h3>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">25,000+</div>
                <div className="text-green-100">Lives Helped</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">15</div>
                <div className="text-green-100">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">4.9/5</div>
                <div className="text-green-100">Average Rating</div>
              </div>
            </div>
            <p className="text-green-100 text-lg">
              Join thousands of families and businesses who trust FastAid for their emergency medical needs.
            </p>
          </div>

          <div className="bg-red-50 border-2 border-red-200 p-8 rounded-2xl">
            <h4 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
              <Shield className="h-6 w-6" />
              Important Notice
            </h4>
            <p className="text-red-700 mb-4 font-semibold">
              FastAid is for non-life-threatening emergencies only.
            </p>
            <p className="text-red-600 text-sm leading-relaxed">
              For severe injuries, chest pain, difficulty breathing, unconsciousness, 
              or any life-threatening situation, call 911 immediately.
            </p>
            <div className="mt-4 p-3 bg-red-100 rounded-lg">
              <p className="text-red-800 font-bold text-lg text-center">911 for Life-Threatening</p>
              <p className="text-red-700 text-center">FastAid for Everything Else</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;