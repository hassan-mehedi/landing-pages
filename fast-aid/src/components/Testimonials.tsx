import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Working Mother",
      location: "San Francisco, CA",
      rating: 5,
      text: "When my son fell and cut his forehead at the playground, FastAid was there in 6 minutes. The paramedic was professional, calm, and helped us avoid an expensive ER visit for what turned out to be a minor injury."
    },
    {
      name: "David Rodriguez",
      role: "Restaurant Manager",
      location: "Austin, TX",
      rating: 5,
      text: "We use FastAid for our workplace safety program. Last month, a chef had a minor burn accident and FastAid's response was incredible. They treated the injury professionally and documented everything perfectly for our insurance."
    },
    {
      name: "Emily Watson",
      role: "Senior Citizen",
      location: "Boston, MA",
      rating: 5,
      text: "At my age, I worry about falls and injuries. Having FastAid gives me peace of mind. When I sprained my ankle last winter, they came quickly and helped me understand when I needed to see my doctor versus handling it at home."
    }
  ];

  const certifications = [
    "State Licensed EMT Program",
    "American Heart Association Certified",
    "National Registry of Emergency Medical Technicians",
    "OSHA Workplace Safety Certified",
    "Red Cross First Aid Certified",
    "Joint Commission Accredited"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Our Community
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from real people who count on FastAid
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-blue-600 mr-3" />
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-900 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Certifications & Accreditations</h3>
            <p className="text-blue-200 text-lg">
              Our commitment to excellence is recognized by leading medical organizations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-blue-800/50 backdrop-blur-sm p-4 rounded-lg border border-blue-700">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500 rounded-full p-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="font-semibold">{cert}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-blue-200 mb-4">
              Licensed in all states where we operate • Fully insured • Background checked
            </p>
            <div className="inline-flex items-center gap-2 bg-green-600 px-4 py-2 rounded-full">
              <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
              <span className="font-bold">24/7 Available Now</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;