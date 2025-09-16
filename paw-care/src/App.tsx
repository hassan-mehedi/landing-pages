import React, { useState } from 'react';
import { 
  Heart, 
  Shield, 
  Clock, 
  Users, 
  Award, 
  Phone, 
  Mail, 
  MapPin,
  Star,
  CheckCircle,
  Calendar,
  Scissors,
  Home,
  GraduationCap,
  Activity
} from 'lucide-react';

function App() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      title: "Daily Daycare",
      description: "Safe, supervised play and socialization in our spacious facility",
      icon: <Users className="w-8 h-8" />,
      image: "https://images.pexels.com/photos/1350591/pexels-photo-1350591.jpeg"
    },
    {
      title: "Professional Grooming",
      description: "Complete grooming services to keep your dog looking and feeling their best",
      icon: <Scissors className="w-8 h-8" />,
      image: "https://images.pexels.com/photos/7470755/pexels-photo-7470755.jpeg"
    },
    {
      title: "Comfortable Boarding",
      description: "Home-away-from-home boarding with personalized care and attention",
      icon: <Home className="w-8 h-8" />,
      image: "https://images.pexels.com/photos/6235113/pexels-photo-6235113.jpeg"
    },
    {
      title: "Expert Training",
      description: "Positive reinforcement training programs for dogs of all ages",
      icon: <GraduationCap className="w-8 h-8" />,
      image: "https://images.pexels.com/photos/1174081/pexels-photo-1174081.jpeg"
    },
    {
      title: "Veterinary Care",
      description: "On-site veterinary services for comprehensive health and wellness",
      icon: <Activity className="w-8 h-8" />,
      image: "https://images.pexels.com/photos/6235244/pexels-photo-6235244.jpeg"
    }
  ];

  const benefits = [
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: "Certified & Insured",
      description: "Fully licensed facility with comprehensive insurance and certified staff"
    },
    {
      icon: <Heart className="w-12 h-12 text-red-500" />,
      title: "Genuine Love for Dogs",
      description: "Our team consists of passionate dog lovers who treat every pet like family"
    },
    {
      icon: <Clock className="w-12 h-12 text-green-600" />,
      title: "Flexible Scheduling",
      description: "Extended hours and customizable care plans to fit your busy lifestyle"
    },
    {
      icon: <Users className="w-12 h-12 text-purple-600" />,
      title: "Low Staff-to-Dog Ratios",
      description: "Personalized attention with maximum 6 dogs per dedicated caregiver"
    },
    {
      icon: <Award className="w-12 h-12 text-yellow-600" />,
      title: "Award-Winning Facility",
      description: "Recognized as 'Best Pet Care Facility' three years running"
    },
    {
      icon: <CheckCircle className="w-12 h-12 text-teal-600" />,
      title: "Health & Safety First",
      description: "State-of-the-art facilities with rigorous health protocols and emergency preparedness"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "PawCare has been a blessing for our family. Max loves going there so much, he gets excited every morning when he sees his daycare bag!",
      rating: 5,
      dogName: "Max (Golden Retriever)"
    },
    {
      name: "Michael Chen",
      text: "The peace of mind knowing Luna is in such caring hands is priceless. The staff sends photo updates throughout the day, which I absolutely love.",
      rating: 5,
      dogName: "Luna (Border Collie)"
    },
    {
      name: "Emily Rodriguez",
      text: "After trying several other facilities, PawCare stands out for their genuine care and professionalism. Buddy has never been happier or healthier.",
      rating: 5,
      dogName: "Buddy (Lab Mix)"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-green-600/10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Where Your Dog's 
                  <span className="text-blue-600"> Happiness</span> 
                  <br />Comes First
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Professional, loving care that gives you peace of mind and your furry family member the attention they deserve. From daily daycare to emergency veterinary services, we're here for every tail wag and gentle nuzzle.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                  Schedule a Visit
                </button>
                <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
                  Call Now: (555) PAW-CARE
                </button>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>24/7 Emergency Care</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Award Winning</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/1174081/pexels-photo-1174081.jpeg" 
                  alt="Happy dog with caring professional" 
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Heart className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">1,500+</p>
                    <p className="text-gray-600 text-sm">Happy Dogs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Comprehensive Care Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From puppy socialization to senior care, we provide everything your dog needs to live their happiest, healthiest life.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <div className="space-y-6">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                    activeService === index 
                      ? 'bg-blue-600 text-white shadow-lg scale-105' 
                      : 'bg-white text-gray-900 hover:bg-blue-50'
                  }`}
                  onClick={() => setActiveService(index)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      activeService === index ? 'bg-white/20' : 'bg-blue-100'
                    }`}>
                      <div className={activeService === index ? 'text-white' : 'text-blue-600'}>
                        {service.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{service.title}</h3>
                      <p className={`text-sm ${
                        activeService === index ? 'text-blue-100' : 'text-gray-600'
                      }`}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={services[activeService].image} 
                  alt={services[activeService].title}
                  className="w-full h-[500px] object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">{services[activeService].title}</h3>
                  <p className="text-blue-100">{services[activeService].description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Why Choose PawCare?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand that your dog isn't just a pet—they're family. That's why we go above and beyond to provide exceptional care.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <div className="space-y-4">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              What Pet Parents Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it—hear from the families who trust us with their beloved companions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.dogName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-6 text-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Ready to Give Your Dog the Care They Deserve?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join our pack of happy families. Schedule a free facility tour today and see why dogs love coming to PawCare. Your furry friend's new favorite place is just a phone call away.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg">
                Book Your Free Tour
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300">
                Get Instant Quote
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-blue-100">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span>(555) PAW-CARE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>hello@pawcare.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>123 Dog Park Lane</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-6">
            <p className="text-gray-600 font-medium">Trusted & Certified By:</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8 text-blue-600" />
                <span className="font-semibold text-gray-700">Pet Care Association</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-8 h-8 text-green-600" />
                <span className="font-semibold text-gray-700">State Licensed Facility</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-8 h-8 text-red-600" />
                <span className="font-semibold text-gray-700">Veterinary Board Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-8 h-8 text-purple-600" />
                <span className="font-semibold text-gray-700">Insured & Bonded</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-2">
              <Heart className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">PawCare</span>
            </div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Professional dog care services where your pet's happiness and well-being are our top priority. Licensed, insured, and committed to excellence.
            </p>
            <div className="flex justify-center gap-8 text-sm text-gray-400">
              <span>© 2025 PawCare. All rights reserved.</span>
              <span>Licensed Pet Care Facility #12345</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;